import { ArrowRight, BrainCircuit, Headset, PackagePlus } from "lucide-react"
import { AiDemo } from "../ai-demo"
import { Reveal, RevealGroup, RevealItem } from "../motion"
import { SectionHead } from "../section-head"
import { LiaAvatar } from "@/components/site/lia-mark"

/** Home — IA de atendimento: a conversa acontecendo na tela, o que a IA conferiu e a cota grátis de tokens. */
export function AiSection() {
  return (
    <section className="lp-ai" id="ia" aria-labelledby="ai-title">
      <div className="lp-ai-glow" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="ai-title" layout="center" title={<>Um atendente que não dorme<br /> e não inventa resposta.</>}
          text="Ela responde por menção e nos tickets usando seus produtos, o estoque e o que você ensinar. Quando não sabe, chama a equipe." />

        <Reveal className="lp-ai-stage" y={28}>
          <AiDemo />
        </Reveal>

        <div className="lp-ai-foot">
          <Reveal className="lp-ai-quota">
            <p className="lp-ai-quota-k">Cota grátis toda semana</p>
            <p className="lp-ai-quota-n num">300 mil<span>tokens</span></p>
            <p className="lp-ai-quota-t">Renova toda segunda-feira. A IA vem no <b>plano Completo</b>, junto com o bot exclusivo da sua loja.</p>
            <a className="btn btn-ink" href="/plans">Ver o plano Completo<ArrowRight className="ic arr" aria-hidden="true" /></a>
          </Reveal>

          <RevealGroup as="ul" className="lp-ai-list">
            <RevealItem as="li">
              <BrainCircuit className="ic" aria-hidden="true" strokeWidth={1.8} />
              <b>Aprende com a sua loja</b>
              <p>Prazos, trocas e dúvidas que você cadastrar. Teste numa conversa simulada antes de ligar.</p>
            </RevealItem>
            <RevealItem as="li">
              <Headset className="ic" aria-hidden="true" strokeWidth={1.8} />
              <b>Passa para humanos</b>
              <p>Marca o cargo da equipe quando não sabe. Tem anti-spam e nunca marca @everyone.</p>
            </RevealItem>
            <RevealItem as="li">
              <PackagePlus className="ic" aria-hidden="true" strokeWidth={1.8} />
              <b>Cria produtos e resume a semana</b>
              <p>Escreva “pack de texturas 4k, 35 reais” e ela monta o anúncio. Toda semana, um resumo das vendas.</p>
            </RevealItem>
          </RevealGroup>
        </div>

        <Reveal className="lp-lia">
          <LiaAvatar size={64} mood="idle" />
          <div>
            <h3>E quem ajuda você é a Lia</h3>
            <p>A assistente da dashboard explica o passo a passo e abre a tela certa. Em todos os planos, inclusive no grátis.</p>
          </div>
          <a className="btn btn-ghost" href="/lia">Conhecer a Lia<ArrowRight className="ic arr" aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  )
}
