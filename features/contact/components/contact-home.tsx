export function ContactHome() {
    return (
        <section aria-labelledby="contact-heading" className="bg-[var(--bg-page)]">
            <div className="flex flex-col items-start gap-[var(--spacing-6)] px-5 pb-[var(--spacing-10)] pt-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pb-[var(--spacing-16)] lg:pt-[var(--spacing-25)]">
                <h1
                    id="contact-heading"
                    className="mb-0 font-sans text-5xl font-bold text-[var(--text-primary)]"
                >
                    Book or enquire
                </h1>

                <p className="mb-0 text-lg text-[var(--text-primary)]">
                    Tell us what you need, and we&apos;ll route it to the right practice.
                </p>
            </div>
        </section>
    );
}
