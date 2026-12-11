import { MicrophoneStage } from "@phosphor-icons/react/dist/ssr";

import { LineReveal, PinUnder } from "@/shared/components/sections";

import { HowWeWork } from "./how-we-work";

const PARAGRAPHS = [
    "Operating at the intersection of leadership, policy, governance, and development, Serah brings informed perspectives, thoughtful preparation and profound understanding of complex policy and institutional terrain, tailoring her preparation to the exact role your gathering requires. When delivering a keynote or contributing to conversations on a panel, Serah works with organisers to understand the event's core thesis, the audience's reality and the shift in thinking required. She always brings verified data, an original perspective and practical clarity to every conversation.",
    "When moderating or facilitating, Serah engages hosts and panelists in advance to map perspectives and structure the dialogue. On stage, she translates technical subjects into lively, accessible conversations that carry the audience along while moving senior voices past rehearsed talking points toward honest exchange and clear decisions.",
] as const;

export function AboutVoice() {
    return (
        /* Mobile: held in place once all of it has scrolled into view, while
           the next section slides up over it (see PinUnder) */
        <PinUnder>
            <section
                aria-labelledby="about-voice-heading"
                className="bg-[var(--bg-primary)] px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]"
            >
                {/* Wrap width of the statement: change the px value to taste */}
                <h2
                    id="about-voice-heading"
                    className="mb-0 max-w-[1200px] font-sans text-[length:var(--text-xl)] font-normal text-[var(--text-tertiary)] md:text-[length:var(--text-3xl)]"
                >
                    Led by Serah Makka,{" "}
                    <span className="text-[var(--bg-secondary)]">NIA Voice</span> is the speaking,
                    moderation and facilitation arm of NIA Collective designed for high stakes conversations in summits, policy
                    convenings, executive forums and leadership retreats where decisions matter.
                </h2>

                {/* Icon on the left, copy flush right, both sitting on the same
                    bottom line. Stacked on mobile. */}
                <div className="mt-[var(--spacing-10)] flex flex-col gap-[var(--spacing-10)] lg:mt-[var(--spacing-20)] lg:flex-row lg:items-end lg:justify-between">
                    <MicrophoneStage
                        aria-hidden="true"
                        weight="regular"
                        className="hidden size-[10rem] shrink-0 text-[var(--bg-secondary)] lg:block lg:size-[18rem]"
                    />

                    {/* Wrap width of the copy: change the px value to taste */}
                    <LineReveal everywhere className="flex w-full max-w-[680px] flex-col gap-[var(--spacing-4)]">
                        {PARAGRAPHS.map((paragraph) => (
                            <p key={paragraph} className="mb-0 text-lg text-[var(--text-inverse)]">
                                {paragraph}
                            </p>
                        ))}
                    </LineReveal>
                </div>

                <HowWeWork />
            </section>
        </PinUnder>
    );
}
