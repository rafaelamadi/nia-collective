import Image from "next/image";

import { LineReveal } from "@/shared/components/sections";
import { Button } from "@/shared/components/ui";

/* Placeholder photos until the real ones are supplied */
const PRACTICES = [
    {
        eyebrow: "Ideas that move people",
        name: "NIA Voice",
        nameBackground: "bg-[var(--bg-secondary)]",
        paragraphs: [
            "Keynote speaking, high-level moderation and strategic facilitation, led by Serah Makka. NIA Voice works with event organisers, executives and conveners to shape conversations that engage decision makers and advance meaningful outcomes.",
            "From compelling keynote addresses to executive panels or strategic leadership retreats, we bring preparation, intellectual rigor and strategic clarity, ensuring that every conversation is structured to move people and critical decisions forward.",
        ],
        href: "/voice",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "A speaker addressing an attentive audience",
    },
    {
        eyebrow: "Strategy that delivers.",
        name: "NIA Impact",
        nameBackground: "bg-[var(--bg-tertiary)]",
        paragraphs: [
            "NIA Impact delivers strategy to partners with foundations, NGOs, coalitions, corporates and public institutions that shape policy, strengthen internal capacity and move strategic priorities from intention to implementation.",
            "Grounded in our founder’s advocacy leadership of two decades, our practice centers on ethical, evidence-based advocacy while delivering scoped advisory, institutional design and execution support.",
            "By combining thorough analysis with accountable delivery models, we equip organisations with clear decision frameworks, resilient governance and operational strength needed to drive lasting change.",
        ],
        href: "/impact",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "A facilitator leading a working session in a training room",
    },
] as const;

export function OurPractices() {
    return (
        /* Mobile: transparent so the home page's BackgroundShift colour shows
           (that wrapper also lifts it over What we believe) */
        <section
            aria-labelledby="our-practices-heading"
            className="bg-[var(--bg-page)] max-lg:motion-safe:bg-transparent"
        >
            <div className="px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                <h2
                    id="our-practices-heading"
                    className="text-4xl font-bold text-[var(--text-primary)]"
                >
                    Our Practices
                </h2>

                {/* Each practice carries its own vertical padding, so the
                    divider (desktop only) sits centred between the two */}
                <div className="lg:mt-[var(--spacing-8)] lg:divide-y lg:divide-[var(--border-subtle)]">
                    {PRACTICES.map((practice) => (
                        <article
                            key={practice.name}
                            className="grid gap-[var(--spacing-6)] py-[var(--spacing-10)] last:pb-0 lg:grid-cols-[1fr_2fr_2fr] lg:gap-x-[var(--spacing-24)] lg:gap-y-[var(--spacing-10)] lg:py-[var(--spacing-16)] lg:last:pb-0"
                        >
                            <p className="mb-0 text-base font-medium uppercase text-[var(--text-secondary)] lg:col-span-3">
                                {practice.eyebrow}
                            </p>

                            <h3
                                className={`mb-0 h-fit w-fit px-3 py-1.5 text-xl font-bold text-[var(--text-primary)] ${practice.nameBackground}`}
                            >
                                {practice.name}
                            </h3>

                            <div className="flex flex-col items-start gap-[var(--spacing-8)]">
                                {/* Wrap width of the copy: change the px value to taste.
                                    Mobile: rises in line by line as it scrolls into view */}
                                <LineReveal
                                    mobileOnly
                                    className="flex max-w-[400px] flex-col gap-[var(--spacing-5)]"
                                >
                                    {practice.paragraphs.map((paragraph) => (
                                        <p
                                            key={paragraph}
                                            className="mb-0 text-base text-[var(--text-primary)]"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </LineReveal>
                                <Button as="link" href={practice.href} variant="primary" size="lg">
                                    Find Out More
                                </Button>
                            </div>

                            {/* Mobile: the image leads each practice (order -1);
                                desktop keeps its column */}
                            <div className="relative aspect-[3/2] w-full overflow-hidden max-lg:-order-1">
                                <Image
                                    src={practice.image}
                                    alt={practice.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, 100vw"
                                    className="object-cover object-center"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
