"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    LINE_HIDDEN,
    PARAGRAPH_PADDING,
    itemProgress,
    lineEaseIn,
    splitMaskedLines,
} from "@/shared/utils/split-lines";

gsap.registerPlugin(ScrollTrigger);

/* Where the rise runs: from when the top of the text reaches this far down
   the screen... */
const START = "top 85%";
/* ...to when the bottom of the text reaches this far down, so the rise lasts
   as long as the text is tall and finishes with it fully in view. Move it
   lower (e.g. "bottom 40%") to make the rise slower still. */
const END = "bottom 55%";

/* Share of the rise each line's own movement takes; the rest is the stagger
   between lines. Smaller = lines arrive more one after another. */
const SPAN = 0.45;

/* By default desktop only, and only when motion is welcome (same query as
   the lg:motion-safe: class below). Elsewhere the text simply shows. With
   mobileOnly it is the other way round: only below desktop. With everywhere
   it runs at both, under the same reduced-motion guard. */
const DESKTOP = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";
const MOBILE = "(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)";
const EVERYWHERE = "(prefers-reduced-motion: no-preference)";

export type LineRevealProps = {
    /* The paragraphs (<p>) to rise in; any other children are left alone */
    children: ReactNode;
    className?: string;
    /* Rise on mobile instead of desktop, for text that does something else
       on desktop (e.g. sits in a pinned strip) */
    mobileOnly?: boolean;
    /* Add the rise on mobile as well, keeping the desktop one as it is */
    everywhere?: boolean;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "className">;

/**
 * Text that rises in line by line as it scrolls into view: every line sits
 * under its own mask and slides up into place, one after another from the top
 * line to the bottom, following the scroll (so it reverses when scrolling
 * back up). It is the entrance half of ScrollSwitch, for text with nothing to
 * swap to.
 */
export function LineReveal({
    children,
    className = "",
    mobileOnly = false,
    everywhere = false,
    ...rest
}: LineRevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wrapper = ref.current;
        if (!wrapper) return;

        const mm = gsap.matchMedia();

        mm.add(everywhere ? EVERYWHERE : mobileOnly ? MOBILE : DESKTOP, () => {
            const paragraphs = Array.from(wrapper.querySelectorAll<HTMLElement>("p"));
            const lines = paragraphs.map(() => [] as HTMLElement[]);
            const state = { progress: 0 };

            /* All lines of all paragraphs move as one wave */
            const render = () => {
                const all = lines.flat();
                all.forEach((line, i) => {
                    const arrived = lineEaseIn(itemProgress(state.progress, i, all.length, SPAN));
                    gsap.set(line, { yPercent: LINE_HIDDEN * (1 - arrived) });
                });
            };

            paragraphs.forEach((paragraph, p) => {
                splitMaskedLines(paragraph, {
                    padding: PARAGRAPH_PADDING,
                    onLines: (split) => {
                        lines[p] = split;
                        render();
                    },
                });
            });

            render();

            /* The lines are tucked under their masks now, so the text can be
               shown without a flash of the unsplit paragraph */
            gsap.set(wrapper, { visibility: "visible" });

            gsap.to(state, {
                progress: 1,
                ease: "none",
                onUpdate: render,
                scrollTrigger: {
                    trigger: wrapper,
                    start: START,
                    end: END,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            return () => gsap.set(wrapper, { clearProps: "visibility" });
        });

        return () => mm.revert();
    }, [mobileOnly, everywhere]);

    return (
        <div
            {...rest}
            ref={ref}
            className={`${className} ${
                everywhere
                    ? "motion-safe:invisible"
                    : mobileOnly
                      ? "max-lg:motion-safe:invisible"
                      : "lg:motion-safe:invisible"
            }`}
        >
            {children}
        </div>
    );
}
