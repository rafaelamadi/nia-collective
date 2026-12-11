"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/shared/components/ui";

import type { Engagement } from "../types";

gsap.registerPlugin(ScrollTrigger);

/* All widths, and only when motion is welcome. On desktop the row's text also
   goes grey until active; that part stays lg:-gated, so on mobile only the
   photo wipes. */
const ANIMATED = "(prefers-reduced-motion: no-preference)";

type EngagementListProps = {
    engagements: readonly Engagement[];
    /* On the mustard background the grey rest state and the mustard button
       would disappear: rest text becomes half-strength black and the button
       turns black */
    onAccent?: boolean;
};

/* One row is "active" at a time: its text turns from grey to black and its
   photo wipes up from the bottom. A row is active while it crosses the middle
   of the screen; hovering (or tabbing onto) a row overrides that until the
   pointer leaves. All the motion is CSS transitions keyed off data-active. */
export function EngagementList({ engagements, onAccent = false }: EngagementListProps) {
    const rest = onAccent
        ? "lg:motion-safe:text-[color-mix(in_srgb,var(--text-primary)_50%,transparent)]"
        : "lg:motion-safe:text-[var(--text-secondary)]";
    const listRef = useRef<HTMLDivElement>(null);
    const [scrollIndex, setScrollIndex] = useState<number | null>(null);
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    const activeIndex = hoverIndex ?? scrollIndex;

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;

        const mm = gsap.matchMedia();
        mm.add(ANIMATED, () => {
            const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-engagement]"));
            rows.forEach((row, index) => {
                ScrollTrigger.create({
                    trigger: row,
                    start: "top center",
                    end: "bottom center",
                    onToggle: (self) =>
                        setScrollIndex((current) =>
                            self.isActive ? index : current === index ? null : current,
                        ),
                });
            });
            return () => setScrollIndex(null);
        });

        return () => mm.revert();
    }, [engagements]);

    return (
        <div
            ref={listRef}
            className="mt-[var(--spacing-6)] divide-y divide-[var(--border-subtle)] lg:mt-[var(--spacing-12)]"
        >
            {engagements.map((engagement, index) => (
                <article
                    key={engagement.title}
                    data-engagement
                    data-active={activeIndex === index}
                    onMouseEnter={() => setHoverIndex(index)}
                    onMouseLeave={() => setHoverIndex(null)}
                    onFocus={() => setHoverIndex(index)}
                    onBlur={() => setHoverIndex(null)}
                    className="group grid gap-[var(--spacing-6)] py-[var(--spacing-10)] lg:grid-cols-3 lg:items-start lg:gap-x-[var(--spacing-20)]"
                >
                    <h5 className={`mb-0 font-sans text-lg font-normal uppercase text-[var(--text-primary)] transition-colors duration-300 ${rest} lg:motion-safe:group-data-[active=true]:text-[var(--text-primary)]`}>
                        {engagement.title}
                    </h5>

                    {/* The photo slot keeps its space; only the photo is clipped.
                        Wipe: hidden below its bottom edge, then revealed upwards.
                        Same on phones, driven by the row crossing the centre. */}
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--bg-surface-hover)] transition-[clip-path] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:motion-safe:[clip-path:inset(100%_0_0_0)] max-lg:motion-safe:group-data-[active=true]:[clip-path:inset(0_0_0_0)] lg:motion-safe:[clip-path:inset(100%_0_0_0)] lg:motion-safe:group-data-[active=true]:[clip-path:inset(0_0_0_0)]">
                        <Image
                            src={engagement.image.src}
                            alt={engagement.image.alt}
                            fill
                            sizes="(min-width: 64rem) 30vw, 100vw"
                            className="object-cover object-center"
                        />
                    </div>

                    <div className="flex flex-col items-start gap-[var(--spacing-6)]">
                        {engagement.summary && (
                            <p className={`mb-0 text-lg leading-snug text-[var(--text-primary)] transition-colors duration-300 ${rest} lg:motion-safe:group-data-[active=true]:text-[var(--text-primary)]`}>
                                {engagement.summary}
                            </p>
                        )}
                        {engagement.href && (
                            <Button
                                as="link"
                                href={engagement.href}
                                variant={onAccent ? "primary" : "secondary"}
                                size="lg"
                            >
                                Read more
                            </Button>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );
}
