import { Footer, Header } from "@/shared/components/layout";
import { ExperienceHome, WorkWithUs } from "../components";

export function ExperiencePage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <ExperienceHome />
                <WorkWithUs />
            </main>
            <Footer />
        </div>
    );
}
