import { HomeInteractions } from "./home-interactions"
import { HomeFaq } from "./home-faq"
import { HeroSection } from "./sections/hero"
import { ProofSection } from "./sections/proof"
import { FlowSection } from "./sections/flow"
import { EcosystemSection } from "./sections/ecosystem"
import { AiSection } from "./sections/ai"
import { DashboardSection } from "./sections/dashboard"
import { MarketplaceSection } from "./sections/marketplace"
import { PaymentsSection } from "./sections/payments"
import { SecuritySection } from "./sections/security"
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
        <EcosystemSection />
        <AiSection />
        <DashboardSection />
        <MarketplaceSection />
        <PaymentsSection />
        <SecuritySection />
        <IntegrationsSection />
        <PlansSection />
        <HomeFaq />
        <ClosingSection />
      </div>
      <HomeInteractions />
    </>
  )
}
