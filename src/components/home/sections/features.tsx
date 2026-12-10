/* eslint-disable @next/next/no-img-element */
/** Home — recursos em grade (bento): junta o que antes era ecossistema, dashboard e segurança. */
type Feature = { icon: string; title: string; text: string; cmd?: string }

const FEATURES: Feature[] = [
  { icon: "package-check", title: "Estoque automático", text: "Cada venda tira um item do estoque e entrega sozinha.", cmd: "/produto" },
  { icon: "ticket", title: "Tickets", text: "A equipe assume cada conversa. A IA responde até lá.", cmd: "/ticket" },
  { icon: "tags", title: "Cupons e descontos", text: "Por código, por cargo ou no horário que você definir.", cmd: "/catalogo" },
  { icon: "repeat", title: "Automações", text: "Repostar painéis, limpar canais e avisar quando o estoque volta.", cmd: "/automacoes" },
  { icon: "megaphone", title: "Anúncios", text: "Mensagens com botões e imagens para todo o servidor.", cmd: "/anunciar" },
  { icon: "bot", title: "Bot com a sua marca", text: "Nome, avatar e status da sua loja no plano Completo.", cmd: "/bot" },
  { icon: "chart-column", title: "Clientes e relatórios", text: "Histórico de cada cliente, ranking e relatório de vendas.", cmd: "/vendas" },
  { icon: "user-check", title: "Verificação de membros", text: "Membros verificados que voltam se o servidor cair.", cmd: "/verificacao" },
]

const SAFETY = [
  "Bloqueio de contas novas e cargo obrigatório para comprar",
  "Preço recalculado pelo ShopEasy na hora de cobrar",
  "Um pagamento nunca entrega o produto duas vezes",
  "Botão de denúncia depois de cada compra",
]

const Ic = ({ name }: { name: string }) => <svg className="ic" aria-hidden="true"><use href={`#i-${name}`} /></svg>

export function FeaturesSection() {
  return (
    <section className="feat" id="recursos" aria-labelledby="feat-title">
      <div className="wrap">
        <div className="feat-head">
          <h2 id="feat-title" className="h2">Um bot no lugar de cinco.</h2>
          <p className="lead">Vendas, atendimento, automações e segurança usando os mesmos produtos e clientes. Nada de juntar bots que não conversam entre si.</p>
        </div>

        <div className="bento">
          <article className="bx bx-dash">
            <div className="bx-copy">
              <span className="bx-kicker"><Ic name="chart-column" />Dashboard</span>
              <h3>Pelo Discord ou pelo navegador.</h3>
              <p>Vendas, produtos, pagamentos e marketplace com gráficos, também no celular.</p>
              <a className="link" href="/login">Abrir a dashboard</a>
            </div>
            <img src="/images/dashboard/visao-geral.png" alt="Visão geral da dashboard do ShopEasy com receita, vendas e gráfico dos últimos 30 dias" width="1366" height="820" loading="lazy" />
          </article>

          {FEATURES.map((f) => (
            <article key={f.title} className="bx">
              <span className="bx-ic"><Ic name={f.icon} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.cmd ? <code className="bx-cmd">{f.cmd}</code> : null}
            </article>
          ))}

          <article className="bx bx-safe">
            <span className="bx-kicker"><Ic name="shield-check" />Segurança</span>
            <h3>Feito para lidar com dinheiro de verdade.</h3>
            <ul>
              {SAFETY.map((s) => <li key={s}><Ic name="circle-check" />{s}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
