import { Footer, Header } from "@/shared/components/layout";
import { ContactHome, Enquiry } from "../components";

export function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--bg-page)]">
            <Header />
            <main className="flex-1">
                <ContactHome />
                <Enquiry />
            </main>
            <Footer />
        </div>
    );
}
