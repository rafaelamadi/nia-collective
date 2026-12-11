import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/* Masked-line text animation, shared by every section that rises text in
   line by line (ScrollSwitch, LineReveal). */

/* How far (yPercent) a line moves to be fully hidden by its mask */
export const LINE_HIDDEN = 140;

/* Share of a phase each line's movement takes; the rest is the stagger */
export const LINE_SPAN = 0.7;

/* Mask padding (em) so ascenders/descenders aren't clipped */
export const HEADING_PADDING = 0.15;
export const PARAGRAPH_PADDING = 0.1;

export const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

/* Lines arrive on ease-out and leave on ease-in */
export const lineEaseIn = gsap.parseEase("power4.out");
export const lineEaseOut = gsap.parseEase("power4.in");

/* Staggered progress for item i of n: each item runs over `span` of the
   phase, starting a little after the one before it (a wave). */
export const itemProgress = (progress: number, i: number, n: number, span: number) => {
    if (n <= 1) return progress;
    const start = (i / (n - 1)) * (1 - span);
    return clamp01((progress - start) / span);
};

type SplitLinesOptions = {
    /* Mask padding in em */
    padding: number;
    /* Called with the fresh lines after every (re)split */
    onLines: (lines: HTMLElement[]) => void;
};

/**
 * Splits an element into lines, each inside its own clipping mask, and keeps
 * it split as the text re-wraps (autoSplit). Returns a function that splits
 * again with the same settings, for when the font size changes.
 */
export const splitMaskedLines = (
    element: HTMLElement,
    { padding, onLines }: SplitLinesOptions,
) => {
    const vars: SplitText.Vars = {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
            const lines = self.lines as HTMLElement[];

            /* Cancel the padding with negative margins. Margins between
               stacked blocks collapse (they overlap instead of adding up),
               so each gap gets the full -2× on one side and only the outer
               edges get -1×. */
            const masks = self.masks as HTMLElement[];
            masks.forEach((mask, i) => {
                const last = i === masks.length - 1;
                mask.style.paddingBlock = `${padding}em`;
                mask.style.marginTop = i === 0 ? `${-padding}em` : "0";
                mask.style.marginBottom = `${(last ? -1 : -2) * padding}em`;
            });

            onLines(lines);
        },
    };

    const split = SplitText.create(element, vars);
    return () => split.split(vars);
};
