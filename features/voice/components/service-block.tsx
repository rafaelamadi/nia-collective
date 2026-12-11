import { Button } from "@/shared/components/ui";
import { LineReveal } from "@/shared/components/sections";

import type { Service, ServiceBackground } from "../types";
import { EngagementList } from "./engagement-list";

/* What changes with the background so nothing vanishes: on mustard the tile
   turns off-white, the title and button turn black. The surface is solid on
   mobile and with reduced motion; on desktop it is transparent because the
   page's BackgroundShift fades the colour behind it. */
const LOOKS: Record<
    ServiceBackground,
    { surface: string; title: string; tile: string; button: "secondary" | "primary" }
> = {
    page: {
        surface: "bg-[var(--bg-page)]",
        title: "text-[var(--text-secondary)]",
        tile: "bg-[var(--bg-secondary)]",
        button: "secondary",
    },
    secondary: {
        surface: "bg-[var(--bg-secondary)]",
        title: "text-[var(--text-primary)]",
        tile: "bg-[var(--text-inverse)]",
        button: "primary",
    },
};

type ServiceBlockProps = {
    service: Service;
};

/* One service: its title and copy, then its list of engagements. It is its
   own <section>, so services stack under each other as siblings. That also
   lets a background shift wrap them later (one colour per section). */
export function ServiceBlock({ service }: ServiceBlockProps) {
    const Icon = service.icon;
    const headingId = `${service.id}-heading`;
    const look = LOOKS[service.background ?? "page"];

    return (
        <section
            aria-labelledby={headingId}
            data-service={service.id}
            className={`${look.surface} px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)] motion-safe:bg-transparent`}
        >
            {/* ── The service ── */}
            {/* Left: icon tile and title. Right: copy and button,
                flush right. Stacked on mobile. */}
            <article className="flex flex-col gap-[var(--spacing-8)] lg:flex-row lg:items-start lg:justify-between lg:gap-x-[var(--spacing-12)]">
                <div className="flex items-center gap-[var(--spacing-6)]">
                    {/* The icon is deliberately not centred in the tile: it
                        sits left and pokes out past the tile's left edge */}
                    <span
                        aria-hidden="true"
                        className="relative block size-[var(--spacing-10)] shrink-0"
                    >
                        {/* The yellow box: nudged up relative to the icon.
                            Change the translate value to taste */}
                        <span className={`absolute inset-0 -translate-y-[var(--spacing-2)] ${look.tile}`} />
                        <Icon
                            weight="regular"
                            className="absolute -left-[var(--spacing-3)] top-1/2 size-[var(--spacing-12)] -translate-y-1/2 text-[var(--text-primary)]"
                        />
                    </span>
                    <h3
                        id={headingId}
                        className={`mb-0 font-sans text-[length:var(--text-xl)] font-normal uppercase ${look.title} md:text-[length:var(--text-3xl)]`}
                    >
                        {service.title}
                    </h3>
                </div>

                {/* Wrap width of the copy: change the px value to taste */}
                <div className="flex max-w-[680px] flex-col items-start gap-[var(--spacing-4)]">
                    {/* Mobile: the lines rise in as it scrolls into view */}
                    <LineReveal mobileOnly className="flex flex-col gap-[var(--spacing-4)]">
                        {service.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="mb-0 text-base text-[var(--text-primary)]">
                                {paragraph}
                            </p>
                        ))}
                    </LineReveal>

                    <Button
                        as="link"
                        href="/contact"
                        variant={look.button}
                        size="lg"
                        className="mt-[var(--spacing-4)]"
                    >
                        Work with us
                    </Button>
                </div>
            </article>

            {/* ── Its engagements (hidden until the service has some) ── */}
            {service.engagements.length > 0 && (
                <>
                    <h4 className="mb-0 mt-[var(--spacing-12)] font-sans text-2xl font-normal text-[var(--text-primary)] lg:mt-[var(--spacing-25)]">
                        {service.engagementsHeading}
                    </h4>

                    <EngagementList
                        engagements={service.engagements}
                        onAccent={service.background === "secondary"}
                    />
                </>
            )}
        </section>
    );
}
