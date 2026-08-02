import HeroSection from "@/components/HeroSection";
import TrustMetrics from "@/components/TrustMetrics";
import ServiceGrid from "@/components/ServiceGrid";
import PartnersCarousel from "@/components/PartnersCarousel";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustMetrics />
      <ServiceGrid />
      <PartnersCarousel />
    </>
  );
}
