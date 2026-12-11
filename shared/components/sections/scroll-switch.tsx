"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FIT_TEXT_EVENT, useFitText } from "@/shared/hooks";
import { getHeaderHeight } from "@/shared/utils/layout";
import { LineReveal } from "./line-reveal";
import {
    HEADING_PADDING,
    LINE_HIDDEN,
    LINE_SPAN,
    PARAGRAPH_PADDING,
    itemProgress,
    lineEaseIn,
    lineEaseOut,
    splitMaskedLines,
    clamp01,
} from "@/shared/utils/split-lines";

gsap.registerPlugin(ScrollTrigger);

export type ScrollSwitchItem = {
    title: string;
    /* One or more paragraphs shown under / beside the title */
    paragraphs: readonly string[];
};

type ScrollSwitchProps = {
    items: readonly ScrollSwitchItem[];
    /* Content placed before the switching items (e.g. a left column) */
    aside?: ReactNode;
    /* Scroll budget while pinned, in viewport heights */
    pinScreens?: number;
    /* Shrink every heading to one shared size so the widest word fits */
    fitHeadings?: boolean;
    /* Layout and look, owned by the section using this component */
    className?: string;
    innerClassName?: string;
    stageClassName?: string;
    itemClassName?: string;
    headingClassName?: string;
    descriptionClassName?: string;
    paragraphClassName?: string;
    /* Mobile (where the items stack): each description's lines rise in as
       it scrolls into view, like LineReveal. Desktop keeps the swap. */
    revealOnMobile?: boolean;
    "aria-label"?: string;
};

/* Share of the pin spent resting between two switches */
const REST = 0.1;

function SwitchHeading({
    title,
    titles,
    hidden,
    fit,
    className,
}: {
    title: string;
    titles: readonly string[];
    hidden: boolean;
    fit: boolean;
    className: string;
}) {
    /* Same `titles` for every heading → they all share one font size.
       Without the ref attached, the hook does nothing. */
    const ref = useFitText<HTMLHeadingElement>(titles);

    return (
        <h2
            ref={fit ? ref : undefined}
            data-switch-heading
            {...(hidden && { "data-switch-hidden": "" })}
            className={`${className} ${hidden ? "lg:invisible" : ""}`}
        >
            {title}
        </h2>
    );
}

/**
 * A section that pins on desktop while its items swap in place on scroll:
 * each item's heading and paragraphs leave as one group of masked lines,
 * then the next item's lines rise in. On mobile the items simply stack;
 * with reduced motion they swap instantly.
 *
 * Every item must sit in the same grid cells on desktop (via the class
 * props) so they overlap and nothing shifts when they swap.
 */
export function ScrollSwitch({
    items,
    aside,
    pinScreens = 2,
    fitHeadings = false,
    className = "",
    innerClassName = "",
    stageClassName = "",
    itemClassName = "",
    headingClassName = "",
    descriptionClassName = "",
    paragraphClassName = "",
    revealOnMobile = false,
    "aria-label": ariaLabel,
}: ScrollSwitchProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const titles = items.map((item) => item.title);
    const count = items.length;

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || count < 2) return;

        /* Share of the pin each switch takes */
        const switchShare = (1 - (count - 2) * REST) / (count - 1);

        /* Progress of one switch (0 → 1) from the overall pin progress */
        const switchProgress = (progress: number, index: number) =>
            clamp01((progress - index * (switchShare + REST)) / switchShare);

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 64rem)",
                reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reduceMotion } = context.conditions ?? {};
                /* Mobile: no pin, the items simply stack */
                if (!desktop) return;

                const entries = Array.from({ length: count }, (_, index) => {
                    const root = section.querySelector<HTMLElement>(
                        `[data-switch-item="${index}"]`,
                    );
                    const paragraphs = Array.from(
                        root?.querySelectorAll<HTMLElement>("[data-switch-text]") ?? [],
                    );
                    return {
                        heading: root?.querySelector<HTMLElement>("[data-switch-heading]"),
                        paragraphs,
                        headingLines: [] as HTMLElement[],
                        paragraphLines: paragraphs.map(() => [] as HTMLElement[]),
                    };
                });

                const state = { progress: 0 };

                const render = (progress: number) => {
                    entries.forEach((entry, e) => {
                        let enter = e === 0 ? 1 : switchProgress(progress, e - 1);
                        let leave = e === count - 1 ? 0 : switchProgress(progress, e);

                        /* Reduced motion: swap instantly, no movement */
                        if (reduceMotion) {
                            enter = enter >= 0.5 ? 1 : 0;
                            leave = leave >= 0.5 ? 1 : 0;
                        }

                        /* Each switch: the old item leaves in the first
                           half, the new one arrives in the second half */
                        const out = clamp01(leave * 2);
                        const into = clamp01(enter * 2 - 1);

                        /* Heading and paragraphs move as one group of lines:
                           same easing, one wave from top to bottom, so they
                           finish leaving at the same moment */
                        const lines = [...entry.headingLines, ...entry.paragraphLines.flat()];
                        lines.forEach((line, i) => {
                            const yPercent =
                                out > 0
                                    ? -LINE_HIDDEN * lineEaseOut(itemProgress(out, i, lines.length, LINE_SPAN))
                                    : LINE_HIDDEN * (1 - lineEaseIn(itemProgress(into, i, lines.length, LINE_SPAN)));
                            gsap.set(line, { yPercent });
                        });
                    });
                };

                /* Splits an element into masked lines (shared helper) and
                   re-renders once the lines exist */
                const splitLines = (
                    element: HTMLElement,
                    padding: number,
                    store: (lines: HTMLElement[]) => void,
                ) =>
                    splitMaskedLines(element, {
                        padding,
                        onLines: (lines) => {
                            store(lines);
                            render(state.progress);
                        },
                    });

                const cleanups: (() => void)[] = [];

                entries.forEach((entry) => {
                    if (entry.heading) {
                        const heading = entry.heading;
                        const resplit = splitLines(heading, HEADING_PADDING, (lines) => {
                            entry.headingLines = lines;
                        });

                        /* A fitted heading's size is set after layout; its
                           line breaks change with it, so split again */
                        heading.addEventListener(FIT_TEXT_EVENT, resplit);
                        cleanups.push(() => heading.removeEventListener(FIT_TEXT_EVENT, resplit));
                    }

                    entry.paragraphs.forEach((paragraph, p) => {
                        splitLines(paragraph, PARAGRAPH_PADDING, (lines) => {
                            entry.paragraphLines[p] = lines;
                        });
                    });
                });

                render(0);

                /* Hidden items are now tucked under their masks, so they
                   can be made visible without showing */
                gsap.set(section.querySelectorAll("[data-switch-hidden]"), {
                    visibility: "visible",
                });

                gsap.to(state, {
                    progress: 1,
                    ease: "none",
                    onUpdate: () => render(state.progress),
                    scrollTrigger: {
                        trigger: section,
                        start: () => `top ${getHeaderHeight()}`,
                        end: () => `+=${window.innerHeight * pinScreens}`,
                        pin: true,
                        anticipatePin: 1,
                        scrub: reduceMotion ? true : 0.6,
                        invalidateOnRefresh: true,
                    },
                });

                return () => cleanups.forEach((cleanup) => cleanup());
            },
        );

        return () => mm.revert();
    }, [count, pinScreens]);

    return (
        <section ref={sectionRef} aria-label={ariaLabel} className={className}>
            <div className={innerClassName}>
                {aside}

                <div className={stageClassName}>
                    {items.map((item, index) => {
                        const hidden = index > 0;
                        const descriptionProps = {
                            ...(hidden && { "data-switch-hidden": "" }),
                            className: `${descriptionClassName} ${hidden ? "lg:invisible" : ""}`,
                        };
                        const paragraphs = item.paragraphs.map((paragraph) => (
                            <p key={paragraph} data-switch-text className={paragraphClassName}>
                                {paragraph}
                            </p>
                        ));
                        return (
                            <div key={item.title} data-switch-item={index} className={itemClassName}>
                                <SwitchHeading
                                    title={item.title}
                                    titles={titles}
                                    hidden={hidden}
                                    fit={fitHeadings}
                                    className={headingClassName}
                                />
                                {revealOnMobile ? (
                                    <LineReveal mobileOnly {...descriptionProps}>
                                        {paragraphs}
                                    </LineReveal>
                                ) : (
                                    <div {...descriptionProps}>{paragraphs}</div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
