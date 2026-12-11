import { Footer, Header } from "@/shared/components/layout";
import { AboutImpact, ImpactHome, OurServices, WorkWithUs } from "../components";

export function ImpactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <ImpactHome />
                <AboutImpact />
                <OurServices />
                <WorkWithUs />
            </main>
            <Footer />
        </div>
    );
}
