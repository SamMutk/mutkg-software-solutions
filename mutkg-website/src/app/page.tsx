import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesAndSaasSection } from "@/components/sections/ServicesAndSaasSection";
import ProductSandboxSection from "@/components/sections/ProductSandboxSection";
import CaseScenariosSection from "@/components/sections/CaseScenariosSection";
import { MaintenanceAndProcessSection } from "@/components/sections/MaintenanceAndProcessSection";
import { QuoteEstimatorSection } from "@/components/sections/QuoteEstimatorSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesAndSaasSection />
      <ProductSandboxSection />
      <CaseScenariosSection />
      <MaintenanceAndProcessSection />
      <QuoteEstimatorSection />
    </main>
  );
}
