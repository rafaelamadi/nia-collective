import Image from "next/image";

import { Button } from "@/shared/components/ui";

export function VoiceHome() {
    return (
        <section
            aria-labelledby="voice-heading"
            className="relative flex flex-col overflow-hidden bg-[var(--bg-page)] lg:min-h-[calc(100dvh-var(--header-height))] lg:justify-end"
        >
            <div className="relative z-10 flex flex-col items-start gap-[var(--spacing-6)] px-5 pt-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)] lg:pt-[var(--spacing-25)]">
                {/* Wrap width of the heading: change the px value to taste */}
                <h1
                    id="voice-heading"
                    className="mb-0 max-w-[640px] font-sans text-[length:var(--text-2-5xl)] font-normal text-[var(--text-primary)] md:text-[length:var(--text-6xl)]"
                >
                    <span className="box-decoration-clone bg-[var(--bg-secondary)] px-3 font-bold">
                        NIA Voice
                    </span>{" "}
                    by NIA Collective
                </h1>

                {/* Wrap width of the description: change the px value to taste */}
                <p className="mb-0 max-w-[520px] text-lg leading-snug text-[var(--text-primary)]">
                    Serah Makka speaks, moderates and facilitates at the moments that shape
                    decisions: summits, high-level panels and leadership retreats.
                </p>

                <Button as="link" href="/contact" variant="secondary" size="lg">
                    Book now
                </Button>
            </div>

            {/* Portrait (transparent PNG): fills the height on the right on
                desktop, never wider than half the section; stacked below the
                text on mobile */}
            <div className="relative mt-[var(--spacing-10)] aspect-[2130/2430] w-full max-w-[28rem] self-end lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:max-w-[50%] lg:self-auto">
                <Image
                    src="/serah-makka.png"
                    alt="Portrait of Serah Makka"
                    fill
                    sizes="(min-width: 64rem) 50vw, 28rem"
                    className="object-cover object-right-bottom"
                    priority
                />
            </div>
        </section>
    );
}
