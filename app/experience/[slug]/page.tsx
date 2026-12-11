import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/features/case-study";
import { caseStudies, getCaseStudy } from "@/shared/data";

/* Pre-build a page for every known case study */
export function generateStaticParams() {
    return caseStudies.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const caseStudy = getCaseStudy(slug);

    if (!caseStudy) notFound();

    return <CaseStudyPage caseStudy={caseStudy} />;
}
