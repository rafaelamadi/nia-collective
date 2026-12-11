"use client";

import Link from "next/link";
import {
    InstagramLogo,
    LinkedinLogo,
    XLogo,
    YoutubeLogo,
} from "@phosphor-icons/react";
import { useState } from "react";

import { Button, Input } from "@/shared/components/ui";

const VOICE_LINKS = [
    { label: "Keynote speaking", href: "/voice" },
    { label: "High-level moderation", href: "/voice" },
    { label: "Strategic facilitation", href: "/voice" },
] as const;

const IMPACT_LINKS = [
    { label: "Advocacy", href: "/impact" },
    { label: "Strategy & Advisory", href: "/impact" },
    { label: "Institution Building", href: "/impact" },
    { label: "Execution & Transformation", href: "/impact" },
] as const;

const SOCIAL_LINKS = [
    { label: "LinkedIn", href: "#", Icon: LinkedinLogo },
    { label: "Instagram", href: "#", Icon: InstagramLogo },
    { label: "YouTube", href: "#", Icon: YoutubeLogo },
    { label: "X", href: "#", Icon: XLogo },
] as const;

export function Footer() {
    const [email, setEmail] = useState("");

    const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // TODO: Wire newsletter subscription to backend (e.g. Supabase / Resend)
    };

    return (
        <footer className="btn-on-dark bg-[var(--bg-primary)]">
            <div className="px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)]">
                {/* ── Top 4-column row ── */}
                <div className="flex flex-col gap-[var(--spacing-10)] lg:flex-row lg:justify-between">
                    {/* Column 1: Brand lockup */}
                    <div className="flex flex-col gap-[var(--spacing-5)]">
                        <Link href="/" className="flex items-center gap-[var(--spacing-3)]">
                            <span
                                aria-hidden="true"
                                className="size-[var(--spacing-8)] shrink-0 rounded-full bg-[var(--bg-secondary)]"
                            />
                            <span className="font-display text-lg font-semibold text-[var(--text-inverse)] lg:text-xl">
                                NIA Collective
                            </span>
                        </Link>

                        <p className="mb-0 font-sans text-lg font-semibold uppercase text-[var(--text-inverse)]">
                            Purpose in Action.
                        </p>

                        {/* Wrap width of brand description: change the px value to taste */}
                        <p className="mb-0 max-w-[300px] text-base text-[var(--text-tertiary)]">
                            A globally engaged platform shaping the conversations, coalitions and policies that define Africa's next chapter.
                        </p>
                    </div>

                    {/* Column 2: NIA Voice */}
                    <div className="flex flex-col gap-[var(--spacing-5)]">
                        <div className="flex items-center gap-[var(--spacing-2)]">
                            <span
                                aria-hidden="true"
                                className="size-[var(--spacing-2)] rounded-full bg-[var(--bg-secondary)]"
                            />
                            <p className="mb-0 text-xs font-semibold uppercase text-[var(--text-inverse)]">
                                NIA Voice
                            </p>
                        </div>

                        <ul className="flex flex-col gap-[var(--spacing-4)]">
                            {VOICE_LINKS.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-base text-[var(--text-inverse)] transition-opacity hover:opacity-80"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: NIA Impact */}
                    <div className="flex flex-col gap-[var(--spacing-5)]">
                        <div className="flex items-center gap-[var(--spacing-2)]">
                            <span
                                aria-hidden="true"
                                className="size-[var(--spacing-2)] rounded-full bg-[var(--bg-tertiary)]"
                            />
                            <p className="mb-0 text-xs font-semibold uppercase text-[var(--text-inverse)]">
                                NIA Impact
                            </p>
                        </div>

                        <ul className="flex flex-col gap-[var(--spacing-4)]">
                            {IMPACT_LINKS.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="text-base text-[var(--text-inverse)] transition-opacity hover:opacity-80"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact & socials */}
                    <div className="flex flex-col gap-[var(--spacing-5)]">
                        <p className="mb-0 text-xs font-semibold uppercase text-[var(--text-inverse)]">
                            Contact
                        </p>

                        <ul className="flex flex-col gap-[var(--spacing-4)]">
                            <li>
                                <a
                                    href="mailto:hello@niacollective.co"
                                    className="text-base text-[var(--text-inverse)] transition-opacity hover:opacity-80"
                                >
                                    info@niacollective.co
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+2340000000000"
                                    className="text-base text-[var(--text-inverse)] transition-opacity hover:opacity-80"
                                >
                                    +234 000 000 0000
                                </a>
                            </li>
                            <li>
                                <p className="mb-0 text-base text-[var(--text-tertiary)]">
                                    Abuja, Nigeria.
                                </p>
                            </li>
                        </ul>

                        <div className="mt-[var(--spacing-2)] flex items-center gap-[var(--spacing-5)]">
                            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="text-[var(--text-inverse)] transition-opacity hover:opacity-80"
                                >
                                    <Icon size={24} weight="regular" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Middle row: Newsletter ── */}
                <div className="mt-[var(--spacing-12)] flex flex-col gap-[var(--spacing-6)] border-y border-[var(--border-strong)] py-[var(--spacing-8)] lg:mt-[var(--spacing-16)] lg:flex-row lg:items-center lg:justify-between">
                    <p className="mb-0 text-base text-[var(--text-inverse)] max-w-[400px] lg:max-w-[600px]">
                        Periodic insights on policy advocacy, institutional actions, and the leadership conversations impacting Africa's present reality and future
                    </p>

                    <form
                        onSubmit={handleSubscribe}
                        className="flex w-full flex-col gap-[var(--spacing-3)] sm:flex-row sm:items-center lg:w-auto"
                    >
                        <Input
                            type="email"
                            name="email"
                            aria-label="Your email address"
                            placeholder="Your email address"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                            containerClassName="sm:w-[320px]"
                            className="py-[var(--spacing-3)]"
                        />
                        <Button type="submit" variant="secondary" size="lg">
                            Subscribe
                        </Button>
                    </form>
                </div>

                {/* ── Bottom row: Copyright & legal ── */}
                <div className="mt-[var(--spacing-8)] flex flex-col gap-[var(--spacing-4)] sm:flex-row sm:items-center sm:justify-between">
                    <p className="mb-0 text-sm text-[var(--text-tertiary)]">
                        &copy; 2027 NIA Collective. All rights reserved.
                    </p>

                    <Link
                        href="/privacy"
                        className="text-sm text-[var(--text-tertiary)] transition-opacity hover:opacity-80"
                    >
                        Privacy
                    </Link>
                </div>
            </div>
        </footer>
    );
}
