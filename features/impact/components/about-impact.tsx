"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileMagnifyingGlass, UsersThree } from "@phosphor-icons/react";

import {
  LineReveal,
  PinnedIntro,
  PinUnder,
} from "@/shared/components/sections";
import { Button } from "@/shared/components/ui";
import { dimWords, mixRgb } from "@/shared/utils/dim-words";

gsap.registerPlugin(ScrollTrigger);

/* Placeholder photo until the real one is supplied */
const IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80";

const STANDARDS = [
  {
    icon: FileMagnifyingGlass,
    title: "Ethical and evidence-informed",
    description:
      "Before accepting a mandate, we assess the client, the issue, the jurisdiction, funding restrictions, conflicts of interest, political sensitivity and reputational risk.",
  },
  {
    icon: UsersThree,
    title: "Public interest, not party politics",
    description:
      "We undertake non-partisan, public interest projects. We don't run political campaigns, and we don't work for candidates or political parties.",
  },
] as const;

/* Words start as this much of the light colour over the dark background
   (the same grey as the Organisation section), then light up */
const DIM = 0.15;

/* Thin connector line, light on the dark background */
const LINE = "block bg-[var(--text-inverse)]";

export function AboutImpact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 64rem)",
        mobile: "(max-width: 63.999rem)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduceMotion } = context.conditions ?? {};
        /* Reduced motion: the final layout, nothing moves. */
        if (reduceMotion) return;

        /* Single lines (stems) draw downward as they scroll past */
        const drawStems = () => {
          gsap.utils
            .toArray<HTMLElement>("[data-stem]", section)
            .forEach((stem) => {
              gsap.fromTo(
                stem,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: stem,
                    start: "top 85%",
                    end: "bottom 55%",
                    scrub: true,
                  },
                },
              );
            });
        };

        /* Mobile: the stems draw and the photo wipes up as it crosses
                   the centre (the same wipe as the Voice engagement photos);
                   the long statement rises line by line (LineReveal) instead
                   of lighting up word by word */
        if (!desktop) {
          drawStems();

          const photo = section.querySelector<HTMLElement>("[data-photo]");
          if (!photo) return;

          /* The wipe itself is a CSS transition keyed off data-active
                       (see the photo's classes): GSAP cannot interpolate
                       between the clip-path values, so it only snapped at the
                       end of the range. One-way: it wipes up as it enters and
                       folds back only if you scroll above it again. */
          const trigger = ScrollTrigger.create({
            trigger: photo,
            start: "top 85%",
            onEnter: () => photo.setAttribute("data-active", "true"),
            onLeaveBack: () => photo.removeAttribute("data-active"),
          });

          return () => {
            trigger.kill();
            photo.removeAttribute("data-active");
          };
        }

        /* One shared dim grey for every word, whatever its final colour */
        const style = getComputedStyle(section);
        const dim = mixRgb(style.color, style.backgroundColor, DIM);

        drawStems();

        /* Statements light up word by word as they scroll past */
        gsap.utils
          .toArray<HTMLElement>("[data-light]", section)
          .forEach((statement) => {
            const words = dimWords(statement, dim);
            gsap.to(words.words, {
              color: words.color,
              ease: "none",
              stagger: 0.05,
              scrollTrigger: {
                trigger: statement,
                start: "top 85%",
                end: "bottom 55%",
                scrub: true,
              },
            });
          });

        /* Fonts change the layout above; re-measure once they land */
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      },
    );

    return () => mm.revert();
  }, []);

  return (
    /* Mobile: held in place once all of it has scrolled into view, while
           the next section slides up over it (see PinUnder) */
    <PinUnder>
      <section
        ref={sectionRef}
        aria-labelledby="about-impact-heading"
        className="btn-on-dark bg-[var(--bg-primary)] text-center text-[var(--text-inverse)]"
      >
        {/* Pinned opening: big heading shrinks onto the label, then the
                statement lights up */}
        {/* Wrap width of the statement: change the rem value to taste */}
        <PinnedIntro
          title="About NIA Impact"
          headingId="about-impact-heading"
          introClassName="max-w-[64rem] text-lead font-medium"
          revealIntro
          accentClassName="text-[var(--bg-tertiary)]"
        >
          Nia Impact is the institutional practice of Nia Collective. Founded
          and led by Serah Makka, the practice draws on her two decades of
          leadership at the intersection of policy, governance, and development,
          including extensive frontline experience leading high level advocacy
          and coalition reforms across Africa and global arenas.
        </PinnedIntro>

        <div className="flex flex-col items-center gap-[var(--spacing-12)] px-5 pb-[var(--spacing-10)] pt-[var(--spacing-10)] lg:gap-[var(--spacing-16)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)] lg:pt-0">
          {/* Wrap width of the photo: change the rem value to taste */}
          <div
            data-photo
            className="relative aspect-[4/5] w-full max-w-[29rem] overflow-hidden bg-[var(--bg-surface-hover)] transition-[clip-path] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:motion-safe:[clip-path:inset(100%_0_0_0)] max-lg:motion-safe:data-[active=true]:[clip-path:inset(0_0_0_0)]"
          >
            <Image
              src={IMAGE}
              alt="A facilitator leading a working session in front of a screen"
              fill
              sizes="(min-width: 64rem) 29rem, 100vw"
              className="object-cover object-center"
            />
          </div>

          <span
            data-stem
            aria-hidden="true"
            className={`${LINE} h-[var(--spacing-16)] w-px origin-top lg:h-[calc(var(--spacing-32)*2)]`}
          />

          {/* Wrap width of the statement: change the rem value to taste.
                    Mobile: the lines rise in as it scrolls into view. */}
          <LineReveal mobileOnly className="w-full max-w-[48rem] lg:contents">
            <p
              data-light
              className="mb-0 max-w-[48rem] text-lead font-medium text-[var(--text-inverse)]"
            >
              Advocacy is the core of our work and is open for immediate
              engagement. Alongside advocacy, we take on tailored,
              project-specific mandates across Strategy and Advisory,
              Institution Building, and Execution and Transformation, bringing
              in specialist partners whenever a project requires it.
            </p>
          </LineReveal>

          <span
            data-stem
            aria-hidden="true"
            className={`${LINE} h-[var(--spacing-16)] w-px origin-top lg:h-[calc(var(--spacing-32)*2)]`}
          />

          <div className="flex flex-col items-center gap-[var(--spacing-8)]">
            <h3 className="mb-0 font-sans text-3xl font-medium text-[var(--text-inverse)] lg:text-4xl">
              Our Practice Standards
            </h3>

            <Button as="link" href="/contact" variant="tertiary" size="lg">
              Work with us
            </Button>
          </div>

          {/* The standards: icon at the top, text pinned to the bottom.
                    Wrap width of the pair: change the rem value to taste */}
          <ul className="mt-[var(--spacing-4)] grid w-full max-w-[50rem] list-none gap-[var(--spacing-5)] p-0 text-left lg:mt-[var(--spacing-10)] lg:grid-cols-2">
            {STANDARDS.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex flex-col justify-between gap-[var(--spacing-16)] bg-[var(--bg-tertiary)] p-[var(--spacing-6)] text-[var(--text-primary)]"
              >
                <Icon
                  aria-hidden
                  className="size-[var(--spacing-10)]"
                  weight="regular"
                />

                <div className="flex flex-col gap-[var(--spacing-6)]">
                  <h4 className="mb-0 font-sans text-xl font-bold uppercase">
                    {title}
                  </h4>
                  <p className="mb-0 text-base">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PinUnder>
  );
}
