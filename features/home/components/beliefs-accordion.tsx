"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "@phosphor-icons/react";

import type { ScrollSwitchItem } from "@/shared/components/sections";

/* How long the description takes to open or close (matches duration-[400ms]
   below). Pins further down the page are re-measured after it. */
const OPEN_MS = 400;

type BeliefsAccordionProps = {
    items: readonly ScrollSwitchItem[];
    className?: string;
};

/**
 * Mobile version of the beliefs: a list of rows with dividers, all closed at
 * first. Tapping a row opens its description (one open at a time) and turns
 * the plus into a cross; tapping it again closes it. Everything stays
 * off-white, as there is no hover on phones.
 */
export function BeliefsAccordion({ items, className = "" }: BeliefsAccordionProps) {
    const [open, setOpen] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpen((current) => (current === index ? null : index));
        /* The section's height changes, so any pin measured from it must
           re-measure once the row has finished opening or closing */
        window.setTimeout(() => ScrollTrigger.refresh(), OPEN_MS + 50);
    };

    return (
        <div className={`divide-y divide-[var(--border-default)] ${className}`}>
            {items.map((item, index) => {
                const isOpen = open === index;
                const panelId = `belief-${index}`;

                return (
                    <div key={item.title} className="py-[var(--spacing-6)]">
                        <h3 className="mb-0">
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggle(index)}
                                className="flex w-full items-center justify-between gap-[var(--spacing-6)] text-left font-sans text-2xl font-bold text-[var(--text-inverse)]"
                            >
                                {item.title}
                                <Plus
                                    aria-hidden="true"
                                    weight="regular"
                                    className={`size-[var(--spacing-6)] shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                                        isOpen ? "rotate-45" : ""
                                    }`}
                                />
                            </button>
                        </h3>

                        {/* Folded to zero height, opens to the text's own height */}
                        <div
                            id={panelId}
                            className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="min-h-0 overflow-hidden">
                                {item.paragraphs.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="mb-0 mt-[var(--spacing-4)] text-lg leading-snug text-[var(--text-inverse)]"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
