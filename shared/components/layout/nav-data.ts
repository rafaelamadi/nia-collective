export type PracticeId = "collective" | "voice" | "impact";

export interface Practice {
    id: PracticeId;
    label: string;
    description: string;
    href: string;
    image: string;
    caption: string;
    tint: string;
    bar: string;
}

export const practices: Practice[] = [
    {
        id: "collective",
        label: "About",
        description:
            "NIA Collective helps ambitious leaders and institutions turn ideas into measurable results, through two connected practices.",
        href: "/about",
        image:
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        caption: "Placeholder image · Team working session",
        tint: "bg-[var(--bg-primary-subtle)]",
        bar: "border-[var(--bg-primary)]",
    },
    {
        id: "voice",
        label: "NIA Voice",
        description:
            "Ideas that move people. Keynote speaking, high-level moderation and strategic facilitation with founder Serah Makka.",
        href: "/voice",
        image:
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        caption: "Placeholder image · Conference speaking",
        tint: "bg-[var(--bg-secondary-subtle)]",
        bar: "border-[var(--bg-secondary)]",
    },
    {
        id: "impact",
        label: "NIA Impact",
        description:
            "Strategy that delivers. Advocacy-led support to shape policy, strengthen institutions and turn priorities into action.",
        href: "/impact",
        image:
            "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
        caption: "Placeholder image · Strategy workshop",
        tint: "bg-[var(--bg-tertiary-subtle)]",
        bar: "border-[var(--bg-tertiary)]",
    },
];
