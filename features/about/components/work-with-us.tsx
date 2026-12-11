import { CallToAction } from "@/shared/components/sections";

export function WorkWithUs() {
    return (
        <CallToAction
            label="Where we are going"
            labelColor="muted"
            heading="NIA Collective is being built as a long-term, full-scale institution rather than a solo consultancy. Today, Serah leads every engagement personally, bringing direct founder accountability to every room and every deliverable. As NIA Collective evolves, we will draw on a vetted network of specialist partners to advance institutional effectiveness and deliver sustainable outcomes across Africa."
            headingSize="medium"
            buttonLabel="Contact us"
            buttonHref="/contact"
            background="page"
            inBackgroundShift
            shiftOnMobile
        />
    );
}
