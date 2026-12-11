import { ScrollSwitch, type ScrollSwitchItem } from "@/shared/components/sections";

const VALUES: readonly ScrollSwitchItem[] = [
    {
        title: "Our purpose",
        paragraphs: [
            "Across Africa and the global arenas that shape its future, leaders and institutions rarely suffer from a shortage of bold ideas. Where momentum stalls is in the translation of these ideas and agreements into policy shifts, funded priorities, and accountable delivery. NIA Collective was founded to operate directly in that translation gap.",
            "We exist for moments when a conversation needs to move a room toward action or when an organisation needs evidence-based advocacy and operational design to see a mandate through. Through the conversations we lead and the institutional work we support, we bridge the distance between what institutions intend to do and what actually gets done in and for Africa, measuring success not only by what is achieved, but also by what can be sustained.",
        ],
    },
    {
        title: "Our perspective",
        paragraphs: [
            "As an African-founded platform whose founder has worked across the continent and in global decision-making spaces, our perspective is shaped by two decades of direct experience inside policy rooms, coalitions and institutions.",
            "We understand Africa's development priorities and the institutions, relationships and decisions that influence them, while also recognising that addressing the challenges facing African societies requires informed perspectives, credible partnerships and an appreciation of both local realities and global systems. This shapes our work with organisations and leaders across different sectors, geographies and institutional settings.",
        ],
    },
];

export function OurValues() {
    return (
        <ScrollSwitch
            items={VALUES}
            pinScreens={1.5}
            /* Mobile: the paragraphs rise in line by line */
            revealOnMobile
            aria-label="Our purpose and perspective"
            className="bg-[var(--bg-page)]"
            /* Desktop: one full-screen grid, heading top left, paragraphs
               bottom right; both items share those cells and swap on scroll.
               Mobile: purpose then perspective, stacked. */
            innerClassName="flex flex-col gap-[var(--spacing-12)] px-5 py-[var(--spacing-10)] lg:grid lg:min-h-[calc(100dvh-var(--header-height))] lg:grid-cols-2 lg:gap-x-[var(--spacing-5)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]"
            stageClassName="contents"
            itemClassName="flex flex-col gap-[var(--spacing-6)] lg:contents"
            headingClassName="font-sans text-4xl font-bold text-[var(--text-primary)] lg:col-start-1 lg:row-start-1 lg:self-start"
            descriptionClassName="flex flex-col gap-[var(--spacing-6)] lg:col-start-2 lg:row-start-1 lg:self-end"
            paragraphClassName="mb-0 text-lg text-[var(--text-secondary)]"
        />
    );
}
