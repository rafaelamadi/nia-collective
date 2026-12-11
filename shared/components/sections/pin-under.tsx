"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Mobile only, and only when motion is welcome. Elsewhere the section just
   scrolls away as normal. */
const QUERY = "(max-width: 63.999rem) and (prefers-reduced-motion: no-preference)";

export type PinUnderProps = {
    children: ReactNode;
    className?: string;
};

/**
 * Holds a section in place once its bottom reaches the bottom of the screen
 * (so all of it has been seen), while the next section slides up over it
 * like a card, then lets go once it is fully covered. No extra scroll is
 * added: the page keeps moving and the next section does the covering.
 *
 * The section(s) after this one must sit above it while it is pinned (give
 * them position: relative and a z-index on mobile) and have a solid
 * background, or the pinned section shows through.
 */
export function PinUnder({ children, className = "" }: PinUnderProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const mm = gsap.matchMedia();

        mm.add(QUERY, () => {
            ScrollTrigger.create({
                trigger: element,
                start: "bottom bottom",
                /* Until the next section has covered all of it that shows */
                end: () => `+=${Math.min(element.offsetHeight, window.innerHeight)}`,
                pin: true,
                pinSpacing: false,
                invalidateOnRefresh: true,
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
