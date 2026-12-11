"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/shared/components/ui";
import { LineReveal } from "@/shared/components/sections";
import { getCaseStudiesByService, type ServiceId } from "@/shared/data";

gsap.registerPlugin(ScrollTrigger);

/* Mobile only, and only when motion is welcome */
const MOBILE = "(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)";

type Service = {
    /* Its work is the case studies filed under this id */
    id: ServiceId;
    /* Tab label; shown uppercase as the panel title */
    name: string;
    /* Paragraphs under "How we help" */
    howWeHelp: readonly string[];
    /* Optional note under the paragraphs, shown after a bold "Note:" */
    note?: string;
    /* Bullets under "What we do" */
    whatWeDo: readonly string[];
    /* Heading above this service's work; the block is hidden when no case
       study is filed under the service */
    workHeading?: string;
};

/* Every service follows the same pattern, so to add one, add an object here.
   Bracketed text is a placeholder until the real copy is supplied. */
const SERVICES: readonly Service[] = [
    {
        id: "advocacy",
        name: "Advocacy",
        howWeHelp: [
            "Influencing policy decisions and securing financing requires a strong understanding of the decision making environment, the ability to make a persuasive case for change and a deliberate approach to building the support needed to secure action.",
            "We help organisations to navigate this landscape by building credible, evidence-led cases, cultivating strategic relationships and designing engagement strategies that create real traction with the institutions and individuals whose decisions can turn plans into results.",
        ],
        note: "We do not guarantee policy outcomes, access or influence. What we commit to is rigorous strategy, honest advice and disciplined follow-through.",
        whatWeDo: [
            "Advocacy strategy and campaign design",
            "Issue analysis and political economy mapping",
            "Stakeholder and decision maker analysis",
            "Coalition and partnership development",
            "Advocacy narratives and message development",
            "Advocacy capacity building",
            "Policy and financing engagement plans",
            "Monitoring of influence, policy uptake and progress",
        ],
        workHeading: "Some of our advocacy work include:",
    },
    {
        id: "strategy-and-advisory",
        name: "Strategy & Advisory",
        howWeHelp: ["[How we help: copy to come]"],
        whatWeDo: ["[What we do: copy to come]"],
    },
    {
        id: "institution-building",
        name: "Institution Building",
        howWeHelp: ["[How we help: copy to come]"],
        whatWeDo: ["[What we do: copy to come]"],
    },
    {
        id: "execution-and-transformation",
        name: "Execution & Transformation",
        howWeHelp: ["[How we help: copy to come]"],
        whatWeDo: ["[What we do: copy to come]"],
    },
];

export function OurServices() {
    const [activeId, setActiveId] = useState(SERVICES[0].id);
    const active = SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

    /* Each card opens its case study */
    const work = getCaseStudiesByService(active.id);

    /* Mobile: each work photo wipes up as it scrolls in (the same wipe as the
       Voice engagement photos). Re-run per tab, since the panel is keyed by
       the service and its cards are new nodes each time. */
    useEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(MOBILE, () => {
            const images = gsap.utils.toArray<HTMLElement>("[data-work-image]");

            const triggers = images.map((image) =>
                ScrollTrigger.create({
                    trigger: image,
                    start: "top 85%",
                    onEnter: () => image.setAttribute("data-active", "true"),
                    onLeaveBack: () => image.removeAttribute("data-active"),
                }),
            );

            return () => {
                triggers.forEach((trigger) => trigger.kill());
                images.forEach((image) => image.removeAttribute("data-active"));
            };
        });

        return () => mm.revert();
    }, [activeId]);

    /* Left and right arrows move between the tabs */
    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

        const index = SERVICES.findIndex((service) => service.id === activeId);
        const step = event.key === "ArrowRight" ? 1 : -1;
        const next = SERVICES[(index + step + SERVICES.length) % SERVICES.length];

        setActiveId(next.id);
        document.getElementById(`service-tab-${next.id}`)?.focus();
    };

    return (
        <section aria-labelledby="impact-services-heading" className="max-lg:relative max-lg:z-10 bg-[var(--bg-page)]">
            <div className="px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                <h2
                    id="impact-services-heading"
                    className="mb-0 text-center font-sans text-5xl font-bold text-[var(--text-primary)]"
                >
                    Our services
                </h2>

                {/* ── Tabs ── */}
                <div
                    role="tablist"
                    aria-label="Our services"
                    onKeyDown={onKeyDown}
                    className="mt-[var(--spacing-10)] -mx-5 flex flex-nowrap justify-start gap-[var(--spacing-4)] overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:mt-[var(--spacing-16)] lg:flex-wrap lg:justify-center lg:gap-[var(--spacing-6)] lg:overflow-visible lg:px-0"
                >
                    {SERVICES.map((service) => {
                        const selected = service.id === activeId;

                        return (
                            <button
                                key={service.id}
                                id={`service-tab-${service.id}`}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                aria-controls={`service-panel-${service.id}`}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActiveId(service.id)}
                                className={`shrink-0 cursor-pointer whitespace-nowrap border border-[var(--bg-tertiary)] px-[var(--spacing-6)] py-[var(--spacing-3)] text-lg leading-none text-[var(--text-primary)] transition-colors ${
                                    selected
                                        ? "bg-[var(--bg-tertiary)]"
                                        : "bg-transparent hover:bg-[var(--bg-tertiary)]/20"
                                }`}
                            >
                                {service.name}
                            </button>
                        );
                    })}
                </div>

                {/* ── The selected service ── */}
                <div
                    key={active.id}
                    role="tabpanel"
                    id={`service-panel-${active.id}`}
                    aria-labelledby={`service-tab-${active.id}`}
                    className="mt-[var(--spacing-12)] flex flex-col gap-[var(--spacing-12)] lg:mt-[var(--spacing-20)] lg:gap-[var(--spacing-16)]"
                >
                    <h3 className="mb-0 font-sans text-4xl font-normal uppercase text-[var(--text-primary)]">
                        {active.name}
                    </h3>

                    <div className="grid gap-[var(--spacing-12)] lg:grid-cols-2 lg:gap-x-[var(--spacing-16)]">
                        {/* How we help */}
                        <div className="flex flex-col items-start gap-[var(--spacing-6)]">
                            <h4 className="mb-0 font-sans text-xl font-bold uppercase text-[var(--text-primary)]">
                                How we help
                            </h4>

                            {/* Wrap width of the copy: change the rem value to taste */}
                            <div className="flex max-w-[30rem] flex-col gap-[var(--spacing-3)]">
                                {/* Mobile: the lines rise in as it scrolls into view */}
                                <LineReveal mobileOnly className="flex flex-col gap-[var(--spacing-3)]">
                                    {active.howWeHelp.map((paragraph) => (
                                        <p
                                            key={paragraph}
                                            className="mb-0 text-lg leading-snug text-[var(--text-secondary)]"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}

                                    {active.note && (
                                        <p className="mb-0 text-lg leading-snug text-[var(--text-secondary)]">
                                            <strong className="text-[var(--text-primary)]">
                                                Note:
                                            </strong>{" "}
                                            {active.note}
                                        </p>
                                    )}
                                </LineReveal>
                            </div>

                            <Button as="link" href="/contact" variant="tertiary" size="lg">
                                Work with us
                            </Button>
                        </div>

                        {/* What we do */}
                        <div className="flex flex-col gap-[var(--spacing-6)]">
                            <h4 className="mb-0 font-sans text-xl font-bold uppercase text-[var(--text-primary)]">
                                What we do
                            </h4>

                            <ul className="m-0 list-none p-0 lg:columns-2 lg:gap-x-[var(--spacing-8)]">
                                {active.whatWeDo.map((item) => (
                                    <li
                                        key={item}
                                        className="mb-[var(--spacing-5)] flex break-inside-avoid items-start gap-[var(--spacing-3)] text-base font-semibold uppercase tracking-wide text-[var(--text-secondary)]"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="mt-[var(--spacing-2)] size-[var(--spacing-2)] shrink-0 rounded-full bg-[var(--bg-tertiary)]"
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Work: only when the service has some */}
                    {work.length > 0 && (
                        <div className="mt-[var(--spacing-8)] flex flex-col gap-[var(--spacing-10)] lg:mt-[var(--spacing-10)] lg:gap-[var(--spacing-16)]">
                            <h4 className="mb-0 font-sans text-2xl font-normal text-[var(--text-primary)]">
                                {active.workHeading}
                            </h4>

                            <ul className="m-0 grid list-none gap-[var(--spacing-10)] p-0 lg:grid-cols-3 lg:gap-[var(--spacing-8)]">
                                {work.map((study) => (
                                    <li
                                        key={study.slug}
                                        className="group relative flex flex-col gap-[var(--spacing-6)]"
                                    >
                                        <div
                                            data-work-image
                                            className="relative aspect-[5/4] w-full overflow-hidden bg-[var(--bg-surface-hover)] transition-[clip-path] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:motion-safe:[clip-path:inset(100%_0_0_0)] max-lg:motion-safe:data-[active=true]:[clip-path:inset(0_0_0_0)]"
                                        >
                                            <Image
                                                src={study.card.image.src}
                                                alt={study.card.image.alt}
                                                fill
                                                sizes="(min-width: 64rem) 33vw, 100vw"
                                                className="object-cover object-center"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-[var(--spacing-4)]">
                                            {/* The title is the link; its after layer stretches
                                                over the whole card so the card is clickable */}
                                            <h5 className="mb-0 font-sans text-xl font-normal text-[var(--text-primary)]">
                                                <Link
                                                    href={`/experience/${study.slug}`}
                                                    className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                                                >
                                                    {study.card.title}
                                                </Link>
                                            </h5>
                                            <p className="mb-0 text-base text-[var(--text-secondary)]">
                                                {study.card.summary}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
