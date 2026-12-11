import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/* Mixes two computed rgb() colours: t = 0 → b, t = 1 → a */
export const mixRgb = (a: string, b: string, t: number) => {
    const pa = (a.match(/[\d.]+/g) ?? []).map(Number);
    const pb = (b.match(/[\d.]+/g) ?? []).map(Number);
    const channel = (i: number) => Math.round(pb[i] + (pa[i] - pb[i]) * t);
    return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
};

/* Splits text into words, starts them all on the shared dim colour and
   returns them with the colour each one ends on, ready to animate `color`
   from dim to final (so mustard and white words dim to the same grey). */
export const dimWords = (element: HTMLElement, dim: string) => {
    const words = SplitText.create(element, { type: "words" }).words as HTMLElement[];
    const finals = words.map((word) => getComputedStyle(word).color);
    gsap.set(words, { color: dim });
    return { words, color: (i: number) => finals[i] };
};
