import type { CaseStudySection as Section } from "@/shared/data";

import { CaseStudyMedia } from "./case-study-media";

export function CaseStudySection({ section }: { section: Section }) {
    return (
        <section className="flex flex-col gap-[var(--spacing-5)]">
            <h2 className="mb-0 font-sans text-3xl font-normal uppercase text-[var(--text-primary)]">
                {section.heading}
            </h2>

            <div className="flex flex-col gap-[var(--spacing-5)]">
                {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mb-0 text-base text-[var(--text-primary)]">
                        {paragraph}
                    </p>
                ))}
            </div>

            {section.media && section.media.length > 0 && (
                <div className="mt-[var(--spacing-14)]">
                    <CaseStudyMedia images={section.media} />
                </div>
            )}
        </section>
    );
}
