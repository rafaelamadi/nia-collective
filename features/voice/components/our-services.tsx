import { SERVICES } from "../data";
import { ServiceBlock } from "./service-block";

/* The heading, then one ServiceBlock per service in the data. Every block is
   its own <section>, so the services sit under each other as siblings. All of
   them are transparent on desktop: the page wraps them in a BackgroundShift,
   which owns the background (see voice-page.tsx). */
export function OurServices() {
    return (
        <>
            <section
                aria-labelledby="our-services-heading"
                className="bg-[var(--bg-page)] px-5 pt-[var(--spacing-10)] lg:px-[var(--spacing-30)] lg:pt-[var(--spacing-25)] motion-safe:bg-transparent"
            >
                <h2
                    id="our-services-heading"
                    className="text-4xl font-bold text-[var(--text-primary)]"
                >
                    Our services
                </h2>
            </section>

            {SERVICES.map((service) => (
                <ServiceBlock key={service.id} service={service} />
            ))}
        </>
    );
}
