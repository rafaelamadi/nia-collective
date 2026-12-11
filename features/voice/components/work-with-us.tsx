import { CallToAction } from "@/shared/components/sections";

type WorkWithUsProps = {
    /* Set when a BackgroundShift wraps this section and owns its background */
    inBackgroundShift?: boolean;
};

export function WorkWithUs({ inBackgroundShift = false }: WorkWithUsProps) {
    return (
        <CallToAction
            labelColor="accent"
            heading="Tell us what your event needs, and we'll shape the right session around it."
            buttonLabel="Work with us"
            buttonHref="/contact"
            buttonVariant="secondary"
            inBackgroundShift={inBackgroundShift}
            shiftOnMobile={inBackgroundShift}
        />
    );
}
