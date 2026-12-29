import "@/styles/landing.css"
import "@/styles/products.css"
import { HomeInteractions } from "./home-interactions"
import { SmoothScroll } from "./smooth-scroll"
import { HomeFaq } from "./home-faq"
import { HeroSection } from "./sections/hero"
import { ProofSection } from "./sections/proof"
import { FlowSection } from "./sections/flow"
import { FeaturesSection } from "./sections/features"
import { AiSection } from "./sections/ai"
import { MarketplaceSection } from "./sections/marketplace"
import { PaymentsSection } from "./sections/payments"
import { PlansSection } from "./sections/plans"
import { ClosingSection } from "./sections/closing"

/** Homepage. O hero segue a direção "Comprovante"; abaixo dele, as seções usam landing.css. Cada seção fica em ./sections. */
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
        <PlansSection />
        <HomeFaq />
        <ClosingSection />
      </div>
      <noscript><style>{`.se .lp-reveal { opacity: 1 !important; transform: none !important; }`}</style></noscript>
      <HomeInteractions />
      <SmoothScroll />
    </>
  )
}
