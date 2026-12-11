"use client";

import { useEffect, useRef } from "react";

/**
 * Fired on the element whenever its fitted font-size changes, so anything
 * that depends on its line breaks (e.g. a SplitText) can re-measure.
 */
export const FIT_TEXT_EVENT = "fit-text:change";

/**
 * Keeps a group of headings at one shared font-size that never overflows.
 *
 * The CSS size of the element (e.g. .text-7xl, capped at 120px) is the
 * maximum. If the widest word across *all* `texts` would not fit the
 * element's width at that size, the font-size is reduced just enough for it
 * to fit. Every heading in the group uses the same `texts`, so they all get
 * the same size even when only one is visible.
 */
export function useFitText<T extends HTMLElement>(texts: readonly string[]) {
    const ref = useRef<T>(null);
    const key = texts.join("|");

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const words = key.split(/[\s|]+/).filter(Boolean);

        const widestWordAtCurrentSize = () => {
            // The probe inherits the element's font family, weight and size.
            const probe = document.createElement("span");
            probe.setAttribute("aria-hidden", "true");
            probe.style.cssText =
                "position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none;";
            el.appendChild(probe);

            let widest = 0;
            for (const word of words) {
                probe.textContent = word;
                widest = Math.max(widest, probe.getBoundingClientRect().width);
            }

            probe.remove();
            return widest;
        };

        const fitSize = () => {
            el.style.fontSize = "";
            const max = parseFloat(getComputedStyle(el).fontSize);

            // Two passes: optical sizing makes word width slightly
            // non-linear below 96px, so the second pass corrects it.
            for (let pass = 0; pass < 2; pass++) {
                const widest = widestWordAtCurrentSize();
                if (!widest) return;

                const size = parseFloat(getComputedStyle(el).fontSize);
                const fitted = Math.floor(((size * el.clientWidth) / widest) * 10) / 10;
                if (fitted >= max) {
                    el.style.fontSize = "";
                    return;
                }
                el.style.fontSize = `${fitted}px`;
            }
        };

        const fit = () => {
            const before = el.style.fontSize;
            fitSize();
            if (el.style.fontSize !== before) el.dispatchEvent(new Event(FIT_TEXT_EVENT));
        };

        let lastWidth = 0;
        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (width === lastWidth) return;
            lastWidth = width;
            fit();
        });
        observer.observe(el);

        let active = true;
        document.fonts?.ready.then(() => {
            if (active) fit();
        });

        return () => {
            active = false;
            observer.disconnect();
            el.style.fontSize = "";
        };
    }, [key]);

    return ref;
}
