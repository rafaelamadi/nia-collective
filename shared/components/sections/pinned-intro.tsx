"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { dimWords, mixRgb } from "@/shared/utils/dim-words";
import { getHeaderHeight } from "@/shared/utils/layout";

import { LineReveal } from "./line-reveal";

gsap.registerPlugin(ScrollTrigger);

/* Words start as this much of the light colour over the dark background
   (the same grey the other light-up text shows), then light up */
const DIM = 0.15;

export type PinnedIntroProps = {
    /* The heading: shown big, stacked three times, then shrunk onto the small
       mustard label of the same text */
    title: string;
    /* Id of the small heading, for the section's aria-labelledby */
    headingId: string;
    /* The paragraph that lights up under the heading. Colour a stretch of it
       with a span if needed; the rest takes the light text colour. */
    children: ReactNode;
    /* Size and wrap width of the paragraph */
    introClassName?: string;
    /* Scroll budget of the pinned part, in viewport heights */
    pinScreens?: number;
    /* Rise the intro in line by line on mobile (desktop keeps the pinned
       timeline that fades it in and lights up its words) */
    revealIntro?: boolean;
    /* Colour of the big stacked heading and the small label: mustard for the
       parent brand, brown for NIA Impact */
    accentClassName?: string;
};

/**
 * Dark, one-screen opening that pins on desktop: the big heading arrives as
 * three stacked rows sliding in from alternating sides, the outer rows close
 * onto the middle one, the single heading shrinks onto the small mustard
 * label, then the paragraph lights up word by word. On mobile it simply
 * stacks, with no animation.
 */
export function PinnedIntro({
    title,
    headingId,
    children,
    introClassName = "",
    pinScreens = 4,
    revealIntro = false,
    accentClassName = "text-[var(--bg-secondary)]",
}: PinnedIntroProps) {
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;

        const one = (selector: string) => stage.querySelector<HTMLElement>(selector);

        const header = one("[data-header]");
        const label = one("[data-label]");
        const intro = one("[data-intro]");
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", stage);
        if (!header || !label || !intro || rows.length < 3) return;

        const rowTexts = rows.map((row) => row.firstElementChild as HTMLElement);

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 64rem)",
                reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reduceMotion } = context.conditions ?? {};
                /* Mobile: no animation for now, the layout simply stacks */
                if (!desktop) return;

                /* Reduced motion: final layout, no pin, nothing moves */
                if (reduceMotion) {
                    gsap.set(header, { autoAlpha: 0 });
                    gsap.set(label, { opacity: 1 });
                    gsap.set(intro, { autoAlpha: 1 });
                    return;
                }

                /* One shared dim grey for every word, whatever its final colour */
                const dim = mixRgb(
                    getComputedStyle(intro).color,
                    getComputedStyle(stage).backgroundColor,
                    DIM,
                );

                /* The header layer and the copy are both centred in the
                   stage, so landing on the label needs only a Y offset and a
                   scale. Re-measured on every refresh. */
                const getScale = () =>
                    parseFloat(getComputedStyle(label).fontSize) /
                    parseFloat(getComputedStyle(rowTexts[1]).fontSize);

                const getY = () => {
                    const labelBox = label.getBoundingClientRect();
                    const stageBox = stage.getBoundingClientRect();
                    return labelBox.top + labelBox.height / 2 - (stageBox.top + stageBox.height / 2);
                };

                const introWords = dimWords(intro, dim);
                gsap.set(intro, { autoAlpha: 0 });

                /* 1. Entry: rows slide in from alternating sides while the
                      section scrolls up into view */
                gsap.fromTo(
                    rowTexts,
                    { xPercent: (i: number) => (i % 2 === 0 ? 30 : -30) },
                    {
                        xPercent: 0,
                        ease: "none",
                        scrollTrigger: {
                            trigger: stage,
                            start: "top bottom",
                            end: () => `top ${getHeaderHeight()}`,
                            scrub: true,
                            invalidateOnRefresh: true,
                        },
                    },
                );

                /* 2. Pinned timeline */
                gsap.timeline({
                    scrollTrigger: {
                        trigger: stage,
                        start: () => `top ${getHeaderHeight()}`,
                        end: () => `+=${window.innerHeight * pinScreens}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                })
                    /* 2a. Top and bottom rows slide onto the middle row */
                    .to(rows[0], { yPercent: 100, ease: "power2.inOut", duration: 1 }, 0)
                    .to(rows[2], { yPercent: -100, ease: "power2.inOut", duration: 1 }, 0)
                    /* 2b. The single heading shrinks onto the label */
                    .to(header, { y: getY, scale: getScale, ease: "power3.inOut", duration: 1.2 }, 1)
                    /* 2c. The paragraph fades in grey, then lights up word by word */
                    .to(intro, { autoAlpha: 1, duration: 0.3 }, 1.9)
                    .to(
                        introWords.words,
                        { color: introWords.color, ease: "none", stagger: 0.04, duration: 0.2 },
                        2.2,
                    )
                    /* 2d. A short hold on the finished paragraph before the pin lets go */
                    .to({}, { duration: 0.5 });

                /* Fonts change the layout above; re-measure once they land */
                document.fonts?.ready.then(() => ScrollTrigger.refresh());
            },
        );

        return () => mm.revert();
    }, [pinScreens]);

    return (
        <div
            ref={stageRef}
            className="relative flex flex-col items-center overflow-hidden bg-[var(--bg-primary)] px-5 pt-[var(--spacing-10)] text-center text-[var(--text-inverse)] lg:h-[calc(100dvh-var(--header-height))] lg:justify-center lg:px-[var(--spacing-30)] lg:pt-0"
        >
            {/* Big stacked header (decoration, desktop only). It shrinks onto
                the real label below. Size: 8.75rem (140px), easing down on
                narrower desktops so the line always fits; change to taste. */}
            <div
                data-header
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center will-change-transform lg:flex"
            >
                {[0, 1, 2].map((row) => (
                    <div key={row} data-row className="w-full overflow-hidden">
                        <span className={`block whitespace-nowrap font-display text-[length:min(8.75rem,10vw)] font-bold uppercase leading-none will-change-transform ${accentClassName}`}>
                            {title}
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex flex-col items-center gap-[var(--spacing-8)]">
                {/* Same type settings as the big rows (only smaller), so the
                    shrink lands on it exactly. Hidden on desktop until the
                    script decides: the scaled header stands in for it. */}
                <h2
                    id={headingId}
                    data-label
                    className={`mb-0 font-display text-base font-bold uppercase leading-none lg:opacity-0 ${accentClassName}`}
                >
                    {title}
                </h2>

                {revealIntro ? (
                    <LineReveal mobileOnly className="lg:contents">
                        <p
                            data-intro
                            className={`mb-0 text-[var(--text-inverse)] lg:invisible ${introClassName}`}
                        >
                            {children}
                        </p>
                    </LineReveal>
                ) : (
                    <p
                        data-intro
                        className={`mb-0 text-[var(--text-inverse)] lg:invisible ${introClassName}`}
                    >
                        {children}
                    </p>
                )}
            </div>
        </div>
    );
}
