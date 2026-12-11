"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { LineReveal } from "@/shared/components/sections";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Recognition = {
    /* "Current", a year, or "Education" */
    period: string;
    title: string;
    detail: string;
};

const RECOGNITIONS: readonly Recognition[] = [
    {
        period: "Current",
        title: "Faculty member, School of Politics, Policy, and Governance (SPPG)",
        detail: "Teaches governance and civic participation, focusing on strengthening the Office of the Citizen.",
    },
    {
        period: "Current",
        title: "Board and advisory roles",
        detail: "Serves on the boards of the Institute for Public Policy Research (IPPR, UK), Resilience Action Network Africa (RANA), Future Perspectives, and AdvoKC.",
    },
    {
        period: "2018",
        title: "Archbishop Desmond Tutu Leadership Fellow, African Leadership Institute",
        detail: "Selected for leadership in amplifying citizen voices and advancing accountable governance across Africa.",
    },
    {
        period: "2012",
        title: "Global Top 35 Under 35 in International Affairs",
        detail: "Recognised for contributions to global foreign policy and international development advocacy.",
    },
    {
        period: "Education",
        title: "Master in Public Policy (MPP), Harvard Kennedy School",
        detail: "Bachelor of Arts in Economics, University of North Florida",
    },
];

type Engagement = {
    role: string;
    event: string;
    year: string;
};

const ENGAGEMENTS: readonly Engagement[] = [
    { role: "Speaker", event: "World Health Summit Global Health Lab", year: "2026" },
    { role: "Moderator", event: "SNF Nostos Festival", year: "2026" },
    { role: "Panelist", event: "4th Nalafem Summit", year: "2025" },
    { role: "Moderator", event: "World Health Summit Keynote Session", year: "2025" },
    { role: "Moderator", event: "Hamburg Sustainability Conference", year: "2025" },
    { role: "Panelist", event: "MDB Reform and African Priorities Workshop", year: "2024" },
    { role: "Moderator", event: "30th Nigerian Economic Summit Plenary Session", year: "2024" },
    { role: "Speaker", event: "Women Energize Women Conference", year: "2023" },
];

/* Words start this bright before lighting up (grey → light) */
const DIM = 0.15;

/* Decorative divider, drawn downward on scroll */
const LINE =
    "block h-[var(--spacing-24)] w-px origin-top bg-[var(--text-inverse)] lg:h-[var(--spacing-32)]";

/**
 * Black, centred block after the career highlights: governance, faculty and
 * recognitions, then selected speaking engagements, each introduced by a line
 * drawn downward, with the entries lighting up word by word as they scroll
 * in. Its background comes from the BackgroundShift around it on desktop.
 */
export function Recognitions() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const mm = gsap.matchMedia();

        /* Each line draws downward as it scrolls past */
        const drawLines = () => {
            gsap.utils.toArray<HTMLElement>("[data-line]", section).forEach((line) => {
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
            });
        };

        /* Mobile: just the lines; the lists show as they are */
        mm.add("(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)", () => {
            drawLines();
        });

        /* Reduced motion: no animation, everything shows as is */
        mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
            /* 1. The lines */
            drawLines();

            /* 2. Each list lights up grey → light, word by word, in order */
            gsap.utils.toArray<HTMLElement>("[data-list]", section).forEach((list) => {
                const words = gsap.utils
                    .toArray<HTMLElement>("[data-reveal]", list)
                    .flatMap((element) => SplitText.create(element, { type: "words" }).words);

                gsap.fromTo(
                    words,
                    { opacity: DIM },
                    {
                        opacity: 1,
                        ease: "none",
                        stagger: 0.05,
                        scrollTrigger: {
                            trigger: list,
                            start: "top 85%",
                            end: "bottom 65%",
                            scrub: true,
                        },
                    },
                );
            });

            /* Fonts change the layout; re-measure once they land */
            document.fonts?.ready.then(() => ScrollTrigger.refresh());
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="recognitions-heading"
            /* Solid black with reduced motion; otherwise the BackgroundShift
               around it fades the colour in */
            className="bg-[var(--bg-primary)] px-5 py-[var(--spacing-10)] text-center lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)] motion-safe:bg-transparent"
        >
            <div className="flex flex-col items-center">
                <h2
                    id="recognitions-heading"
                    className="mb-0 font-sans text-4xl font-medium text-[var(--text-inverse)]"
                >
                    Governance, faculty and recognitions
                </h2>

                <span data-line aria-hidden="true" className={`mt-[var(--spacing-10)] lg:mt-[var(--spacing-14)] ${LINE}`} />

                {/* Wrap width of each entry: change the rem value to taste */}
                <ul
                    data-list
                    className="m-0 mt-[var(--spacing-10)] flex max-w-[40rem] list-none flex-col gap-[var(--spacing-10)] p-0 lg:mt-[var(--spacing-14)]"
                >
                    {RECOGNITIONS.map((item) => (
                        <li key={item.title} className="flex flex-col gap-[var(--spacing-2)]">
                            <p
                                data-reveal
                                className="mb-0 text-sm font-medium uppercase text-[var(--text-tertiary)]"
                            >
                                {item.period}
                            </p>
                            <p data-reveal className="mb-0 text-lg text-[var(--text-inverse)]">
                                {item.title}
                            </p>
                            {/* Mobile: the detail's lines rise in as it scrolls into view */}
                            <LineReveal mobileOnly>
                                <p
                                    data-reveal
                                    className="mb-0 text-base text-[var(--text-tertiary)]"
                                >
                                    {item.detail}
                                </p>
                            </LineReveal>
                        </li>
                    ))}
                </ul>

                <span data-line aria-hidden="true" className={`mt-[var(--spacing-16)] lg:mt-[var(--spacing-20)] ${LINE}`} />

                <h3 className="mb-0 mt-[var(--spacing-10)] font-sans text-3xl font-medium text-[var(--text-inverse)] lg:mt-[var(--spacing-14)]">
                    Selected speaking engagements
                </h3>

                <ul
                    data-list
                    className="m-0 mt-[var(--spacing-10)] grid list-none gap-[var(--spacing-6)] p-0 lg:mt-[var(--spacing-14)] lg:grid-cols-2 lg:gap-x-[var(--spacing-20)] lg:gap-y-[var(--spacing-8)]"
                >
                    {ENGAGEMENTS.map((item) => (
                        <li key={`${item.event}-${item.year}`} className="flex flex-col gap-[var(--spacing-1)]">
                            <p
                                data-reveal
                                className="mb-0 text-sm font-medium uppercase text-[var(--text-tertiary)]"
                            >
                                {item.role}
                            </p>
                            {/* Mobile: the line rises in as it scrolls into view */}
                            <LineReveal mobileOnly>
                                <p
                                    data-reveal
                                    className="mb-0 text-base text-[var(--text-inverse)]"
                                >
                                    {item.event} · {item.year}
                                </p>
                            </LineReveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
