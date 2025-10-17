import HeroSection from "@/components/hero-section";
import ServicesPreview from "@/components/services-preview";
import PortfolioPreview from "@/components/portfolio-preview";
import CaseStudies from "@/components/case-studies";
import WhyChooseUs from "@/components/why-choose-us";
import Testimonials from "@/components/testimonials";
import LeadMagnet from "@/components/lead-magnet";

export default function Home() {
  return (
    <main className="pt-20" data-testid="home-page">
      <HeroSection />
      <ServicesPreview />
      <CaseStudies />
      <PortfolioPreview />
      <WhyChooseUs />
      <Testimonials />
      <LeadMagnet />
    </main>
  );
}
