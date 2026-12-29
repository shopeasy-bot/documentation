/* eslint-disable @next/next/no-img-element */
import { ArrowRight, BadgeCheck, Bot, ChartColumn, Megaphone, PackageCheck, Repeat, ShieldCheck, Tags, Ticket, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { RevealGroup, RevealItem } from "../motion"
import { SectionHead } from "../section-head"

/** Célula da grade: ícone + título + frase, com uma prévia pequena do recurso funcionando. */
function Cell({ icon: I, title, text, cmd, className, children }: { icon: LucideIcon; title: string; text: string; cmd?: string; className?: string; children?: ReactNode }) {
  return (
    <RevealItem as="article" className={`lp-cell${className ? ` ${className}` : ""}`}>
      <header>
        <h3><I className="ic" aria-hidden="true" strokeWidth={1.8} />{title}</h3>
        <p>{text}</p>
      </header>
      {children ? <div className="lp-cell-viz" aria-hidden="true">{children}</div> : null}
      {cmd ? <code className="lp-cmd">{cmd}</code> : null}
    </RevealItem>
  )
}

/** Home — recursos: tudo que roda no mesmo bot, em uma grade com divisórias finas. */
export function FeaturesSection() {
  return (
    <section className="lp-feat" id="recursos" aria-labelledby="feat-title">
      <div className="wrap">
        <SectionHead id="feat-title" title={<>Um bot no lugar<br /> de cinco.</>}
          text="Vendas, atendimento, automações e segurança usando os mesmos produtos e clientes." />

        <RevealGroup className="lp-grid">
          <RevealItem as="article" className="lp-cell lp-cell-dash">
            <header>
              <h3><ChartColumn className="ic" aria-hidden="true" strokeWidth={1.8} />Dashboard no navegador</h3>
              <p>Vendas, produtos, pagamentos e marketplace com gráficos. Tudo o que dá para fazer no Discord, também pelo navegador e pelo celular.</p>
              <a className="lp-more" href="/login">Abrir a dashboard<ArrowRight className="ic" aria-hidden="true" /></a>
            </header>
            <div className="lp-dash-shot">
              <img src="/images/dashboard/visao-geral.png" alt="Visão geral da dashboard do ShopEasy com receita, vendas e gráfico dos últimos 30 dias" width="1366" height="820" loading="lazy" />
            </div>
          </RevealItem>

          <Cell icon={PackageCheck} title="Estoque automático" text="Cada venda tira um item e entrega sozinha." cmd="/produto">
            <div className="v-stock">
              <div><span>Pacote de texturas Pro</span><b className="num">14/20</b></div>
              <i style={{ "--w": "70%" } as React.CSSProperties} />
              <div><span>Skin pack Halloween</span><b className="num">3/10</b></div>
              <i style={{ "--w": "30%" } as React.CSSProperties} />
            </div>
          </Cell>

          <Cell icon={Tags} title="Cupons e descontos" text="Por código, por cargo ou no horário que você definir." cmd="/catalogo">
            <div className="v-coupons">
              <span><b>NATAL10</b>−10%</span>
              <span><b>@VIP</b>−15%</span>
              <span className="dim"><b>18h às 20h</b>−5%</span>
            </div>
          </Cell>

          <Cell icon={Ticket} title="Tickets" text="A equipe assume cada conversa. A IA responde até lá." cmd="/ticket">
            <ul className="v-rows">
              <li><i className="dot bot" />ticket-0193<em>IA respondendo</em></li>
              <li><i className="dot ok" />ticket-0192<em>rafa assumiu</em></li>
              <li><i className="dot" />ticket-0190<em>fechado</em></li>
            </ul>
          </Cell>

          <Cell icon={Repeat} title="Automações" text="Repostar painéis, limpar canais e avisar quando o estoque volta." cmd="/automacoes">
            <ol className="v-timeline">
              <li><b className="num">00:00</b>repostar #loja</li>
              <li className="on"><b className="num">09:00</b>limpar canal</li>
              <li><b>estoque</b>avisar clientes</li>
            </ol>
          </Cell>

          <Cell icon={Megaphone} title="Anúncios" text="Mensagens com botões e imagens para todo o servidor." cmd="/anunciar">
            <div className="v-announce">
              <p><b>Chegou estoque novo</b> do Pacote de texturas Pro.</p>
              <span>Comprar agora</span>
            </div>
          </Cell>

          <Cell icon={ShieldCheck} title="Segurança" text="Feito para lidar com dinheiro de verdade." cmd="/verificacao">
            <ul className="v-log">
              <li><i className="dot warn" />Conta nova bloqueada no carrinho</li>
              <li><i className="dot ok" />Preço recalculado na cobrança</li>
              <li><i className="dot ok" />Pagamento entrega uma vez só</li>
              <li><i className="dot ok" />Membros verificados voltam se o servidor cair</li>
            </ul>
          </Cell>

          <Cell icon={Bot} title="Bot com a sua marca" text="Nome, avatar e status da sua loja no plano Completo." cmd="/bot">
            <div className="v-bot">
              <span className="av"><svg aria-hidden="true"><use href="#logo" /></svg></span>
              <span><b>Pixel Store <em>APP</em></b><small><i className="dot ok" />Vendendo texturas 4K</small></span>
            </div>
          </Cell>

          <Cell icon={BadgeCheck} title="Clientes e relatórios" text="Histórico de cada cliente, ranking e relatório de vendas." cmd="/vendas">
            <div className="v-bars">
              {[38, 52, 44, 70, 58, 86, 74].map((h, i) => <i key={i} style={{ "--h": `${h}%` } as React.CSSProperties} />)}
            </div>
          </Cell>
        </RevealGroup>
      </div>
    </section>
  )
}
