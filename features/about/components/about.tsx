import Image from "next/image";

const IMAGE =
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2400&q=80";

export function About() {
    return (
        <section
            aria-labelledby="about-heading"
            className="relative isolate flex min-h-[calc(100dvh-var(--header-height))] items-end overflow-hidden bg-[var(--bg-primary)]"
        >
            <Image
                src={IMAGE}
                alt="Two NIA Collective colleagues reviewing work together at a laptop"
                fill
                sizes="100vw"
                className="-z-20 object-cover object-center"
                priority
            />

            {/* Dims the photo, then darkens the bottom where the heading sits */}
            <div aria-hidden className="absolute inset-0 -z-10 bg-[var(--bg-primary)]/55" />
            <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-[var(--bg-primary)] to-transparent"
            />

            <div className="w-full px-5 pb-[var(--spacing-10)] pt-[var(--spacing-25)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)]">
                {/* Wrap width of the heading: change the px value to taste.
                    Size on phones: --text-2-5xl (32px). --text-6xl from md up. */}
                <h1
                    id="about-heading"
                    className="max-w-[960px] font-sans text-[length:var(--text-2-5xl)] font-normal leading-[var(--leading-snug)] text-[var(--text-inverse)] md:text-[length:var(--text-6xl)]"
                >
                    <span className="box-decoration-clone bg-[var(--text-inverse)] px-3 font-bold text-[var(--text-primary)]">
                        NIA Collective
                    </span>{" "}
                    is an African-founded, globally engaged platform for strategic influence
                    and institutional results.
                </h1>
            </div>
        </section>
    );
}
