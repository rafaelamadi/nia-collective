"use client";

import { useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger);

/* The description takes 400ms to open (duration-[400ms] below); the pinned
   section is re-measured after it lands. */
const OPEN_MS = 400;

const STEPS = [
    {
        title: "Preparation",
        description:
            "We align on your objectives and the specific decisions required, then design the agenda, discussion structure and briefing materials.",
    },
    {
        title: "Facilitation",
        description:
            "Serah guides the conversation, brings differing viewpoints into the open, and keeps participants moving steadily toward resolution.",
    },
    {
        title: "Agreed outputs",
        description:
            "You receive the documented outcomes agreed upfront, including a written summary of decisions, action items, and clear owners.",
    },
] as const;

/**
 * "How we work": heading on the left, the steps on the right as a list with
 * dividers. Sits on the black About NIA Voice surface.
 *
 * On phones the steps are an accordion: all folded at first, tapping a row
 * opens its description (one at a time) and turns the plus into a cross.
 *
 * On desktop with motion welcome (the lg:motion-safe: classes) every step
 * starts folded in grey; hovering or tabbing onto one turns its title white and opens
 * its description, and leaving folds it back. Anywhere else the steps are all
 * open and stacked. CSS only: the open state is hover / focus, and the
 * description opens with a grid-rows transition (0fr to 1fr), which animates
 * to the height of the text.
 */
export function HowWeWork() {
    const [open, setOpen] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpen((current) => (current === index ? null : index));
        /* The section's height changes, so the pin measured from it must
           re-measure once the row has finished opening or closing */
        window.setTimeout(() => ScrollTrigger.refresh(), OPEN_MS + 50);
    };

    return (
        <div className="mt-[var(--spacing-10)] flex flex-col gap-[var(--spacing-4)] lg:mt-[var(--spacing-25)] lg:flex-row lg:items-start lg:justify-between lg:gap-x-[var(--spacing-12)]">
            <h3 className="mb-0 font-sans text-3xl font-normal text-[var(--text-inverse)]">
                How we work
            </h3>

            {/* Wrap width of the steps: change the px value to taste. It matches
                the copy above so the two columns line up. */}
            <div className="w-full max-w-[680px] divide-y divide-[var(--border-default)]">
                {STEPS.map((step, index) => {
                    const isOpen = open === index;
                    const panelId = `how-we-work-${index}`;

                    return (
                        <div key={step.title} className="group py-[var(--spacing-6)] outline-none">
                            <h4
                                className={`mb-0 font-sans text-[length:var(--text-base)] font-normal text-[var(--text-inverse)] transition-colors duration-300 lg:text-[length:var(--text-2xl)] lg:motion-safe:text-[var(--text-tertiary)] lg:motion-safe:group-hover:text-[var(--text-inverse)] lg:motion-safe:group-focus-within:text-[var(--text-inverse)]`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() => toggle(index)}
                                    className="flex w-full items-center justify-between gap-[var(--spacing-6)] text-left"
                                >
                                    {step.title}

                                    <Plus
                                        aria-hidden="true"
                                        weight="regular"
                                        className={`hidden size-[var(--spacing-6)] shrink-0 text-[var(--text-tertiary)] transition-[color,transform] duration-300 motion-reduce:transition-none max-lg:block lg:motion-safe:block lg:motion-safe:group-hover:rotate-45 lg:motion-safe:group-hover:text-[var(--text-inverse)] lg:motion-safe:group-focus-within:rotate-45 lg:motion-safe:group-focus-within:text-[var(--text-inverse)] ${
                                            isOpen ? "max-lg:rotate-45" : ""
                                        }`}
                                    />
                                </button>
                            </h4>

                            {/* Folded to zero height, opens to the text's own height.
                                Phones follow the tapped state; desktop stays hover /
                                focus driven. */}
                            <div
                                id={panelId}
                                className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:motion-safe:grid-rows-[0fr] lg:motion-safe:group-hover:grid-rows-[1fr] lg:motion-safe:group-focus-within:grid-rows-[1fr] ${
                                    isOpen ? "max-lg:grid-rows-[1fr]" : "max-lg:grid-rows-[0fr]"
                                }`}
                            >
                                <div className="min-h-0 overflow-hidden">
                                    <p
                                        className="mb-0 mt-[var(--spacing-4)] text-lg text-[var(--text-tertiary)] transition-colors duration-300 lg:motion-safe:group-hover:text-[var(--text-inverse)] lg:motion-safe:group-focus-within:text-[var(--text-inverse)]"
                                    >
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
