/* Shapes the enquiry form is built from (see data/enquiry-config.ts) */

export type Question =
    | { id: string; kind: "text"; label: string; placeholder?: string; optional?: boolean }
    | { id: string; kind: "textarea"; label: string; optional?: boolean }
    | { id: string; kind: "date" | "time"; label: string; optional?: boolean }
    | { id: string; kind: "options"; label: string; options: readonly string[]; optional?: boolean }
    /* Two questions side by side under one shared label */
    | { id: string; kind: "pair"; label: string; questions: readonly [Question, Question] };

export type Service = {
    id: string;
    label: string;
    /* Heading of the questions that follow once this service is picked */
    questionsHeading: string;
    /* Leave empty until the questions are written: the section is skipped */
    questions: readonly Question[];
};

export type Practice = {
    id: string;
    /* Small label on the card, e.g. NIA Voice */
    label: string;
    title: string;
    description: string;
    /* Colour of the dot beside the label */
    dot: string;
    /* No services means no "Which service?" step */
    services: readonly Service[];
};
