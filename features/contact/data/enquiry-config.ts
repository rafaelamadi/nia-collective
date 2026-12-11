/* What the enquiry form asks. The form builds itself from this, so adding a
   practice, a service or a question means editing data, not the form. */

import type { Practice, Question, Service } from "../types";

/* The questions for an event, shared by every Voice service for now */
const EVENT_QUESTIONS: readonly Question[] = [
    { id: "event-name", kind: "text", label: "What is the event called?" },
    {
        id: "event-goal",
        kind: "textarea",
        label: "What should the event achieve, and what should your audience think or do differently afterwards?",
    },
    { id: "event-place", kind: "text", label: "Where is it taking place?", placeholder: "City, country" },
    {
        id: "event-when",
        kind: "pair",
        label: "When is it?",
        questions: [
            { id: "event-date", kind: "date", label: "Date" },
            { id: "event-time", kind: "time", label: "Time" },
        ],
    },
    {
        id: "event-format",
        kind: "options",
        label: "Will it be in person or virtual?",
        options: ["In person", "Virtual"],
    },
    {
        id: "event-audience",
        kind: "text",
        label: "Who is the audience, and roughly how many people will attend?",
    },
    { id: "event-budget", kind: "text", label: "What is your budget range?", optional: true },
];

const voiceService = (id: string, label: string): Service => ({
    id,
    label,
    questionsHeading: "About the event",
    questions: EVENT_QUESTIONS,
});

/* Questions still to come for these */
const impactService = (id: string, label: string): Service => ({
    id,
    label,
    questionsHeading: "About the engagement",
    questions: [],
});

export const PRACTICES: readonly Practice[] = [
    {
        id: "voice",
        label: "NIA Voice",
        title: "Book Serah",
        description: "Keynote speaking, moderation or facilitation for your event.",
        dot: "bg-[var(--bg-secondary)]",
        services: [
            voiceService("keynote-speaking", "Keynote speaking"),
            voiceService("high-level-moderation", "High-level moderation"),
            voiceService("strategic-facilitation", "Strategic facilitation"),
        ],
    },
    {
        id: "impact",
        label: "NIA Impact",
        title: "Discuss an engagement",
        description: "Advocacy, strategy, institution building or implementation support.",
        dot: "bg-[var(--bg-tertiary)]",
        services: [
            impactService("advocacy", "Advocacy"),
            impactService("strategy-and-advisory", "Strategy & Advisory"),
            impactService("institution-building", "Institution Building"),
            impactService("execution-and-transformation", "Execution & Transformation"),
        ],
    },
    {
        id: "collective",
        label: "NIA Collective",
        title: "General enquiry",
        description: "Media, partnerships or anything else.",
        dot: "bg-[var(--text-tertiary)]",
        services: [],
    },
];
