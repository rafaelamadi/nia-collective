import { Footer, Header } from "@/shared/components/layout";
import { BackgroundShift } from "@/shared/components/sections";
import {
    About,
    FounderBio,
    Organisation,
    OurValues,
    Recognitions,
    WorkWithUs,
} from "../components";

/* One per section inside the BackgroundShift: FounderBio's two sections
   (bio, career highlights), Recognitions, then the close. Cream → black as
   Recognitions arrives, back to cream for the close. Runs at every width. */
const SHIFT_COLORS = ["--bg-page", "--bg-page", "--bg-primary", "--bg-page"] as const;

export function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <About />
                <OurValues />
                <Organisation />
                {/* Mobile: relative + z-10 so it slides over the pinned
                    Organisation; starts cream, so the cover is solid */}
                <BackgroundShift
                    colors={SHIFT_COLORS}
                    everywhere
                    className="max-lg:relative max-lg:z-10 max-lg:bg-[var(--bg-page)]"
                >
                    <FounderBio />
                    <Recognitions />
                    <WorkWithUs />
                </BackgroundShift>
            </main>
            <Footer />
        </div>
    );
}
