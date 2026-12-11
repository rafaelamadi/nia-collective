/* The services a case study can belong to. Add an id here when a new
   service gets its own list of engagements. */
export type ServiceId =
    | "keynote-speaking"
    | "advocacy"
    | "strategy-and-advisory"
    | "institution-building"
    | "execution-and-transformation";

/* How tall an image sits in its block */
export type ImageRatio = "wide" | "landscape" | "square" | "portrait";

export type CaseStudyImage = {
    src: string;
    alt: string;
    /* Defaults to wide for a lone image, landscape in a gallery */
    ratio?: ImageRatio;
};

export type CaseStudySection = {
    heading: string;
    paragraphs: readonly string[];
    /* One image runs wide; two or more form a gallery */
    media?: readonly CaseStudyImage[];
};

export type CaseStudy = {
    slug: string;
    service: ServiceId;

    /* How it appears in lists (the "Read more" rows on the Voice page, the
       work cards on the Impact page) */
    card: {
        title: string;
        summary: string;
        image: CaseStudyImage;
    };

    /* The case study page itself */
    title: string;
    intro: string;
    heroImage: CaseStudyImage;
    sections: readonly CaseStudySection[];
};

/* Placeholder photos until the real ones are supplied */
const photo = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

const regionalSummit: Omit<CaseStudy, "slug" | "card"> = {
    service: "keynote-speaking",
    title: "A regional development finance network, annual leadership summit",
    intro: "Every year, [the network] brings together [heads of member institutions, senior officials and development partners] to review progress on its regional strategy and agree on what comes next. For the [2025] summit, the organisers invited Serah Makka to give the opening keynote, setting the tone for two days of discussion about why the strategy had lost momentum and how to restore it.",
    heroImage: {
        src: photo("1552664730-d307ca884978"),
        alt: "A facilitator presenting to colleagues around a meeting table",
    },
    sections: [
        {
            heading: "The challenge",
            paragraphs: [
                "The board had a five-year plan with fourteen priorities. Staff couldn't say which ones mattered most, and resources were spread too thin for any of them to move. Everyone agreed on the ambition; no one agreed on where to start.",
            ],
            media: [
                {
                    src: photo("1517048676732-d65bc937f952"),
                    alt: "Colleagues reviewing documents around a table",
                },
            ],
        },
        {
            heading: "What Serah did",
            paragraphs: [
                "Serah spoke with the leadership team before the retreat to understand where they disagreed. She then designed and facilitated a two-day session to cut the list to a few priorities, agree an owner for each, and set milestones for the first 90 days.",
            ],
            media: [
                {
                    src: photo("1531545514256-b1400bc00f31"),
                    alt: "A team gathered around a laptop",
                    ratio: "landscape",
                },
                {
                    src: photo("1522071820081-009f0129c71c"),
                    alt: "A working session in progress",
                    ratio: "landscape",
                },
                {
                    src: photo("1531482615713-2afd69097998"),
                    alt: "Two colleagues reviewing work together",
                    ratio: "portrait",
                },
            ],
        },
    ],
};

const card = {
    title: "From ambition to achievement",
    summary: "Why good intentions stall, and what it takes to turn priorities into results.",
};

const advocacyCard = {
    title: "Shaping the policy asks and engagement plan for a coalition seeking",
    summary:
        "Most plans don't fail in the boardroom. They fail in the months after approval. Serah Makka explains why momentum fades and what leaders can do to keep their priorities moving towards results.",
};

/* Entries repeat the first of their service as placeholders, so the Voice and
   Impact pages keep their rows until real case studies are written. */
export const caseStudies: readonly CaseStudy[] = [
    {
        slug: "from-ambition-to-achievement",
        ...regionalSummit,
        card: {
            ...card,
            image: { src: photo("1475721027785-f74eccf877e2"), alt: "A microphone on a stand in front of an audience" },
        },
    },
    {
        slug: "from-ambition-to-achievement-2",
        ...regionalSummit,
        card: {
            ...card,
            image: { src: photo("1544531586-fde5298cdd40"), alt: "A speaker addressing a packed lecture hall" },
        },
    },
    {
        slug: "from-ambition-to-achievement-3",
        ...regionalSummit,
        card: {
            ...card,
            image: { src: photo("1560439514-4e9645039924"), alt: "Delegates gathered on the floor of a large conference" },
        },
    },
    {
        slug: "policy-asks-and-engagement-plan",
        ...regionalSummit,
        service: "advocacy",
        card: {
            ...advocacyCard,
            image: { src: photo("1552664730-d307ca884978"), alt: "A team working through a plan around a table" },
        },
    },
    {
        slug: "policy-asks-and-engagement-plan-2",
        ...regionalSummit,
        service: "advocacy",
        card: {
            ...advocacyCard,
            image: { src: photo("1521737604893-d14cc237f11d"), alt: "Colleagues reviewing a document together" },
        },
    },
    {
        slug: "policy-asks-and-engagement-plan-3",
        ...regionalSummit,
        service: "advocacy",
        card: {
            ...advocacyCard,
            image: { src: photo("1507679799987-c73779587ccf"), alt: "A speaker addressing a room of delegates" },
        },
    },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);

/* The entry after this one in the list, wrapping to the first after the last.
   Returns undefined when there is nowhere else to go. */
export const getNextCaseStudy = (slug: string) => {
    const index = caseStudies.findIndex((study) => study.slug === slug);
    if (index === -1 || caseStudies.length < 2) return undefined;
    return caseStudies[(index + 1) % caseStudies.length];
};

export const getCaseStudiesByService = (service: ServiceId) =>
    caseStudies.filter((study) => study.service === service);
