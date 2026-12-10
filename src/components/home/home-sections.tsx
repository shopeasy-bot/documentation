import { HomeInteractions } from "./home-interactions"
import { HomeFaq } from "./home-faq"
import { HeroSection } from "./sections/hero"
import { ProofSection } from "./sections/proof"
import { FlowSection } from "./sections/flow"
import { FeaturesSection } from "./sections/features"
import { AiSection } from "./sections/ai"
import { MarketplaceSection } from "./sections/marketplace"
import { PaymentsSection } from "./sections/payments"
import { IntegrationsSection } from "./sections/integrations"
import { PlansSection } from "./sections/plans"
import { ClosingSection } from "./sections/closing"

/** Homepage (direção "Comprovante"). Cada seção fica em ./sections. */
export function HomeSections() {
  return (
    <>
      <div id="topo">
        <HeroSection />
        <ProofSection />
        <FlowSection />
        <FeaturesSection />
        <AiSection />
        <PaymentsSection />
        <MarketplaceSection />
        <IntegrationsSection />
        <PlansSection />
        <HomeFaq />
        <ClosingSection />
      </div>
      <HomeInteractions />
    </>
  )
}
