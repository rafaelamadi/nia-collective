"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { PinUnder } from "@/shared/components/sections";
import { Button } from "@/shared/components/ui";
import { dimWords as dimWordsOn, mixRgb } from "@/shared/utils/dim-words";
import { getHeaderHeight } from "@/shared/utils/layout";

gsap.registerPlugin(ScrollTrigger);

const PRACTICES = [
    {
        name: "NIA Voice",
        href: "/voice",
        chip: "bg-[var(--bg-secondary)]",
        description:
            "Our founder-led practice through which we engage audiences, convene important conversations, and facilitate strategic dialogue. When you engage NIA Voice, you are working directly with Serah to design and lead a keynote, speak at or moderate a high-level panel, executive roundtable, or leadership retreat.",
    },
    {
        name: "NIA Impact",
        href: "/impact",
        chip: "bg-[var(--bg-tertiary)]",
        description:
            "Our emerging institutional advisory and execution practice, helping organisations shape policy, strengthen institutions, and translate strategic priorities into action. Engage NIA Impact for advocacy, strategy and advisory, institutional design, or sustained implementation.",
    },
] as const;

/* Scroll budget of the pinned part, in viewport heights */
const PIN_SCREENS = 4;

/* Words start as this much of the light colour over the dark background
   (the same grey Founder bio's dim words show), then light up */
const DIM = 0.15;

/* Thin connector line, light on the dark background */
const LINE = "block bg-[var(--text-inverse)]";

export function Organisation() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const one = (selector: string) => section.querySelector<HTMLElement>(selector);
        const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, section);

        const stage = one("[data-stage]");
        const header = one("[data-header]");
        const left = one("[data-half='left']");
        const right = one("[data-half='right']");
        const label = one("[data-label]");
        const intro = one("[data-intro]");
        const together = one("[data-together]");
        const closing = one("[data-closing]");
        const stageStem = one("[data-stage-stem]");
        if (!stage || !header || !left || !right || !label || !intro || !together || !closing)
            return;

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 64rem)",
                mobile: "(max-width: 63.999rem)",
                reduceMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reduceMotion } = context.conditions ?? {};

                /* Single lines (stems) draw downward as they scroll past */
                const drawStems = () => {
                    all("[data-stem]").forEach((stem) => {
                        gsap.fromTo(
                            stem,
                            { scaleY: 0 },
                            {
                                scaleY: 1,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: stem,
                                    start: "top 85%",
                                    end: "bottom 55%",
                                    scrub: true,
                                },
                            },
                        );
                    });
                };

                /* Mobile: the layout stacks; only the lines draw. With
                   reduced motion they simply show. */
                if (!desktop) {
                    if (!reduceMotion) drawStems();
                    return;
                }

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
                    getComputedStyle(section).backgroundColor,
                    DIM,
                );

                const dimWords = (element: HTMLElement) => dimWordsOn(element, dim);

                /* ── Pinned part: halves meet → shrink onto heading → sub-line lights up ── */

                /* The header layer and the copy are both centred in the
                   stage, so landing on the heading needs only a Y offset
                   and a scale. Re-measured on every refresh. */
                const getScale = () =>
                    parseFloat(getComputedStyle(label).fontSize) /
                    parseFloat(getComputedStyle(left).fontSize);

                const getY = () => {
                    const labelBox = label.getBoundingClientRect();
                    const stageBox = stage.getBoundingClientRect();
                    return (
                        labelBox.top + labelBox.height / 2 - (stageBox.top + stageBox.height / 2)
                    );
                };

                const introWords = dimWords(intro);
                gsap.set(intro, { autoAlpha: 0 });

                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: stage,
                        start: () => `top ${getHeaderHeight()}`,
                        end: () => `+=${window.innerHeight * PIN_SCREENS}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });

                timeline
                    /* 1. "How NIA" from the left, "is organised" from the
                          right, each starting just off screen */
                    .fromTo(
                        left,
                        { x: () => -(left.offsetLeft + left.offsetWidth) },
                        { x: 0, ease: "power3.out", duration: 1 },
                        0,
                    )
                    .fromTo(
                        right,
                        { x: () => header.offsetWidth - right.offsetLeft },
                        { x: 0, ease: "power3.out", duration: 1 },
                        0,
                    )
                    /* 2. The joined line shrinks onto the heading */
                    .to(
                        header,
                        { y: getY, scale: getScale, ease: "power3.inOut", duration: 1.2 },
                        1.2,
                    )
                    /* 3. Sub-line fades in grey, then lights up word by word */
                    .to(intro, { autoAlpha: 1, duration: 0.3 }, 2.1)
                    .to(
                        introWords.words,
                        {
                            color: introWords.color,
                            ease: "none",
                            stagger: 0.04,
                            duration: 0.2,
                        },
                        2.4,
                    );

                /* 4. Then the stem draws down from under the sub-line to the
                      bottom of the stage, where the tree carries on */
                if (stageStem) {
                    timeline.fromTo(
                        stageStem,
                        { scaleY: 0 },
                        { scaleY: 1, ease: "none", duration: 0.8 },
                    );
                }

                /* ── After the pin: scroll-tied lines and reveals ── */

                drawStems();

                /* Brackets: top = bar outward, then legs down;
                             bottom = legs down, then bar inward */
                all("[data-bracket]").forEach((bracket) => {
                    const bars = gsap.utils.toArray<HTMLElement>("[data-bar]", bracket);
                    const legs = gsap.utils.toArray<HTMLElement>("[data-leg]", bracket);
                    const barFirst = bracket.dataset.bracket === "top";

                    const timeline = gsap.timeline({
                        scrollTrigger: {
                            trigger: bracket,
                            start: "top 85%",
                            end: "bottom 55%",
                            scrub: true,
                        },
                    });
                    const drawBars = () =>
                        timeline.fromTo(
                            bars,
                            { scaleX: 0 },
                            { scaleX: 1, ease: "none", duration: 1 },
                        );
                    const drawLegs = () =>
                        timeline.fromTo(
                            legs,
                            { scaleY: 0 },
                            { scaleY: 1, ease: "none", duration: 2 },
                        );

                    if (barFirst) {
                        drawBars();
                        drawLegs();
                    } else {
                        drawLegs();
                        drawBars();
                    }
                });

                /* "Together…" lights up word by word */
                const togetherWords = dimWords(together);
                gsap.to(togetherWords.words, {
                    color: togetherWords.color,
                    ease: "none",
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: together,
                        start: "top 85%",
                        end: "bottom 55%",
                        scrub: true,
                    },
                });

                /* Closing note lights up, then the button. Finishes as the
                   block's bottom reaches the bottom of the screen. */
                const closingWords = dimWords(closing);
                const button = section.querySelector<HTMLElement>("[data-cta]");
                const closingTimeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: closing.parentElement ?? closing,
                        start: "top bottom",
                        end: "bottom bottom",
                        scrub: true,
                    },
                });
                closingTimeline.to(closingWords.words, {
                    color: closingWords.color,
                    ease: "none",
                    stagger: 0.05,
                    duration: 0.2,
                });
                if (button) {
                    closingTimeline.fromTo(
                        button,
                        { opacity: DIM },
                        { opacity: 1, ease: "none", duration: 0.3 },
                    );
                }

                /* Fonts change the layout above; re-measure once they land */
                document.fonts?.ready.then(() => ScrollTrigger.refresh());
            },
        );

        return () => mm.revert();
    }, []);

    return (
        /* Mobile: held in place near its end while the next section slides
           over it (see PinUnder) */
        <PinUnder>
            <section
                ref={sectionRef}
                aria-labelledby="organisation-heading"
                className="bg-[var(--bg-primary)] text-center"
            >
                {/* ── Stage: one screen tall and pinned on desktop. Three rows:
                equal space above and below keeps the copy centred, and the
                stem fills the space below. ── */}
                <div
                    data-stage
                    className="relative flex flex-col items-center overflow-hidden px-5 pt-[var(--spacing-10)] lg:grid lg:h-[calc(100dvh-var(--header-height))] lg:grid-rows-[1fr_auto_1fr] lg:justify-items-center lg:px-[var(--spacing-30)] lg:pt-0"
                >
                    {/* Big header (decoration, desktop only): two halves slide
                    in, meet, then shrink onto the real heading below */}
                    <div
                        data-header
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center will-change-transform lg:flex"
                    >
                        <p className="mb-0 whitespace-nowrap font-display text-7xl font-bold uppercase leading-none text-[var(--text-inverse)]">
                            <span data-half="left" className="inline-block will-change-transform">
                                How NIA
                            </span>{" "}
                            <span data-half="right" className="inline-block will-change-transform">
                                is organised
                            </span>
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-[var(--spacing-8)] lg:row-start-2">
                        {/* Same type settings as the big header (only smaller),
                        so the shrink lands on it exactly. Hidden on desktop
                        until the script decides. */}
                        <h2
                            id="organisation-heading"
                            data-label
                            className="mb-0 font-display text-base font-bold uppercase leading-none text-[var(--text-inverse)] lg:opacity-0"
                        >
                            How NIA is organised
                        </h2>

                        {/* Wrap width of the sub-line: change the rem value to taste */}
                        <p
                            data-intro
                            className="mb-0 max-w-[44rem] text-lead font-medium text-[var(--text-inverse)] lg:invisible"
                        >
                            <span className="text-[var(--bg-secondary)]">
                                One collective. Two complementary practices.
                            </span>{" "}
                            NIA Collective operates through two complementary but commercially
                            distinct practices.
                        </p>
                    </div>

                    {/* Stem (desktop): from just under the sub-line to the bottom
                    of the stage, so it meets the tree when the pin releases */}
                    <span
                        data-stage-stem
                        aria-hidden="true"
                        className={`${LINE} hidden w-px origin-top lg:row-start-3 lg:mt-[var(--spacing-16)] lg:block lg:self-stretch`}
                    />
                </div>

                {/* ── After the pin: the tree ── */}
                <div className="flex flex-col items-center px-5 pb-[var(--spacing-10)] pt-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)] lg:pt-0">
                    {/* Stem down to the split (mobile; on desktop it lives in the stage) */}
                    <span
                        data-stem
                        aria-hidden="true"
                        className={`${LINE} h-[var(--spacing-16)] w-px origin-top lg:hidden`}
                    />

                    {/* Top bracket (desktop): bar from the centre outward, then a
                    leg down to each practice */}
                    <div
                        data-bracket="top"
                        aria-hidden="true"
                        className="relative hidden h-[calc(var(--spacing-32)+var(--spacing-24))] w-full lg:block"
                    >
                        <span
                            data-bar
                            className={`${LINE} absolute left-[16.6667%] right-1/2 top-0 h-px origin-right`}
                        />
                        <span
                            data-bar
                            className={`${LINE} absolute left-1/2 right-[16.6667%] top-0 h-px origin-left`}
                        />
                        <span
                            data-leg
                            className={`${LINE} absolute bottom-0 left-[16.6667%] top-0 w-px origin-top`}
                        />
                        <span
                            data-leg
                            className={`${LINE} absolute bottom-0 right-[16.6667%] top-0 w-px origin-top`}
                        />
                    </div>

                    {/* The two practices: outer thirds of the width, buttons
                    aligned at the bottom */}
                    <div className="mt-[var(--spacing-10)] grid w-full gap-[var(--spacing-8)] lg:my-[var(--spacing-8)] lg:grid-cols-3 lg:gap-x-0">
                        {PRACTICES.map((practice, index) => (
                            <Fragment key={practice.name}>
                                {/* Mobile: a line between the two practices */}
                                {index > 0 && (
                                    <span
                                        data-stem
                                        aria-hidden="true"
                                        className={`${LINE} mx-auto h-[var(--spacing-16)] w-px origin-top lg:hidden`}
                                    />
                                )}
                                <div
                                    className={`flex flex-col items-center gap-[var(--spacing-8)] ${index === 0 ? "lg:col-start-1" : "lg:col-start-3"}`}
                                >
                                    <p
                                        className={`mb-0 px-3 py-1.5 font-display text-2xl font-bold uppercase text-[var(--text-primary)] ${practice.chip}`}
                                    >
                                        {practice.name}
                                    </p>
                                    <p className="mb-0 text-lg leading-snug text-[var(--text-inverse)]">
                                        {practice.description}
                                    </p>
                                    <Button
                                        as="link"
                                        href={practice.href}
                                        variant="inverse"
                                        size="lg"
                                        className="mt-auto"
                                    >
                                        Find out more
                                    </Button>
                                </div>
                            </Fragment>
                        ))}
                    </div>

                    {/* Bottom bracket (desktop): a leg down from each practice,
                    then the bar inward to the centre */}
                    <div
                        data-bracket="bottom"
                        aria-hidden="true"
                        className="relative hidden h-[calc(var(--spacing-32)+var(--spacing-24))] w-full lg:block"
                    >
                        <span
                            data-leg
                            className={`${LINE} absolute bottom-0 left-[16.6667%] top-0 w-px origin-top`}
                        />
                        <span
                            data-leg
                            className={`${LINE} absolute bottom-0 right-[16.6667%] top-0 w-px origin-top`}
                        />
                        <span
                            data-bar
                            className={`${LINE} absolute bottom-0 left-[16.6667%] right-1/2 h-px origin-left`}
                        />
                        <span
                            data-bar
                            className={`${LINE} absolute bottom-0 left-1/2 right-[16.6667%] h-px origin-right`}
                        />
                    </div>

                    {/* Stem from the join down to "Together…" */}
                    <span
                        data-stem
                        aria-hidden="true"
                        className={`${LINE} mt-[var(--spacing-10)] h-[var(--spacing-16)] w-px origin-top lg:mt-0 lg:h-[calc(var(--spacing-32)*2)]`}
                    />

                    {/* Wrap width of the statement: change the px value to taste */}
                    <p
                        data-together
                        className="mb-0 mt-[var(--spacing-10)] max-w-[640px] text-lg text-[var(--text-inverse)] lg:mt-[var(--spacing-16)]"
                    >
                        Together, NIA Voice and NIA Impact reflect our belief that influence and
                        implementation are essential parts of meaningful progress.
                    </p>

                    {/* Line down to the closing note */}
                    <span
                        data-stem
                        aria-hidden="true"
                        className={`${LINE} mt-[var(--spacing-10)] h-[var(--spacing-24)] w-px origin-top lg:mt-[var(--spacing-14)] lg:h-[var(--spacing-32)]`}
                    />

                    <div className="mt-[var(--spacing-10)] flex flex-col items-center gap-[var(--spacing-10)] lg:mt-[var(--spacing-14)]">
                        {/* Wrap width of the closing note: change the px value to taste */}
                        {/* grey-400: readable on the black background */}
                        <p
                            data-closing
                            className="mb-0 max-w-[860px] font-sans text-[length:var(--text-2xl)] font-bold leading-[var(--leading-snug)] text-[var(--text-tertiary)] lg:text-[length:var(--text-3xl)]"
                        >
                            When an engagement spans both practices, we scope and price each
                            workstream separately so expectations and deliverables remain clear from
                            day one.
                        </p>

                        <Button as="link" href="/contact" variant="inverse" size="lg" data-cta>
                            Work with us
                        </Button>
                    </div>
                </div>
            </section>
        </PinUnder>
    );
}
