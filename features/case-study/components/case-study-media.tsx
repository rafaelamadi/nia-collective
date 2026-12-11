import Image from "next/image";

import type { CaseStudyImage, ImageRatio } from "@/shared/data";

/* The minimum shape of each image; in a gallery an image may grow taller
   (never shorter) so that both columns end level. */
const RATIOS: Record<ImageRatio, string> = {
    wide: "aspect-[8/3]",
    landscape: "aspect-[7/6]",
    square: "aspect-square",
    portrait: "aspect-[2/3]",
};

function Tile({ image, gallery }: { image: CaseStudyImage; gallery: boolean }) {
    return (
        <div
            className={`relative w-full overflow-hidden bg-[var(--bg-surface-hover)] ${
                RATIOS[image.ratio ?? (gallery ? "landscape" : "wide")]
            } ${gallery ? "flex-1" : ""}`}
        >
            <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 64rem) 45vw, 100vw"
                className="object-cover object-center"
            />
        </div>
    );
}

/**
 * A lone image runs wide across the column. Two or more form a gallery of
 * two columns: the first half of the images stack on the left, the rest on
 * the right. The shorter column's images stretch, so both end level.
 */
export function CaseStudyMedia({ images }: { images: readonly CaseStudyImage[] }) {
    if (images.length === 1) return <Tile image={images[0]} gallery={false} />;

    const split = Math.ceil(images.length / 2);
    const columns = [images.slice(0, split), images.slice(split)];

    return (
        <div className="grid gap-[var(--spacing-4)] sm:grid-cols-2">
            {columns.map((column, index) => (
                <div key={index} className="flex flex-col gap-[var(--spacing-4)]">
                    {column.map((image) => (
                        <Tile key={image.src} image={image} gallery />
                    ))}
                </div>
            ))}
        </div>
    );
}
