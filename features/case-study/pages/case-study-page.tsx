import { Footer, Header } from "@/shared/components/layout";
import type { CaseStudy } from "@/shared/data";

import { CaseStudyHero, CaseStudyIntro, CaseStudySection, NextArticle } from "../components";

export function CaseStudyPage({ caseStudy }: { caseStudy: CaseStudy }) {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <CaseStudyHero image={caseStudy.heroImage} />

                {/* Content sits in the right on desktop: change 1fr_1.4fr to tune the column width (about 700px at 1440px) */}
                <article className="grid px-5 pb-[var(--spacing-10)] pt-[var(--spacing-10)] lg:grid-cols-[1fr_1.4fr] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)] lg:pt-[var(--spacing-16)]">
                    <div className="flex flex-col gap-[var(--spacing-12)] lg:col-start-2 lg:gap-[var(--spacing-14)]">
                        <CaseStudyIntro title={caseStudy.title} intro={caseStudy.intro} />

                        {caseStudy.sections.map((section) => (
                            <CaseStudySection key={section.heading} section={section} />
                        ))}
                    </div>
                </article>

                <NextArticle currentSlug={caseStudy.slug} />
            </main>
            <Footer />
        </div>
    );
}
