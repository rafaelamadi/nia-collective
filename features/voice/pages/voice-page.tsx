import { Footer, Header } from "@/shared/components/layout";
import { BackgroundShift } from "@/shared/components/sections";
import { AboutVoice, OurServices, VoiceHome, WorkWithUs } from "../components";
import { SERVICES } from "../data";

/* The background token for each service background setting */
const BACKGROUND_TOKENS = {
    page: "--bg-page",
    secondary: "--bg-secondary",
} as const;

/* One colour per section inside the BackgroundShift, in order: the "Our
   services" heading, one per service (set in the data), then the black close.
   The page fades to each colour as that section arrives. */
const SHIFT_COLORS = [
    "--bg-page",
    ...SERVICES.map((service) => BACKGROUND_TOKENS[service.background ?? "page"]),
    "--bg-primary",
] as const;

export function VoicePage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <VoiceHome />
                <AboutVoice />
                <BackgroundShift
                    colors={SHIFT_COLORS}
                    everywhere
                    className="max-lg:relative max-lg:z-10 max-lg:bg-[var(--bg-page)]"
                >
                    <OurServices />
                    <WorkWithUs inBackgroundShift />
                </BackgroundShift>
            </main>
            <Footer />
        </div>
    );
}
