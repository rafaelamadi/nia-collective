/**
 * Current rendered height of the sticky site header (including its border).
 * Scroll animations use it so pins and end points sit below the header
 * instead of under it. Read it inside ScrollTrigger function values so it is
 * re-measured on every refresh/resize.
 */
export function getHeaderHeight(): number {
    if (typeof document === "undefined") return 0;
    return document.querySelector("header")?.getBoundingClientRect().height ?? 0;
}
