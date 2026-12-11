import { InstagramLogo, LinkedinLogo, XLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";

const DETAILS = [
    { label: "Email", value: "info@niacollective.co", href: "mailto:info@niacollective.co" },
    { label: "Phone", value: "+234 000 000 0000", href: "tel:+2340000000000" },
    { label: "Location", value: "Abuja, Nigeria" },
] as const;

const SOCIALS = [
    { label: "LinkedIn", href: "#", Icon: LinkedinLogo },
    { label: "Instagram", href: "#", Icon: InstagramLogo },
    { label: "YouTube", href: "#", Icon: YoutubeLogo },
    { label: "X", href: "#", Icon: XLogo },
] as const;

/* Other ways to reach us: stays in view beside the form on desktop */
export function ContactDetails() {
    return (
        <aside
            aria-labelledby="contact-details-heading"
            className="flex flex-col gap-[var(--spacing-6)] self-start border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-[var(--spacing-8)] lg:sticky lg:top-[calc(var(--header-height)+var(--spacing-6))]"
        >
            <h2
                id="contact-details-heading"
                className="mb-0 font-sans text-xl font-bold text-[var(--text-primary)]"
            >
                Other ways to reach us
            </h2>

            <dl className="m-0 flex flex-col gap-[var(--spacing-5)]">
                {DETAILS.map((item) => (
                    <div key={item.label} className="flex flex-col gap-[var(--spacing-1)]">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                            {item.label}
                        </dt>
                        <dd className="m-0 text-base text-[var(--text-primary)]">
                            {"href" in item ? (
                                <a href={item.href} className="hover:underline">
                                    {item.value}
                                </a>
                            ) : (
                                item.value
                            )}
                        </dd>
                    </div>
                ))}
            </dl>

            <ul className="m-0 flex list-none items-center gap-[var(--spacing-5)] p-0">
                {SOCIALS.map(({ label, href, Icon }) => (
                    <li key={label}>
                        <a
                            href={href}
                            aria-label={label}
                            className="text-[var(--text-primary)] transition-opacity hover:opacity-70"
                        >
                            <Icon aria-hidden className="size-[var(--spacing-6)]" />
                        </a>
                    </li>
                ))}
            </ul>
        </aside>
    );
}
