import {
    LineReveal,
    PinUnder,
    ScrollSwitch,
    type ScrollSwitchItem,
} from "@/shared/components/sections";

import { BeliefsAccordion } from "./beliefs-accordion";

const BELIEFS: readonly ScrollSwitchItem[] = [
    {
        title: "Clarity First",
        paragraphs: [
            "We begin by defining the exact decision on the table and the people who hold the authority to make it.",
        ],
    },
    {
        title: "Evidence Over Assertion",
        paragraphs: [
            "We build every argument on verifiable facts, and we only claim outcomes we can demonstrate.",
        ],
    },
    {
        title: "Delivery Is The Test",
        paragraphs: [
            "A keynote, policy brief or campaign earns its value through what it tangibly moves forward.",
        ],
    },
];

export function WhatWeBelieve() {
    return (
        /* Mobile: once all of it has been seen, the section holds still and
           Our Practices slides up over it (see PinUnder). It is at least a
           screen tall, so no page shows above it while it is held. */
        <PinUnder>
            <ScrollSwitch
                items={BELIEFS}
                pinScreens={2}
                fitHeadings
                className="bg-[var(--bg-primary)]"
                innerClassName="grid min-h-[calc(100dvh-var(--header-height))] gap-[var(--spacing-10)] px-5 py-[var(--spacing-10)] lg:grid-cols-2 lg:gap-[var(--spacing-32)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]"
                aside={
                    <div className="flex flex-col gap-[var(--spacing-6)]">
                        {/* grey-400: 5.7:1 on the black background */}
                        <p className="mb-0 text-xl font-bold uppercase text-[var(--text-tertiary)]">
                            What we believe
                        </p>
                        {/* Mobile: rises in line by line as it scrolls into view */}
                        <LineReveal mobileOnly>
                            <p className="mb-0 max-w-[32rem] text-base text-[var(--text-inverse)]">
                                We believe strategy is only as good as what changes because of it. Ideas are easy to agree on in a meeting room, but progress comes down to what gets built, reformed, and kept running. Nia Collective exists to help leaders and institutions follow through on what they have set out to achieve; ensuring that ambitious intents are turned into practical results for the good of Africa.
                            </p>
                        </LineReveal>

                        {/* Mobile: the beliefs as an accordion. Desktop: the
                            pinned swap below instead. */}
                        <BeliefsAccordion
                            items={BELIEFS}
                            className="mt-[var(--spacing-4)] lg:hidden"
                        />
                    </div>
                }
                /* Desktop only (hidden on mobile): every belief sits in the
                   same two grid cells (heading top, description bottom) and
                   they swap on scroll while the section pins. */
                stageClassName="hidden lg:grid lg:grid-cols-[minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-[var(--spacing-32)]"
                itemClassName="lg:contents"
                headingClassName="text-7xl font-bold text-[var(--text-inverse)] lg:col-start-1 lg:row-start-1"
                descriptionClassName="lg:col-start-1 lg:row-start-2 lg:self-end"
                paragraphClassName="mb-0 text-lg leading-snug text-[var(--text-inverse)]"
            />
        </PinUnder>
    );
}
