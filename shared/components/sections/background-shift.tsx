"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Where a fade runs: from when the top of the section entering reaches this
   far down the screen... */
const FADE_START = "top 70%";
/* ...to when it reaches this far down */
const FADE_END = "top 30%";

/* Same query as the lg:motion-safe: classes the sections inside use to go
   transparent. Elsewhere each section keeps its own solid background. */
const SHIFT_QUERY = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

/* everywhere: every width, same as the motion-safe: classes */
const EVERYWHERE_QUERY = "(prefers-reduced-motion: no-preference)";

/* mobileOnly: same as the max-lg:motion-safe: classes instead */
const MOBILE_SHIFT_QUERY = "(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)";

export type BackgroundShiftProps = {
    /* One background token per section inside, in order, e.g.
       ["--bg-page", "--bg-primary", "--bg-page"]: the colour the background
       becomes as that section arrives. Repeat a colour for no change. */
    colors: readonly string[];
    /* The sections (direct children of the wrapper in the DOM, one colour
       each). On desktop (lg:motion-safe:) they must have no background of
       their own, or they hide the fade. */
    children: ReactNode;
    className?: string;
    /* Run the fade on mobile only (below lg) instead of desktop only. The
       sections then go transparent with max-lg:motion-safe: instead. */
    mobileOnly?: boolean;
    /* Run the fade at every width. The sections then go transparent with
       motion-safe: (no breakpoint). */
    everywhere?: boolean;
};

/**
 * Scroll-driven background colour change across several sections. The
 * wrapper owns the background and fades it to the next colour as each
 * section arrives, so there is never a hard edge between them. Desktop only
 * by default (mobile only with mobileOnly); elsewhere and with reduced motion
 * nothing fades: the sections show their own colours.
 */
export function BackgroundShift({
    colors,
    children,
    className = "",
    mobileOnly = false,
    everywhere = false,
}: BackgroundShiftProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const sections = Array.from(wrapper.children) as HTMLElement[];
        if (sections.length === 0 || colors.length !== sections.length) return;

        const mm = gsap.matchMedia();

        const query = everywhere
            ? EVERYWHERE_QUERY
            : mobileOnly
              ? MOBILE_SHIFT_QUERY
              : SHIFT_QUERY;

        mm.add(query, () => {
            /* Real colour values: interpolation cannot mix var() strings */
            const root = getComputedStyle(document.documentElement);
            const values = colors.map((token) => root.getPropertyValue(token).trim());

            /* The fades run one after another, so the latest one that has
               started decides the colour. One painter for all of them keeps
               the fades from overwriting each other when scrolling back. */
            const triggers: { trigger: ScrollTrigger; from: string; to: string }[] = [];
            const paint = () => {
                let color = values[0];
                triggers.forEach(({ trigger, from, to }) => {
                    if (trigger.progress > 0) {
                        color = gsap.utils.interpolate(from, to, trigger.progress);
                    }
                });
                gsap.set(wrapper, { backgroundColor: color });
            };

            /* A fade wherever the colour changes from one section to the next */
            sections.forEach((section, i) => {
                if (i === 0 || values[i] === values[i - 1]) return;
                const trigger = ScrollTrigger.create({
                    trigger: section,
                    start: FADE_START,
                    end: FADE_END,
                    onUpdate: paint,
                    onRefresh: paint,
                });
                triggers.push({ trigger, from: values[i - 1], to: values[i] });
            });

            paint();

            return () => gsap.set(wrapper, { clearProps: "backgroundColor" });
        });

        return () => mm.revert();
    }, [colors, mobileOnly, everywhere]);

    return (
        <div ref={wrapperRef} className={className}>
            {children}
        </div>
    );
}
