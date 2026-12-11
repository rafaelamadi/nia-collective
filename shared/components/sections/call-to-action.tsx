import { useId } from "react";

import { Button } from "@/shared/components/ui";

type Background = "primary" | "secondary" | "tertiary" | "page";
type ButtonVariant = "primary" | "secondary" | "tertiary" | "inverse";
type HeadingSize = "large" | "medium";

export type CallToActionProps = {
    /* Small label above the heading */
    label?: string;
    heading: string;
    buttonLabel: string;
    buttonHref: string;
    /* Surface the section sits on; text colours follow it */
    background?: Background;
    /* Defaults to the right button for the background */
    buttonVariant?: ButtonVariant;
    /* Label colour: follows the background, or the mustard accent */
    labelColor?: "default" | "accent" | "tertiary" | "muted";
    /* large: short headline · medium: a longer statement */
    headingSize?: HeadingSize;
    /* Inside a BackgroundShift: on desktop the surface goes transparent so
       the shifting background shows through (it keeps its own colour on
       mobile and with reduced motion) */
    inBackgroundShift?: boolean;
    /* With inBackgroundShift: the shift also runs on mobile, so the surface
       goes transparent there too (otherwise mobile keeps its own colour) */
    shiftOnMobile?: boolean;
};

/* Per surface: the background, the text colour that reads on it, and the
   button that stands out against it */
const BACKGROUNDS: Record<Background, { surface: string; text: string; button: ButtonVariant }> = {
    primary: {
        surface: "bg-[var(--bg-primary)]",
        text: "text-[var(--text-inverse)]",
        button: "inverse",
    },
    secondary: {
        surface: "bg-[var(--bg-secondary)]",
        text: "text-[var(--text-primary)]",
        button: "primary",
    },
    tertiary: {
        surface: "bg-[var(--bg-tertiary)]",
        text: "text-[var(--text-primary)]",
        button: "primary",
    },
    page: {
        surface: "bg-[var(--bg-page)]",
        text: "text-[var(--text-primary)]",
        button: "primary",
    },
};

/* Wrap width of the heading: change the px value to taste */
const HEADING_SIZES: Record<HeadingSize, string> = {
    large: "max-w-[880px] text-6xl",
    medium: "max-w-[960px] text-2xl",
};

/**
 * Full-screen closing call to action, repeated across pages. Layout, spacing
 * and type are fixed; each page chooses its text, surface and button.
 */
export function CallToAction({
    label = "Work with us",
    heading,
    buttonLabel,
    buttonHref,
    background = "primary",
    buttonVariant,
    labelColor = "default",
    headingSize = "large",
    inBackgroundShift = false,
    shiftOnMobile = false,
}: CallToActionProps) {
    const headingId = useId();
    const look = BACKGROUNDS[background];

    return (
        <section
            aria-labelledby={headingId}
            className={`${look.surface} ${background === "primary" ? "btn-on-dark" : ""} ${inBackgroundShift ? (shiftOnMobile ? "motion-safe:bg-transparent" : "lg:motion-safe:bg-transparent") : ""}`}
        >
            <div className="flex min-h-[calc(100dvh-var(--header-height))] flex-col items-center justify-center gap-[var(--spacing-8)] px-5 py-[var(--spacing-10)] text-center lg:gap-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                <p
                    className={`mb-0 font-display text-base font-bold uppercase ${
                        labelColor === "accent"
                            ? "text-[var(--bg-secondary)]"
                            : labelColor === "tertiary"
                              ? "text-[var(--bg-tertiary)]"
                              : labelColor === "muted"
                                ? "text-[var(--text-tertiary)]"
                                : look.text
                    }`}
                >
                    {label}
                </p>

                <h2
                    id={headingId}
                    className={`font-sans font-bold ${HEADING_SIZES[headingSize]} ${look.text}`}
                >
                    {heading}
                </h2>

                <Button
                    as="link"
                    href={buttonHref}
                    variant={buttonVariant ?? look.button}
                    size="lg"
                >
                    {buttonLabel}
                </Button>
            </div>
        </section>
    );
}
