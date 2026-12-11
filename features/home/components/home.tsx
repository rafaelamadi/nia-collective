"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { LineReveal } from "@/shared/components/sections";
import { Button } from "@/shared/components/ui";
import { getHeaderHeight } from "@/shared/utils/layout";

gsap.registerPlugin(ScrollTrigger);

const IMAGE =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80";

/* Portrait window the image starts as */
const WINDOW_WIDTH = 448;

/* On mobile the window starts this share of the screen width (the desktop
   width would be almost the whole screen there and barely grow) */
const MOBILE_WINDOW_SHARE = 0.55;

/* On mobile, the share of the frame's spare height that sits above the
   window (the rest is below). 0.5 = dead centre; lower = closer to the
   heading, so less empty space between them while it still grows upward a
   little as well as downward. */
const MOBILE_WINDOW_TOP_SHARE = 0.3;

/* Same breakpoint as the lg: classes: below it the page is stacked */
const MOBILE_QUERY = "(max-width: 63.999rem)";

/* Share of a screen width the strip travels while the background blends
   from the page colour to black */
const BLEND_SCREENS = 0.4;

/* Same media query as the lg:motion-safe: classes below: the strip only
   exists there. Elsewhere everything stacks with no pin. */
const STRIP_QUERY = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

/* Placeholder photos until the real ones are supplied. Each practice's
   image comes just before its text in the strip. */
const PRACTICES = [
    {
        name: "NIA Voice",
        nameBackground: "bg-[var(--bg-secondary)]",
        description:
            "Bringing Sharp Perspectives, Moderation And Facilitation Into High-Stakes Rooms",
        href: "/voice",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "A speaker addressing an attentive audience",
    },
    {
        name: "NIA Impact",
        nameBackground: "bg-[var(--bg-tertiary)]",
        description:
            "Partnering With Organisations To Shape Policy, Strengthen Institutions And Deliver On Critical Mandates.",
        href: "/impact",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "A facilitator leading a working session in a training room",
    },
] as const;

/* Text panel in the strip: half the screen, content centred vertically */
const TEXT_PANEL =
    "lg:motion-safe:flex lg:motion-safe:h-full lg:motion-safe:w-[50vw] lg:motion-safe:shrink-0 lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:px-[var(--spacing-16)]";

/* Image in the strip: the rest of a screen once the page margin is taken
   off (so image + text fill the last screen), 60% of the height, centred */
const IMAGE_PANEL =
    "relative aspect-[3/2] w-full overflow-hidden lg:max-w-[48rem] lg:motion-safe:aspect-auto lg:motion-safe:h-[60%] lg:motion-safe:w-[calc(50vw-var(--spacing-30))] lg:motion-safe:max-w-none lg:motion-safe:shrink-0 lg:motion-safe:self-center";

export function Home() {
    const stageRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stage = stageRef.current;
        const track = trackRef.current;
        const frame = frameRef.current;
        if (!stage || !track || !frame) return;

        const image = frame.querySelector("img");
        if (!image) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            frame.style.clipPath = "inset(0)";
            return;
        }

        const mobile = window.matchMedia(MOBILE_QUERY);
        const getInsets = () => {
            const rect = frame.getBoundingClientRect();
            const width = mobile.matches
                ? rect.width * MOBILE_WINDOW_SHARE
                : Math.min(WINDOW_WIDTH, Math.max(rect.width - 40, 0));
            const height = Math.min(width * 1.25, Math.max(rect.height - 40, 0));

            const x = Math.max((rect.width - width) / 2, 0);
            const spare = Math.max(rect.height - height, 0);

            /* Mobile: a third of the way down, so it grows outward on all
               four sides (mostly downward). Desktop: pinned to the top of the
               frame, so it sits right under the heading and opens downward. */
            return mobile.matches
                ? {
                      x,
                      top: spare * MOBILE_WINDOW_TOP_SHARE,
                      bottom: spare * (1 - MOBILE_WINDOW_TOP_SHARE),
                  }
                : { x, top: 0, bottom: spare };
        };

        const apply = (progress: number) => {
            const o = 1 - progress;
            const { x, top, bottom } = getInsets();

            frame.style.clipPath = `inset(${top * o}px ${x * o}px ${bottom * o}px ${x * o}px)`;
            gsap.set(image, { scale: 1 + 0.05 * o });
        };

        let trigger: ScrollTrigger | null = null;

        /* 1. The image opens up to the full frame */
        const ctx = gsap.context(() => {
            trigger = ScrollTrigger.create({
                trigger: frame,
                start: 0,
                endTrigger: frame,
                /* Fully open when the frame reaches the sticky header's bottom
                   edge, not the top of the window. */
                end: () => `top ${getHeaderHeight()}`,
                scrub: true,
                onUpdate: (self) => apply(self.progress),
            });

            apply(trigger.progress);
        });

        /* 2. Desktop: the open image becomes the first panel of a strip that
              pins and slides sideways until the NIA Impact text is in view,
              while the background blends to black */
        const mm = gsap.matchMedia();

        mm.add(STRIP_QUERY, () => {
            const root = getComputedStyle(document.documentElement);
            const light = root.getPropertyValue("--bg-page").trim();
            const dark = root.getPropertyValue("--bg-primary").trim();

            /* Measured, so adding or resizing a panel still lands on the end */
            const getDistance = () => Math.max(track.scrollWidth - stage.clientWidth, 0);
            const start = () => `top ${getHeaderHeight()}`;

            gsap.to(track, {
                x: () => -getDistance(),
                ease: "none",
                scrollTrigger: {
                    trigger: stage,
                    start,
                    /* One pixel of scroll moves the strip one pixel */
                    end: () => `+=${getDistance()}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            gsap.fromTo(
                stage,
                { backgroundColor: light },
                {
                    backgroundColor: dark,
                    ease: "none",
                    scrollTrigger: {
                        trigger: stage,
                        start,
                        end: () => `+=${window.innerWidth * BLEND_SCREENS}`,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                },
            );
        });

        const onResize = () => {
            ScrollTrigger.refresh();
            if (trigger) apply(trigger.progress);
        };

        /* Crossing the breakpoint: the window switches between centred
           (mobile) and top-pinned (desktop), so redraw it */
        const onBreakpoint = () => {
            if (trigger) apply(trigger.progress);
        };

        window.addEventListener("resize", onResize);
        window.addEventListener("load", onResize);
        mobile.addEventListener("change", onBreakpoint);

        return () => {
            window.removeEventListener("resize", onResize);
            window.removeEventListener("load", onResize);
            mobile.removeEventListener("change", onBreakpoint);
            mm.revert();
            ctx.revert();
            frame.style.clipPath = "";
            gsap.set(image, { clearProps: "transform" });
        };
    }, []);

    return (
        <>
            <section className="bg-[var(--bg-page)]">
                <div className="px-5 pt-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pt-[var(--spacing-25)]">
                    <h1 className="mx-auto max-w-5xl text-center text-[length:var(--text-2xl)] font-medium uppercase text-[var(--text-primary)] md:text-[length:var(--text-6xl)]">
                        We Help Ambitious Leaders And Institutions Solve Complex Problems Affecting Africans By Moving Ideas From Discussion To Concrete Decisions And Measurable Results.
                    </h1>
                </div>
            </section>

            {/* Desktop: one screen tall, pinned while the strip slides.
                Mobile and reduced motion: everything stacks. */}
            <section
                ref={stageRef}
                className="bg-[var(--bg-page)] lg:mt-[var(--spacing-20)] lg:motion-safe:h-[calc(100dvh-var(--header-height))] lg:motion-safe:overflow-hidden"
            >
                <div
                    ref={trackRef}
                    className="flex flex-col lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:will-change-transform"
                >
                    {/* The hero image: the only full-bleed panel */}
                    <div
                        ref={frameRef}
                        className="relative aspect-[4/5] w-full shrink-0 overflow-hidden lg:aspect-auto lg:h-[calc(100dvh-var(--header-height))] lg:motion-safe:h-full lg:motion-safe:w-screen"
                        style={{ clipPath: "inset(0% 34% 38% 34%)" }}
                    >
                        <Image
                            src={IMAGE}
                            alt="NIA Collective team in a working session"
                            fill
                            sizes="100vw"
                            className="object-cover object-center"
                            priority
                        />
                    </div>

                    {/* The rest sits on black. Stacked, this wrapper is the
                        black block; in the strip it steps aside (contents) so
                        its panels join the row and the blended background
                        shows through. */}
                    <div className="flex flex-col gap-[var(--spacing-14)] bg-[var(--bg-primary)] px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)] lg:motion-safe:contents">
                        <div className={TEXT_PANEL}>
                            {/* Wrap width of the intro: change the px value to taste */}
                            {/* Mobile: 24px, rising in line by line as it scrolls
                                into view. Desktop: it sits in the strip. */}
                            <LineReveal mobileOnly>
                                <p className="mb-0 text-[length:var(--text-xl)] leading-[var(--leading-snug)] text-[var(--text-inverse)] lg:max-w-[560px] lg:text-[length:var(--text-3xl)]">
                                    Our Work Spans Two Connected Practices, Each Closing The Distance
                                    Between Ambition And Achievement
                                </p>
                            </LineReveal>
                        </div>

                        {PRACTICES.map((practice) => (
                            <div key={practice.name} className="contents">
                                <div className={IMAGE_PANEL}>
                                    <Image
                                        src={practice.image}
                                        alt={practice.imageAlt}
                                        fill
                                        sizes="(min-width: 64rem) 50vw, 100vw"
                                        className="object-cover object-center"
                                    />
                                </div>

                                <div className={TEXT_PANEL}>
                                    {/* Wrap width of each block (name + description): change the px value to taste */}
                                    <div className="flex max-w-[400px] flex-col items-start">
                                        <p
                                            className={`mb-0 px-3 py-1.5 font-display text-xl font-bold uppercase text-[var(--text-primary)] ${practice.nameBackground}`}
                                        >
                                            {practice.name}
                                        </p>
                                        {/* Heading → description. grey-400: 5.7:1 on black */}
                                        <p className="mb-0 mt-[var(--spacing-8)] text-lg text-[var(--text-tertiary)]">
                                            {practice.description}
                                        </p>
                                        {/* Description → button */}
                                        <Button
                                            as="link"
                                            href={practice.href}
                                            variant="inverse"
                                            size="lg"
                                            className="mt-[var(--spacing-6)]"
                                        >
                                            Find Out More
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
