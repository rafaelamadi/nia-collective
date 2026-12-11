"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { Button } from "@/shared/components/ui";
import { getHeaderHeight } from "@/shared/utils/layout";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* Placeholder photo until the real portrait is supplied */
const PORTRAIT =
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=80";

const CREDENTIALS = [
    { role: "Speaker", event: "World Health Summit Global Health Lab · 2026" },
    { role: "Moderator", event: "SNF Nostos Festival · 2026" },
    { role: "Panelist", event: "4th Nalafem Summit · 2025" },
] as const;

/* Scroll budget of the pinned part, in viewport heights */
const PIN_SCREENS = 3;

/* Mobile: scroll budget of the pinned intro, in viewport heights */
const MOBILE_PIN_SCREENS = 1.5;

/* Words start this bright before lighting up (grey → light) */
const DIM = 0.15;

export function FounderBio() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const stage = section.querySelector<HTMLElement>("[data-stage]");
        const header = section.querySelector<HTMLElement>("[data-header]");
        const label = section.querySelector<HTMLElement>("[data-label]");
        const intro = section.querySelector<HTMLElement>("[data-intro]");
        const line = section.querySelector<HTMLElement>("[data-line]");
        const details = section.querySelector<HTMLElement>("[data-details]");
        if (!stage || !header || !label || !intro || !line || !details) return;

        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", section);
        const rowTexts = rows.map((row) => row.firstElementChild as HTMLElement);

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 64rem)",
                mobile: "(max-width: 63.999rem)",
                reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reduceMotion } = context.conditions ?? {};

                /* ── Mobile: pin, intro lights up, then the line draws ── */
                if (!desktop) {
                    /* Reduced motion: no pin, text and line as they are */
                    if (reduceMotion) return;

                    const words = SplitText.create(intro, { type: "words" }).words;
                    gsap.set(words, { opacity: DIM });

                    /* The stage fills the screen under the header, so it pins
                       there while the words light up one by one */
                    gsap.to(words, {
                        opacity: 1,
                        ease: "none",
                        stagger: 0.04,
                        scrollTrigger: {
                            trigger: stage,
                            start: () => `top ${getHeaderHeight()}`,
                            end: () => `+=${window.innerHeight * MOBILE_PIN_SCREENS}`,
                            pin: true,
                            scrub: 1,
                            invalidateOnRefresh: true,
                        },
                    });

                    /* The line draws downward as it scrolls past (as desktop) */
                    gsap.fromTo(
                        line,
                        { scaleY: 0 },
                        {
                            scaleY: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: line,
                                start: "top 85%",
                                end: "bottom 55%",
                                scrub: true,
                            },
                        },
                    );

                    document.fonts?.ready.then(() => ScrollTrigger.refresh());
                    return;
                }

                /* Reduced motion: final layout, no pin, nothing moves */
                if (reduceMotion) {
                    gsap.set(header, { autoAlpha: 0 });
                    gsap.set(label, { opacity: 1 });
                    gsap.set(intro, { autoAlpha: 1 });
                    return;
                }

                /* ── Pinned part: big header → eyebrow → intro lights up ── */

                /* The header layer and the copy are both centred in the
                   stage, so landing on the eyebrow needs only a Y offset
                   and a scale. Re-measured on every refresh. */
                const getScale = () =>
                    parseFloat(getComputedStyle(label).fontSize) /
                    parseFloat(getComputedStyle(rowTexts[1]).fontSize);

                const getY = () => {
                    const labelBox = label.getBoundingClientRect();
                    const stageBox = stage.getBoundingClientRect();
                    return (
                        labelBox.top + labelBox.height / 2 - (stageBox.top + stageBox.height / 2)
                    );
                };

                const introWords = SplitText.create(intro, { type: "words" }).words;

                gsap.set(intro, { autoAlpha: 0 });
                gsap.set(introWords, { opacity: DIM });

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
                        end: () => `+=${window.innerHeight * PIN_SCREENS}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                })
                    /* 2a. Top and bottom rows slide onto the middle row */
                    .to(rows[0], { yPercent: 100, ease: "power2.inOut", duration: 1 }, 0)
                    .to(rows[2], { yPercent: -100, ease: "power2.inOut", duration: 1 }, 0)
                    /* 2b. The single header shrinks onto the eyebrow */
                    .to(header, { y: getY, scale: getScale, ease: "power3.inOut", duration: 1.2 }, 1)
                    /* 2c. Intro fades in grey, then lights up word by word */
                    .to(intro, { autoAlpha: 1, duration: 0.3 }, 1.9)
                    .to(introWords, { opacity: 1, ease: "none", stagger: 0.04, duration: 0.2 }, 2.2);

                /* ── After the pin: scroll-tied reveals ── */

                /* 3. The line draws downward as it scrolls past */
                gsap.fromTo(
                    line,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: line,
                            start: "top 85%",
                            end: "bottom 55%",
                            scrub: true,
                        },
                    },
                );

                /* 4. Credentials and button light up grey → light, in order */
                const detailWords = gsap.utils
                    .toArray<HTMLElement>("[data-reveal]", details)
                    .flatMap((element) => SplitText.create(element, { type: "words" }).words);
                const button = details.querySelector("a, button");
                const detailItems = button ? [...detailWords, button] : detailWords;

                gsap.fromTo(
                    detailItems,
                    { opacity: DIM },
                    {
                        opacity: 1,
                        ease: "none",
                        stagger: 0.05,
                        /* Finishes as the block's bottom reaches the bottom of
                           the screen, so it completes even when this is the
                           last section on the page */
                        scrollTrigger: {
                            trigger: details,
                            start: "top bottom",
                            end: "bottom bottom",
                            scrub: true,
                        },
                    },
                );

                /* Fonts change the layout above; re-measure once they land */
                document.fonts?.ready.then(() => ScrollTrigger.refresh());
            },
        );

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="founder-heading"
            className="bg-[var(--bg-primary)] max-lg:motion-safe:bg-transparent"
        >
            {/* ── Stage: one screen tall and pinned (mobile too, with motion) ── */}
            <div
                data-stage
                className="relative flex flex-col items-center overflow-hidden px-5 pt-[var(--spacing-10)] text-center max-lg:motion-safe:min-h-[calc(100dvh-var(--header-height))] max-lg:motion-safe:justify-center max-lg:motion-safe:pt-0 lg:h-[calc(100dvh-var(--header-height))] lg:justify-center lg:px-[var(--spacing-30)] lg:pt-0"
            >
                {/* Big stacked header (decoration, desktop only). It shrinks
                    onto the real heading below. */}
                <div
                    data-header
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center will-change-transform lg:flex"
                >
                    {[0, 1, 2].map((row) => (
                        <div key={row} data-row className="w-full overflow-hidden">
                            <span className="block whitespace-nowrap font-display text-8xl font-bold uppercase leading-none text-[var(--bg-secondary)] will-change-transform">
                                Our founder
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col items-center gap-[var(--spacing-8)]">
                    {/* Same type settings as the big rows (only smaller), so the
                        shrink lands on it exactly. Hidden on desktop until the
                        script decides: the scaled header stands in for it. */}
                    <h2
                        id="founder-heading"
                        data-label
                        className="mb-0 font-display text-base font-bold uppercase leading-none text-[var(--bg-secondary)] lg:opacity-0"
                    >
                        Our founder
                    </h2>

                    {/* Wrap width of the intro: change the rem value to taste */}
                    <p
                        data-intro
                        className="mb-0 max-w-[44rem] text-lead font-medium text-[var(--text-inverse)] lg:invisible"
                    >
                        Serah Makka is a development and advocacy leader who has spent two
                        decades leading high level advocacy, policy reform and coalition building
                        to advance African priorities. A Harvard Kennedy School graduate and
                        Archbishop Desmond Tutu Fellow, she is recognised among the Global Top 35
                        Under 35 in International Affairs.
                    </p>
                </div>
            </div>

            {/* ── After the pin ── */}
            <div className="flex flex-col items-center px-5 pb-[var(--spacing-10)] pt-[var(--spacing-10)] text-center lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)] lg:pt-0">
                <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden">
                    <Image
                        src={PORTRAIT}
                        alt="Portrait of Serah Makka"
                        fill
                        sizes="(min-width: 28rem) 28rem, 100vw"
                        className="object-cover object-center"
                    />
                </div>

                {/* Decorative divider, drawn downward on scroll */}
                <span
                    data-line
                    aria-hidden="true"
                    className="mt-[var(--spacing-10)] block h-[var(--spacing-24)] w-px origin-top bg-[var(--text-inverse)] lg:mt-[var(--spacing-14)] lg:h-[var(--spacing-32)]"
                />

                <div
                    data-details
                    className="mt-[var(--spacing-10)] flex flex-col items-center gap-[var(--spacing-10)] lg:mt-[var(--spacing-14)]"
                >
                    <ul className="flex flex-col gap-[var(--spacing-6)]">
                        {CREDENTIALS.map((credential) => (
                            <li key={credential.event} className="flex flex-col gap-[var(--spacing-1)]">
                                <p
                                    data-reveal
                                    className="mb-0 text-sm font-medium uppercase text-[var(--text-tertiary)]"
                                >
                                    {credential.role}
                                </p>
                                <p data-reveal className="mb-0 text-base text-[var(--text-inverse)]">
                                    {credential.event}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <Button as="link" href="/about" variant="inverse" size="lg">
                        Find out more
                    </Button>
                </div>
            </div>
        </section>
    );
}
