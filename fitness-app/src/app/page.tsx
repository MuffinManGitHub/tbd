import { CtaSection } from "@/components/cta-section";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsIncluded } from "@/components/whats-included";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <HowItWorks />
        <WhatsIncluded />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
