"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { caseStudies, type CaseStudyImage } from "@/shared/data";

type Entry = {
    href: string;
    title: string;
    summary: string;
    image: CaseStudyImage;
};

type Category = {
    id: string;
    /* Filter label */
    label: string;
    /* Heading above the category's cards */
    heading: string;
    entries: readonly Entry[];
};

/* Engagements are the case studies, each linking to its own page. The other
   categories take the same shape: add their entries here when they exist. */
const CATEGORIES: readonly Category[] = [
    {
        id: "engagements",
        label: "Engagements",
        heading: "Engagements",
        entries: caseStudies.map((study) => ({
            href: `/experience/${study.slug}`,
            title: study.card.title,
            summary: study.card.summary,
            image: study.card.image,
        })),
    },
    { id: "insights", label: "Insights", heading: "Insights", entries: [] },
    { id: "talks-and-videos", label: "Talks & Videos", heading: "Talks & videos", entries: [] },
    {
        id: "founders-insights",
        label: "Founder's Insights",
        heading: "Founder's insights",
        entries: [],
    },
];

const ALL = "all";

export function ExperienceHome() {
    const [filter, setFilter] = useState<string>(ALL);

    /* "All" shows every category that has something; a single filter shows
       its category even when it is empty */
    const shown =
        filter === ALL
            ? CATEGORIES.filter((category) => category.entries.length > 0)
            : CATEGORIES.filter((category) => category.id === filter);

    const filters = [{ id: ALL, label: "All" }, ...CATEGORIES];

    return (
        <section aria-labelledby="experience-heading" className="bg-[var(--bg-page)]">
            <div className="px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                {/* ── Heading ── */}
                <header className="flex flex-col items-center gap-[var(--spacing-6)] text-center">
                    <h1
                        id="experience-heading"
                        className="mb-0 font-sans text-5xl font-bold text-[var(--text-primary)]"
                    >
                        Experience &amp; Insights
                    </h1>

                    {/* Wrap width of the sub-line: change the rem value to taste */}
                    <p className="mb-0 max-w-[34rem] text-lg leading-snug text-[var(--text-primary)]">
                        Selected work, perspectives and conversations from NIA Collective and our
                        founder.
                    </p>
                </header>

                {/* ── Filters ── */}
                <div
                    role="group"
                    aria-label="Filter by type"
                    className="mt-[var(--spacing-10)] -mx-5 flex flex-nowrap justify-start gap-[var(--spacing-4)] overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:mt-[var(--spacing-20)] lg:flex-wrap lg:justify-center lg:gap-[var(--spacing-6)] lg:overflow-visible lg:px-0"
                >
                    {filters.map((item) => {
                        const selected = item.id === filter;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setFilter(item.id)}
                                className={`shrink-0 cursor-pointer whitespace-nowrap border px-[var(--spacing-6)] py-[var(--spacing-3)] text-lg leading-none transition-colors ${
                                    selected
                                        ? "border-[var(--bg-primary)] bg-[var(--bg-primary)] text-[var(--text-inverse)]"
                                        : "border-[var(--border-default)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {/* ── The cards, grouped by type ── */}
                <div className="mt-[var(--spacing-12)] flex flex-col gap-[var(--spacing-16)] lg:mt-[var(--spacing-24)] lg:gap-[var(--spacing-24)]">
                    {shown.map((category) => (
                        <div key={category.id} className="flex flex-col gap-[var(--spacing-10)] lg:gap-[var(--spacing-16)]">
                            <h2 className="mb-0 font-sans text-3xl font-normal text-[var(--text-primary)]">
                                {category.heading}
                            </h2>

                            {category.entries.length > 0 ? (
                                <ul className="m-0 grid list-none gap-x-[var(--spacing-5)] gap-y-[var(--spacing-12)] p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[var(--spacing-14)]">
                                    {category.entries.map((entry) => (
                                        <li
                                            key={entry.href}
                                            className="group relative flex flex-col gap-[var(--spacing-6)]"
                                        >
                                            <div className="relative aspect-[5/4] w-full overflow-hidden bg-[var(--bg-surface-hover)]">
                                                <Image
                                                    src={entry.image.src}
                                                    alt={entry.image.alt}
                                                    fill
                                                    sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
                                                    className="object-cover object-center"
                                                />
                                            </div>

                                            <div className="flex flex-col gap-[var(--spacing-4)]">
                                                {/* The title is the link; its after layer
                                                    stretches over the whole card */}
                                                <h3 className="mb-0 font-sans text-xl font-normal text-[var(--text-primary)]">
                                                    <Link
                                                        href={entry.href}
                                                        className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                                                    >
                                                        {entry.title}
                                                    </Link>
                                                </h3>
                                                <p className="mb-0 text-base text-[var(--text-secondary)]">
                                                    {entry.summary}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mb-0 text-lg text-[var(--text-secondary)]">
                                    Nothing here yet.
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
