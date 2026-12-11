import Image from "next/image";

import type { CaseStudy } from "@/shared/data";

/* Full-bleed hero image */
export function CaseStudyHero({ image }: { image: CaseStudy["heroImage"] }) {
    return (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-hover)] lg:aspect-[21/9]">
            <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority
            />
        </div>
    );
}

export function CaseStudyIntro({ title, intro }: Pick<CaseStudy, "title" | "intro">) {
    return (
        <header className="flex flex-col gap-[var(--spacing-4)]">
            <h1 className="mb-0 font-sans text-5xl font-bold text-[var(--text-primary)]">
                {title}
            </h1>

            <p className="mb-0 text-lg text-[var(--text-secondary)]">{intro}</p>
        </header>
    );
}
