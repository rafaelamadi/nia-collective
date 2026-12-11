import Image from "next/image";

import { Button } from "@/shared/components/ui";

/* Placeholder photo until the real one is supplied */
const IMAGE =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=80";

export function ImpactHome() {
    return (
        <section
            aria-labelledby="impact-heading"
            className="btn-on-dark relative isolate flex min-h-[calc(100dvh-var(--header-height))] items-end overflow-hidden bg-[var(--bg-primary)]"
        >
            <Image
                src={IMAGE}
                alt="Two colleagues working through a plan together at a screen"
                fill
                sizes="100vw"
                className="-z-20 object-cover object-center"
                priority
            />

            {/* Dims the photo, then darkens the bottom where the text sits */}
            <div aria-hidden className="absolute inset-0 -z-10 bg-[var(--bg-primary)]/55" />
            <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-[var(--bg-primary)] to-transparent"
            />

            <div className="flex w-full flex-col gap-[var(--spacing-8)] px-5 pb-[var(--spacing-10)] pt-[var(--spacing-25)] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)]">
                {/* Wrap width of the heading: change the px value to taste */}
                <h1
                    id="impact-heading"
                    className="mb-0 max-w-[720px] font-sans text-[length:var(--text-2-5xl)] font-normal text-[var(--text-inverse)] md:text-[length:var(--text-6xl)]"
                >
                    <span className="box-decoration-clone bg-[var(--bg-tertiary)] px-3 font-bold text-[var(--text-primary)]">
                        NIA Impact
                    </span>{" "}
                    By NIA Collective
                </h1>

                <div className="flex flex-col items-start gap-[var(--spacing-6)]">
                    {/* Wrap width of the description: change the px value to taste */}
                    <p className="mb-0 max-w-[520px] text-lg leading-snug text-[var(--text-inverse)]">
                        Nia Impact partners with foundations, NGOs, coalitions, corporates and public institutions to shape policy, strengthen institutions and translate strategic priorities into action.
                    </p>

                    <Button as="link" href="/contact" variant="tertiary" size="lg">
                        Contact us
                    </Button>
                </div>
            </div>
        </section>
    );
}
