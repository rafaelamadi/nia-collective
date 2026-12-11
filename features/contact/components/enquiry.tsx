import { ContactDetails } from "./contact-details";
import { EnquiryForm } from "./enquiry-form";

/* The form and the contact card, side by side on desktop */
export function Enquiry() {
    return (
        <section aria-label="Enquiry form" className="bg-[var(--bg-page)]">
            <div className="grid gap-[var(--spacing-16)] px-5 pb-[var(--spacing-10)] lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-x-[var(--spacing-20)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-25)]">
                <EnquiryForm />
                <ContactDetails />
            </div>
        </section>
    );
}
