/* The services on the Voice page. The page builds itself from this list, so
   adding a service means adding one object here, with no component changes.
   Services stack in the order they are listed.

   An engagement is either written out here (a speaking event with no page of
   its own) or taken from the shared case studies with fromCaseStudies(), which
   also gives each row its "Read more" link. */

import { ChatsCircle, MicrophoneStage, UsersThree } from "@phosphor-icons/react/dist/ssr";

import { getCaseStudiesByService, type ServiceId } from "@/shared/data";

import type { Engagement, Service } from "../types";

/* Placeholder photos until the real ones are supplied */
const photo = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

/* Engagements for a service whose work is documented as case studies */
export const fromCaseStudies = (serviceId: ServiceId): Engagement[] =>
    getCaseStudiesByService(serviceId).map((study) => ({
        title: study.card.title,
        summary: study.card.summary,
        image: study.card.image,
        href: `/experience/${study.slug}`,
    }));

export const SERVICES: readonly Service[] = [
    {
        id: "keynote-speaking",
        title: "Keynote speaking",
        icon: MicrophoneStage,
        paragraphs: [
            "A keynote should set the intellectual standard for the entire room, offering a perspective that helps the audience reconsider familiar challenges, understand emerging possibilities and engage more meaningfully with the issues before them.",
            "Drawing on two decades of experience shaping development finance, governance reform, and global advocacy, Serah delivers grounded, evidence-backed arguments tailored to the specific moment your audience is navigating. She delivers carefully developed, context-specific addresses that connect big-picture thinking with the realities facing leaders, institutions and communities in Africa.",
        ],
        engagementsHeading: "Selected Speaking Engagements",
        engagements: [
            {
                title: "World Health Summit Global Health Lab on Health Security Beyond Defense: Building Resilience for Future Health and Security Threats",
                summary:
                    "As a Panelist, Serah contributed to the discussion on Africa’s post-COVID health security, specifically building self-reliant healthcare systems through domestic financing, local research and manufacturing and workforce training partnerships.",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1540575467063-178a50c2df87"),
                    alt: "A panel of speakers on stage at a summit",
                },
            },
            {
                title: "Women Allying Women (WAW): EstablishHER Enterprise Fund Town Hall 2026",
                summary:
                    "As a Keynote Speaker, Serah spoke on the topic Allyship: A Tool for Opening Concrete Doors for Women Entrepreneurs",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1475721027785-f74eccf877e2"),
                    alt: "A microphone on a stage",
                },
            },
            {
                title: "African Development Bank Group’s 2026 Annual Meetings High Level Civil Society Event on Mobilising Civil Society, Philanthropies, and the Diaspora to Increase Development Financing for Africa in a Fragmented World",
                summary:
                    "As a Panelist, Serah contributed to the discussion on the critical role of the New African Financial Architecture for Development (NAFAD) in transforming development financing in Africa",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1517048676732-d65bc937f952"),
                    alt: "Delegates seated at a conference",
                },
            },
            {
                title: "Women Energize Women Conference 2023",
                summary:
                    "Armed with verifiable data, Serah made the case that the global green energy transition cannot succeed without Africa and that closing the continent’s energy finance gap through fair investment and financing unlocks clean energy, supply-chain security and economic returns for the rest of the world",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1552664730-d307ca884978"),
                    alt: "A speaker presenting to an audience",
                },
            },
        ],
    },
    {
        id: "high-level-moderation",
        title: "High-level moderation",
        icon: ChatsCircle,
        paragraphs: [
            "Serah moderates high level dialogues, bringing together senior leaders, policymakers, development practitioners and diverse stakeholders. Moving beyond individual titles and profiles, she fosters a space for substantive exchange, weaves together related ideas and keeps discussions lively, balanced and focused on the session's core purpose. Serah approaches every session with a firm grasp of the subject matter and purpose, asking the right questions to draw out different perspectives that move the conversation forward.",
        ],
        engagementsHeading: "Some Of Our High-Level Moderation",
        engagements: [
            {
                title: "SNF Nostos 2026 Festival",
                summary:
                    "Serah moderated the Panel “Disruptive by design: Youth-centered ideas for systemic change”",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1522071820081-009f0129c71c"),
                    alt: "Young people collaborating at a festival panel",
                },
            },
            {
                title: "World Health Summit 2025",
                summary:
                    "Serah moderated a Keynote Session on “Transforming the Global Health Architecture”",
                href: "/experience",
                image: {
                    src: photo("1531545514256-b1400bc00f31"),
                    alt: "A keynote session in progress at a global summit",
                },
            },
            {
                title: "Oxford Global Think Tank Leadership Conference 2025",
                summary: "Serah moderated the Male Business Leaders Panel",
                href: "/experience",
                image: {
                    src: photo("1507679799987-c73779587ccf"),
                    alt: "Business leaders seated on a conference panel",
                },
            },
        ],
    },
    {
        id: "strategic-facilitation",
        title: "Strategic facilitation",
        background: "secondary",
        icon: UsersThree,
        paragraphs: [
            "Retreats and roundtables too often finish with a rich conversation and no clear decision. These kind of strategic conversations require more than a moderator. They need a carefully designed process that helps people work through complex issues, engage differing perspectives and arrive at a clear way forward.",
            "Serah facilitates strategic conversations for leaders, organisations and stakeholder groups, creating the conditions for constructive dialogue and decision making.",
        ],
        engagementsHeading: "Selected Engagements",
        engagements: [
            {
                title: "Osasu Show Symposium 2018",
                summary: "Serah facilitated the Presidential Panel",
                /* Placeholder: point this at the engagement's own page once it exists */
                href: "/experience",
                image: {
                    src: photo("1544531586-fde5298cdd40"),
                    alt: "Panellists on stage at a symposium",
                },
            },
        ],
    },
];
