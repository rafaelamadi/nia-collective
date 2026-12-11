import Image from "next/image";

/* Placeholder cards (text repeated, stock photos) until the real articles and images are supplied */
const FEATURED = [
    {
        title: "Africa Business Day",
        description:
            "Article on The Need for Multilateral Lenders to Step Up to the Global ‘Polycrisis",
        image:
            "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "A team mapping out a strategy on a wall of sticky notes",
    },
    {
        title: "TV Feature on CGTN Africa ",
        description:
            "Views on the Creation of a Continental Credit Rating Agency",
        image:
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Colleagues taking notes around a meeting table",
    },
    {
        title: "TV Feature on CNBC Africa",
        description:
            "Africa's Need for Multiple Revenue Sources.",
        image:
            "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "A team gathered around a laptop, discussing a plan",
    },
] as const;

export function Featured() {
    return (
        /* Mobile: transparent so the home page's BackgroundShift colour shows */
        <section
            aria-labelledby="featured-heading"
            className="bg-[var(--bg-page)] max-lg:motion-safe:bg-transparent"
        >
            <div className="px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                <h2 id="featured-heading" className="text-4xl font-bold text-[var(--text-primary)]">
                    Featured
                </h2>

                <div className="mt-[var(--spacing-10)] grid gap-[var(--spacing-10)] lg:mt-[var(--spacing-20)] lg:grid-cols-3 lg:gap-[var(--spacing-5)]">
                    {FEATURED.map((item, index) => (
                        <article key={index} className="flex flex-col gap-[var(--spacing-6)]">
                            <div className="relative aspect-[5/4] w-full overflow-hidden bg-[var(--bg-surface-hover)]">
                                <Image
                                    src={item.image}
                                    alt={item.imageAlt}
                                    fill
                                    sizes="(min-width: 64rem) 33vw, 100vw"
                                    className="object-cover object-center"
                                />
                            </div>

                            <div className="flex flex-col gap-[var(--spacing-4)]">
                                <h3 className="mb-0 font-sans text-xl font-normal text-[var(--text-primary)]">
                                    {item.title}
                                </h3>
                                <p className="mb-0 text-base text-[var(--text-secondary)]">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
