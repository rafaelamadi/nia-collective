"use client";

import Link from "next/link";
import { CaretDown, X } from "@phosphor-icons/react";
import { useState } from "react";

import { Button } from "@/shared/components/ui";
import { practices } from "./nav-data";

interface MobileMenuProps {
    onClose: () => void;
}

export function MobileMenu({ onClose }: MobileMenuProps) {
    const [whoOpen, setWhoOpen] = useState(false);

    return (
        <div className="fixed inset-0 z-[var(--z-modal)] flex flex-col bg-[var(--bg-page)] lg:hidden">
            <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-5">
                <Link href="/" onClick={onClose} className="flex items-center gap-3">
                    <span
                        aria-hidden
                        className="size-10 rounded-full bg-[var(--color-mustard-400)]"
                    />
                    <span className="text-lg font-semibold text-[var(--text-primary)]">
                        NIA Collective
                    </span>
                </Link>
                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={onClose}
                    className="text-[var(--text-primary)]"
                >
                    <X size={28} weight="bold" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pt-8">
                <Link
                    href="/"
                    onClick={onClose}
                    className="block border-b border-[var(--border-subtle)] py-6 text-2xl font-semibold text-[var(--text-primary)]"
                >
                    Home
                </Link>

                <button
                    type="button"
                    aria-expanded={whoOpen}
                    onClick={() => setWhoOpen((open) => !open)}
                    className="flex w-full items-center justify-between border-b border-[var(--border-subtle)] pb-6 text-2xl font-semibold text-[var(--text-primary)]"
                >
                    Who we are
                    <CaretDown
                        size={22}
                        weight="bold"
                        className={`transition-transform ${whoOpen ? "rotate-180" : ""}`}
                    />
                </button>

                {whoOpen && (
                    <ul className="flex flex-col py-2">
                        {practices.map((practice) => (
                            <li key={practice.id}>
                                <Link
                                    href={practice.href}
                                    onClick={onClose}
                                    className="block border-b border-[var(--border-subtle)] py-4 text-xl font-medium text-[var(--text-primary)]"
                                >
                                    {practice.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                <Link
                    href="/experience"
                    onClick={onClose}
                    className="block border-b border-[var(--border-subtle)] py-6 text-2xl font-semibold text-[var(--text-primary)]"
                >
                    Experience &amp; Insights
                </Link>

                <div className="pb-[var(--spacing-8)] pt-[var(--spacing-8)]">
                    <Button
                        as="link"
                        href="/contact"
                        variant="primary"
                        size="lg"
                        className="w-full"
                    >
                        Contact
                    </Button>
                </div>
            </div>
        </div>
    );
}
