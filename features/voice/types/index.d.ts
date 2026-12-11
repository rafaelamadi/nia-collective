import type { Icon } from "@phosphor-icons/react";

/* One entry in a service's list of engagements. It is deliberately simple so
   any kind of engagement fits: a speaking event (no page of its own) or a
   case study (links to its page). */
export type Engagement = {
    title: string;
    /* Left out when there is nothing to say yet */
    summary?: string;
    image: { src: string; alt: string };
    /* When set, the row shows a "Read more" button to this page */
    href?: string;
};

export type ServiceBackground = "page" | "secondary";

/* A service block on the Voice page. Blocks stack under each other in the
   order they appear in the data. */
export type Service = {
    id: string;
    title: string;
    /* The page background while this service is on screen: the normal cream
       ("page", the default) or NIA Voice mustard ("secondary"). The page
       fades between them as the services scroll past. */
    background?: ServiceBackground;
    icon: Icon;
    paragraphs: readonly string[];
    engagementsHeading: string;
    engagements: readonly Engagement[];
};
