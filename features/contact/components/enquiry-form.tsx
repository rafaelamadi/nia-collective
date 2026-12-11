"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react";

import { ChoiceOption } from "@/shared/components/form";
import { Button, Input, Textarea } from "@/shared/components/ui";

import { PRACTICES } from "../data";
import type { Question } from "../types";

/* Small red star beside the label of a compulsory field */
function RequiredMark() {
    return (
        <span aria-hidden="true" className="ml-[var(--spacing-1)] text-[var(--text-error)]">
            *
        </span>
    );
}

/* Label above a field; compulsory fields carry the red star */
function FieldLabel({ htmlFor, children, required }: { htmlFor?: string; children: ReactNode; required?: boolean }) {
    return (
        <label
            htmlFor={htmlFor}
            className="mb-[var(--spacing-2)] block text-base text-[var(--text-primary)]"
        >
            {children}
            {required && <RequiredMark />}
        </label>
    );
}

/* Numbered section heading */
function StepHeading({ number, id, children }: { number: number; id: string; children: ReactNode }) {
    return (
        <div className="flex items-center gap-[var(--spacing-3)]">
            <span
                aria-hidden="true"
                className="grid size-[var(--spacing-8)] shrink-0 place-items-center bg-[var(--bg-primary)] text-base font-bold text-[var(--text-inverse)]"
            >
                {number}
            </span>
            <h2 id={id} className="mb-0 font-sans text-xl font-bold text-[var(--text-primary)]">
                {children}
            </h2>
        </div>
    );
}

/* One question, drawn by its kind */
function QuestionField({ question }: { question: Question }) {
    const id = `q-${question.id}`;
    /* Pairs are never optional themselves; their inner questions decide */
    const required = question.kind === "pair" ? false : !question.optional;

    switch (question.kind) {
        case "text":
            return (
                <div>
                    <FieldLabel htmlFor={id} required={required}>
                        {question.label}
                    </FieldLabel>
                    <Input id={id} name={question.id} placeholder={question.placeholder} required={required} />
                </div>
            );

        case "textarea":
            return (
                <div>
                    <FieldLabel htmlFor={id} required={required}>
                        {question.label}
                    </FieldLabel>
                    <Textarea id={id} name={question.id} required={required} />
                </div>
            );

        case "date":
        case "time":
            return (
                <div>
                    <FieldLabel htmlFor={id} required={required}>
                        {question.label}
                    </FieldLabel>
                    <Input id={id} name={question.id} type={question.kind} required={required} />
                </div>
            );

        case "options":
            return (
                <div role="radiogroup" aria-labelledby={`${id}-label`}>
                    <p id={`${id}-label`} className="mb-[var(--spacing-2)] text-base text-[var(--text-primary)]">
                        {question.label}
                        {required && <RequiredMark />}
                    </p>
                    <div className="grid gap-[var(--spacing-4)] sm:grid-cols-2">
                        {question.options.map((option) => (
                            <ChoiceOption key={option} name={question.id} value={option} required={required}>
                                {option}
                            </ChoiceOption>
                        ))}
                    </div>
                </div>
            );

        case "pair":
            return (
                <div role="group" aria-labelledby={`${id}-label`}>
                    <p id={`${id}-label`} className="mb-[var(--spacing-2)] text-base text-[var(--text-primary)]">
                        {question.label}
                    </p>
                    <div className="grid gap-[var(--spacing-6)] sm:grid-cols-2">
                        {question.questions.map((inner) => (
                            <QuestionField key={inner.id} question={inner} />
                        ))}
                    </div>
                </div>
            );
    }
}

export function EnquiryForm() {
    const rootRef = useRef<HTMLDivElement>(null);
    const [practiceId, setPracticeId] = useState("");
    const [serviceId, setServiceId] = useState("");
    const [sent, setSent] = useState(false);

    /* Everything after step 2 cascades from the practice chosen there: nothing
       is ticked at first, so only steps 1 and 2 show until a practice is. */
    const practice = PRACTICES.find((item) => item.id === practiceId);
    const service = practice?.services.find((item) => item.id === serviceId);
    const questions = service?.questions ?? [];

    /* Steps are numbered as they appear, so a skipped step leaves no gap */
    const showService = !!practice && practice.services.length > 0;
    const showQuestions = questions.length > 0;
    const questionsNumber = showService ? 4 : 3;
    const moreNumber = 3 + (showService ? 1 : 0) + (showQuestions ? 1 : 0);

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        /* Delivery (where the enquiry goes) comes later; for now it just confirms */
        setSent(true);
        rootRef.current?.scrollIntoView({ block: "start" });
    };

    if (sent) {
        return (
            <div ref={rootRef} className="flex flex-col gap-[var(--spacing-4)] scroll-mt-[calc(var(--header-height)+var(--spacing-6))]">
                <h2 className="mb-0 font-sans text-3xl font-bold text-[var(--text-primary)]">
                    Thank you
                </h2>
                <p className="mb-0 text-lg text-[var(--text-primary)]">
                    We&apos;ve received your enquiry and will route it to the right practice.
                </p>
            </div>
        );
    }

    return (
        <div ref={rootRef} className="scroll-mt-[calc(var(--header-height)+var(--spacing-6))]">
            <form onSubmit={onSubmit} className="flex flex-col gap-[var(--spacing-16)]">
                {/* ── 1. Your details ── */}
                <section aria-labelledby="step-details" className="flex flex-col gap-[var(--spacing-6)]">
                    <StepHeading number={1} id="step-details">
                        Your details
                    </StepHeading>

                    <div className="grid gap-x-[var(--spacing-6)] gap-y-[var(--spacing-6)] sm:grid-cols-2">
                        <div>
                            <FieldLabel htmlFor="full-name" required>Full name</FieldLabel>
                            <Input id="full-name" name="full-name" autoComplete="name" required />
                        </div>
                        <div>
                            <FieldLabel htmlFor="organisation" required>Organisation</FieldLabel>
                            <Input id="organisation" name="organisation" autoComplete="organization" required />
                        </div>
                        <div>
                            <FieldLabel htmlFor="email" required>Email address</FieldLabel>
                            <Input id="email" name="email" type="email" autoComplete="email" required />
                        </div>
                        <div>
                            <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                            <Input id="phone" name="phone" type="tel" autoComplete="tel" />
                        </div>
                    </div>
                </section>

                {/* ── 2. What can we help with? ── */}
                <section aria-labelledby="step-help" className="flex flex-col gap-[var(--spacing-6)]">
                    <StepHeading number={2} id="step-help">
                        What can we help with?
                    </StepHeading>

                    <div
                        role="radiogroup"
                        aria-labelledby="step-help"
                        className="grid gap-[var(--spacing-4)] sm:grid-cols-3"
                    >
                        {PRACTICES.map((item) => (
                            <label
                                key={item.id}
                                className="group relative flex cursor-pointer flex-col gap-[var(--spacing-3)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-[var(--spacing-5)] transition-colors hover:border-[var(--border-strong)] has-checked:border-[var(--bg-primary)] has-checked:bg-[var(--bg-surface-hover)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--border-focus)]"
                            >
                                <input
                                    type="radio"
                                    name="practice"
                                    value={item.id}
                                    checked={item.id === practiceId}
                                    onChange={() => {
                                        setPracticeId(item.id);
                                        setServiceId("");
                                    }}
                                    required
                                    className="sr-only"
                                />

                                <span className="flex items-center gap-[var(--spacing-2)] text-xs font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                                    <span aria-hidden="true" className={`size-[var(--spacing-2)] rounded-full ${item.dot}`} />
                                    {item.label}
                                </span>
                                <span className="font-sans text-xl font-bold text-[var(--text-primary)]">
                                    {item.title}
                                </span>
                                <span className="text-base text-[var(--text-secondary)]">{item.description}</span>

                                <span
                                    aria-hidden="true"
                                    className="absolute right-[var(--spacing-4)] top-[var(--spacing-4)] hidden size-[var(--spacing-6)] place-items-center rounded-full bg-[var(--bg-primary)] text-[var(--text-inverse)] group-has-checked:grid"
                                >
                                    <Check weight="bold" className="size-[var(--spacing-4)]" />
                                </span>
                            </label>
                        ))}
                    </div>
                </section>

                {/* ── 3. Which service? (one at a time for now) ── */}
                {practice && showService && (
                    <section aria-labelledby="step-service" className="flex flex-col gap-[var(--spacing-6)]">
                        <StepHeading number={3} id="step-service">
                            Which service?
                        </StepHeading>

                        <div
                            key={practice?.id}
                            role="radiogroup"
                            aria-labelledby="step-service"
                            className="grid gap-[var(--spacing-4)] sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {practice?.services.map((item) => (
                                <ChoiceOption
                                    key={item.id}
                                    name="service"
                                    value={item.id}
                                    checked={item.id === serviceId}
                                    onChange={() => setServiceId(item.id)}
                                    required
                                >
                                    {item.label}
                                </ChoiceOption>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── 4. The service's own questions ── */}
                {service && showQuestions && (
                    <section
                        key={service.id}
                        aria-labelledby="step-questions"
                        className="flex flex-col gap-[var(--spacing-6)]"
                    >
                        <StepHeading number={questionsNumber} id="step-questions">
                            {service.questionsHeading}
                        </StepHeading>

                        <div className="flex flex-col gap-[var(--spacing-8)]">
                            {questions.map((question) => (
                                <QuestionField key={question.id} question={question} />
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Last: anything else (only once a practice is chosen) ── */}
                {practice && (
                    <section aria-labelledby="step-more" className="flex flex-col gap-[var(--spacing-6)]">
                        <StepHeading number={moreNumber} id="step-more">
                            Anything else?
                        </StepHeading>

                        <div>
                            <FieldLabel htmlFor="anything-else">Anything else we should know?</FieldLabel>
                            <Textarea id="anything-else" name="anything-else" />
                        </div>

                        <div>
                            <p className="mb-[var(--spacing-2)] text-base text-[var(--text-primary)]">
                                Privacy consent
                                <RequiredMark />
                            </p>
                            <label className="flex cursor-pointer items-start gap-[var(--spacing-4)] text-base text-[var(--text-primary)]">
                                <input
                                    type="checkbox"
                                    name="privacy-consent"
                                    required
                                    className="mt-[var(--spacing-1)] size-[var(--spacing-6)] shrink-0 cursor-pointer accent-[var(--bg-primary)]"
                                />
                                <span>
                                    I agree that NIA Collective may use these details to respond to my enquiry,
                                    as described in the{" "}
                                    <Link href="/privacy" className="underline underline-offset-4">
                                        Privacy notice
                                    </Link>
                                    .
                                </span>
                            </label>
                        </div>

                        <div>
                            <Button type="submit" variant="primary" size="lg">
                                Send enquiry
                            </Button>
                        </div>
                    </section>
                )}
            </form>
        </div>
    );
}
