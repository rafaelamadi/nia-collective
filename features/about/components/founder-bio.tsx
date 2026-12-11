import Image from "next/image";

import { LineReveal } from "@/shared/components/sections";

/* Placeholder photos until the real ones are supplied */
const PORTRAIT =
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=80";
const WIDE_PHOTO =
    "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=80";

/* The bio, in two blocks of two columns. On mobile everything stacks in order. */
const INTRO_COLUMNS: readonly (readonly string[])[] = [
    [
        "Serah Makka is a development and advocacy leader working at the intersection of policy, governance, and institutional execution. She has led high level advocacy, policy reforms, and coalition-building across development finance, governance, and financial inclusion.",
        "Recognised among the Global Top 35 Under 35 in International Affairs and named an Archbishop Desmond Tutu Leadership Fellow, Serah holds a bachelor's degree in Economics from the University of North Florida and a master's degree in Public Policy from Harvard Kennedy School.",
    ],
    [
        "With a career spanning more than two decades across three different continents, Serah Makka has operated at the heart of complex policy reforms, multi-stakeholder coalitions, and institutional transformation. Whether advising public-sector leaders, mobilising international campaigns, or managing innovation capital, her focus has remained consistent in ensuring African priorities shape global decisions.",
    ],
];

const DETAIL_COLUMNS: readonly (readonly string[])[] = [
    [
        "Before launching NIA Collective, Serah spent nearly a decade in senior leadership at The ONE Campaign, most recently serving as Executive Director for Africa. In that role, she directed continent-wide advocacy and strategic engagement to elevate African agency in global arenas such as the G20 and push for fairer international development finance. Earlier in her tenure at ONE, she led global supporter mobilisation and served as Nigeria Country Director, spearheading campaigns that helped secure major government commitments for primary healthcare.",
        "Her perspective is shaped by hands-on experience inside both public institutions and grassroots movements. She previously worked in Nigeria's Office of the Presidency, helping establish a Presidential Delivery Unit designed to track and accelerate national health priorities. Before that, she managed a $10 million innovation fund at EFInA to expand financial access for low-income Nigerians, advised on public-sector strategy and evaluation, and worked in education reform in Kabul.",
    ],
    [
        "Beyond her executive work, Serah shapes the next generation of civic and public leaders as a faculty member at the School of Politics, Policy, and Governance (SPPG). She also serves on the boards and advisory councils of several institutions advancing policy reform, health equity, and democratic accountability, including the Institute for Public Policy Research (IPPR) in the UK, Resilience Action Network Africa (RANA), Future Perspectives, and AdvoKC.",
        "NIA Collective is the culmination of this journey. Through NIA Collective, Serah brings her unique perspectives and experience to shape consequential conversations, cultivate strategic partnerships and deliver institutional results that drive meaningful change across Africa.",
    ],
];

type Highlight = {
    period: string;
    role: string;
    organisation: string;
    summary: string;
};

const HIGHLIGHTS: readonly Highlight[] = [
    {
        period: "2023–2027",
        role: "Executive Director, Africa",
        organisation: "The ONE Campaign",
        summary:
            "Spearheaded continental advocacy and high-level engagements to elevate African agency, reduce the continent's borrowing costs, close health financing gaps, and secure structural financial reforms aligned with the African Union's Agenda 2063.",
    },
    {
        period: "2021–2023",
        role: "Executive Director for Engagement and Mobilisation",
        organisation: "The ONE Campaign",
        summary:
            "Led the coordination, expansion and active mobilisation of ONE's diverse global member base, turning digital reach into coordinated grassroots advocacy and building pathways for everyday citizens across different regions to engage directly in policy advocacy and exercise civic agency around global justice issues.",
    },
    {
        period: "2017–2021",
        role: "Nigeria Director",
        organisation: "The ONE Campaign",
        summary:
            "Spearheaded nationwide grassroots advocacy and legislative lobbying that secured $153 million (₦55 billion) in federal funding for Nigeria's Basic Health Care Provision Fund, led a nationwide grassroots mobilisation campaign ahead of the 2019 elections, and advanced reforms in basic education funding and public finance transparency.",
    },
    {
        period: "2013–2016",
        role: "Policy and Fund Innovation Manager",
        organisation: "EFInA",
        summary:
            "Oversaw the deployment of a US$10 million DFID and Gates Foundation-backed innovation grant fund and led policy advocacy to scale microinsurance, microloan, microsavings and micropension products that expanded formal financial inclusion for low-income Nigerians.",
    },
    {
        period: "2011–2013",
        role: "Policy and Partnerships Manager",
        organisation: "The Tony Elumelu Foundation",
        summary:
            "Provided high-level technical support to the Office of the President of Nigeria through the Foundation's partnership with the Africa Governance Initiative, contributing to the establishment of a Presidential Delivery Unit and supporting the implementation of national healthcare reforms and other federal reform initiatives, including the restructuring of the National Youth Service Corps (NYSC).",
    },
    {
        period: "2010–2011",
        role: "Manager",
        organisation: "Grand Circle Foundation",
        summary:
            "Managed and rolled out community development projects focused on education, clean water, and local infrastructure across 28 countries worldwide.",
    },
    {
        period: "2007–2009",
        role: "Associate Consultant",
        organisation: "FSG Social Impact Advisors",
        summary:
            "Created an expansion strategy for a global microfinance organisation, enabling a merger between two health-related non-profits.",
    },
];

/* Desktop pinning: 100px under the header, and only on windows tall enough
   to hold the block (704px), otherwise it simply scrolls with the page */
const PINNED_TOP =
    "lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-[calc(var(--header-height)+var(--spacing-25))]";

/* Same, as a block exactly as tall as the free part of the window, so its
   first item sits at the top and its last at the bottom */
const PINNED_BLOCK = `${PINNED_TOP} lg:[@media(min-height:44rem)]:h-[calc(100dvh-var(--header-height)-var(--spacing-25)-var(--spacing-10))] lg:[@media(min-height:44rem)]:justify-between`;

/* One column of paragraphs */
function Paragraphs({ paragraphs }: { paragraphs: readonly string[] }) {
    return (
        /* Mobile: the lines rise in as it scrolls into view */
        <LineReveal mobileOnly className="flex flex-col gap-[var(--spacing-4)]">
            {paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-0 text-base text-[var(--text-secondary)]">
                    {paragraph}
                </p>
            ))}
        </LineReveal>
    );
}

export function FounderBio() {
    return (
        <>
            {/* ── About Serah Makka ── */}
            <section
                aria-labelledby="founder-bio-heading"
                className="bg-[var(--bg-page)] px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)] motion-safe:bg-transparent"
            >
                {/* Desktop: two halves. The left one (heading, portrait) is pinned
                    below the header while the right one (text, wide photo,
                    text) scrolls, and lets go as the last paragraph ends.
                    Mobile: stacked, nothing pinned. */}
                <div className="flex flex-col gap-[var(--spacing-10)] lg:grid lg:grid-cols-2 lg:gap-x-[var(--spacing-4)]">
                    <div className={`flex flex-col gap-[var(--spacing-10)] lg:self-start ${PINNED_BLOCK}`}>
                        {/* Wrap width of the heading: matches the portrait below */}
                        <h2
                            id="founder-bio-heading"
                            className="mb-0 max-w-[21rem] font-sans text-5xl font-bold text-[var(--text-primary)]"
                        >
                            About Serah Makka
                        </h2>

                        <div className="relative aspect-square w-full max-w-[21rem] overflow-hidden">
                            <Image
                                src={PORTRAIT}
                                alt="Portrait of Serah Makka"
                                fill
                                sizes="(min-width: 64rem) 21rem, 100vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-[var(--spacing-10)]">
                        <div className="grid gap-[var(--spacing-4)] lg:grid-cols-2 lg:gap-x-[var(--spacing-6)]">
                            {INTRO_COLUMNS.map((column) => (
                                <Paragraphs key={column[0]} paragraphs={column} />
                            ))}
                        </div>

                        <div className="relative aspect-[8/5] w-full overflow-hidden">
                            <Image
                                src={WIDE_PHOTO}
                                alt="A microphone ready in a conference hall"
                                fill
                                sizes="(min-width: 64rem) 37rem, 100vw"
                                className="object-cover object-center"
                            />
                        </div>

                        <div className="grid gap-[var(--spacing-4)] lg:grid-cols-2 lg:gap-x-[var(--spacing-6)]">
                            {DETAIL_COLUMNS.map((column) => (
                                <Paragraphs key={column[0]} paragraphs={column} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Career highlights ── */}
            <section
                aria-labelledby="career-highlights-heading"
                className="bg-[var(--bg-page)] px-5 py-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:py-[var(--spacing-25)] motion-safe:bg-transparent"
            >
                <div className="grid gap-[var(--spacing-10)] lg:grid-cols-2 lg:gap-x-[var(--spacing-4)]">
                    <h2
                        id="career-highlights-heading"
                        className={`mb-0 font-sans text-4xl font-medium text-[var(--text-primary)] lg:self-start ${PINNED_TOP}`}
                    >
                        Some of her career highlights include:
                    </h2>

                    {/* Desktop: the list sits in the right column and starts below
                        the heading (its height plus 64px: change the rem value if
                        the heading wraps differently), while the heading stays
                        pinned until the list ends */}
                    <ul className="m-0 list-none p-0 lg:col-start-2 lg:mt-[11.25rem]">
                        {HIGHLIGHTS.map((item) => (
                            <li
                                key={`${item.period}-${item.role}`}
                                className="grid gap-[var(--spacing-3)] border-b border-[var(--border-subtle)] py-[var(--spacing-6)] first:pt-0 lg:grid-cols-2 lg:gap-x-[var(--spacing-8)]"
                            >
                                {/* Wrap width of the label: change the rem value to taste (the column is about 17.5rem wide, so stay below that). Desktop only: on mobile it fills the row. */}
                                <p className="mb-0 text-lg uppercase text-[var(--text-secondary)] lg:max-w-[16rem]">
                                    {item.period} · {item.role} · {item.organisation}
                                </p>
                                <LineReveal mobileOnly>
                                    <p className="mb-0 text-base text-[var(--text-primary)]">
                                        {item.summary}
                                    </p>
                                </LineReveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
}
