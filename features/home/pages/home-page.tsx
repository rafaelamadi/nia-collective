import { Footer, Header } from "@/shared/components/layout";
import { BackgroundShift } from "@/shared/components/sections";
import {
    Featured,
    FounderBio,
    Home,
    OurPractices,
    WhatWeBelieve,
    WorkWithUs,
} from "../components";

/* Mobile only: one colour per section inside the BackgroundShift, in order.
   Cream (Our Practices) → black (Founder) → cream (Featured). */
const SHIFT_COLORS = ["--bg-page", "--bg-primary", "--bg-page"] as const;

export function HomePage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <Home />
                <WhatWeBelieve />
                {/* Relative + z-10 on mobile: slides over the pinned What we
                    believe. Starts cream, so the cover looks the same. */}
                <BackgroundShift
                    colors={SHIFT_COLORS}
                    mobileOnly
                    className="bg-[var(--bg-page)] max-lg:relative max-lg:z-10"
                >
                    <OurPractices />
                    <FounderBio />
                    <Featured />
                </BackgroundShift>
                <WorkWithUs />
            </main>
            <Footer />
        </div>
    );
}
