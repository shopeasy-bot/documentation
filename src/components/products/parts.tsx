import { ArrowRight, Plus } from "lucide-react"
import type { ReactNode } from "react"
import { Reveal } from "@/components/home/motion"
import { JsonLd } from "@/components/json-ld"
import { dashboardUrl } from "@/lib/site"

export const DASHBOARD_URL = dashboardUrl

export type Faq = { q: string; a: string }

/** Perguntas da página de produto, no mesmo desenho das perguntas da home e com dados estruturados. */
export function ProductFaq({ title, text, faqs }: { title: string; text: string; faqs: Faq[] }) {
  return (
    <section className="lp-faq" aria-labelledby="faq-title">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="wrap">
        <div className="lp-faq-head">
          <h2 id="faq-title" className="lp-h2">{title}</h2>
          <p className="lp-sub">{text}</p>
          <a className="btn btn-ghost" href="/support">Falar com o suporte<ArrowRight className="ic arr" aria-hidden="true" /></a>
        </div>
        <div className="lp-faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="num">{String(i + 1).padStart(2, "0")}</span>{f.q}<Plus className="ic" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Fechamento da página de produto. */
export function ProductClose({ mark, title, text, children }: { mark: ReactNode; title: ReactNode; text: string; children: ReactNode }) {
  return (
    <section className="lp-close" aria-labelledby="close-title">
      <div className="wrap">
        <Reveal className="lp-close-card" y={28}>
          {mark}
          <h2 id="close-title" className="lp-h2">{title}</h2>
          <p className="lp-sub">{text}</p>
          <div className="lp-actions">{children}</div>
        </Reveal>
      </div>
    </section>
  )
}
