import { CallToAction } from "@/shared/components/sections";
import { getNextCaseStudy } from "@/shared/data";

/* Closing section: links on to the next case study */
export function NextArticle({ currentSlug }: { currentSlug: string }) {
    const next = getNextCaseStudy(currentSlug);

    if (!next) return null;

    return (
        <CallToAction
            label="Next article"
            heading={next.card.title}
            buttonLabel="Read article"
            buttonHref={`/experience/${next.slug}`}
        />
    );
}
