"use client";

import Link from "next/link";
import { CaretDown, List } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import { Button } from "@/shared/components/ui";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!menuOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [menuOpen]);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <header
            className="sticky top-0 z-[var(--z-sticky)] bg-[var(--bg-page)]"
            onMouseLeave={() => setMenuOpen(false)}
        >
            <div className="relative border-b border-[var(--border-subtle)]">
                <div className="flex h-[var(--header-height)] items-center justify-between px-5 lg:px-[var(--spacing-30)]">
                    <Link href="/" className="flex items-center gap-3">
                        <span
                            aria-hidden
                            className="size-10 rounded-full bg-[var(--color-mustard-400)]"
                        />
                        <span className="text-lg font-semibold text-[var(--text-primary)] lg:text-xl">
                            NIA Collective
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
                        <Link
                            href="/"
                            className="text-lg font-medium leading-snug text-[var(--text-primary)]"
                        >
                            Home
                        </Link>

                        <div onMouseEnter={() => setMenuOpen(true)}>
                            <button
                                type="button"
                                aria-expanded={menuOpen}
                                aria-controls="who-we-are-menu"
                                onClick={() => setMenuOpen((open) => !open)}
                                className="relative flex items-center gap-1 text-lg font-medium leading-snug text-[var(--text-primary)]"
                            >
                                Who we are
                                <CaretDown
                                    size={16}
                                    weight="bold"
                                    className={`transition-transform ${menuOpen ? "rotate-180" : ""}`}
                                />
                                {menuOpen && (
                                    <span
                                        aria-hidden
                                        className="absolute -bottom-2 left-0 h-[2px] w-full bg-[var(--color-mustard-400)]"
                                    />
                                )}
                            </button>
                        </div>

                        <Link
                            href="/experience"
                            className="text-lg font-medium leading-snug text-[var(--text-primary)]"
                        >
                            Experience &amp; Insights
                        </Link>

                        <Button as="link" href="/contact" variant="primary" size="lg">
                            Contact
                        </Button>
                    </nav>

                    <button
                        type="button"
                        aria-label="Open menu"
                        onClick={() => setMobileOpen(true)}
                        className="text-[var(--text-primary)] lg:hidden"
                    >
                        <List size={28} weight="bold" />
                    </button>
                </div>

                {menuOpen && <MegaMenu id="who-we-are-menu" />}
            </div>

            {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
        </header>
    );
}
