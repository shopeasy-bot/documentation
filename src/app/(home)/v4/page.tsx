import { MysteryCard } from "@/components/v4/mystery";
import { ProductShot } from "@/components/v4/product-shot";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/site/icon";

const title = "ShopEasy v4";
const description = "Sua loja no Discord, no navegador e no celular. Conheça o que vem na versão 4, que chega em novembro.";

export const metadata: Metadata = {
  title: `${title} - ShopEasy`,
  description,
  alternates: { canonical: "/v4" },
  openGraph: { title, description, url: `${process.env.NEXT_PUBLIC_SITE_URL}/v4` },
  twitter: { title, description },
};

function Tile({ icon, label, title, text, children, wide }: { icon: IconName; label: string; title: string; text: string; children?: ReactNode; wide?: boolean }) {
  return (
    <article className={wide ? "v4-tile wide" : "v4-tile"}>
      <span className="v4-label"><Icon name={icon} />{label}</span>
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      {children}
    </article>
  );
}

export default function V4Page() {
  return (
    <main>
      <section className="page-hero v4-hero">
        <div className="wrap">
          <p className="kicker exclusive-kicker"><Icon name="calendar" />Chega em novembro de 2026</p>
          <h1 className="display">ShopEasy <span className="cond">v4</span></h1>
          <p className="lead">Sua loja em todo lugar. Venda pelo bot, gerencie pelo navegador e acompanhe tudo pelo celular.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/invite">Adicionar o ShopEasy</a>
            <Link className="link" href="/docs/novidades">Ver todas as mudanças</Link>
          </div>
        </div>
      </section>

      <section className="v4-shot on-dark">
        <div className="wrap"><ProductShot /></div>
      </section>

      <section className="page" aria-labelledby="novidades">
        <div className="wrap">
          <h2 id="novidades" className="section-title">Três jeitos de cuidar da sua loja.</h2>
          <div className="v4-grid">
            <Tile icon="store" label="Dashboard" title="A loja inteira no navegador." text="Edite produtos, preços, estoque e imagens sem abrir o Discord. Vendas do dia e da semana na página inicial." wide>
              <ul className="v4-mini">
                {[
                  ["Nova página inicial", "Vendas, faturamento e mais vendidos."],
                  ["Produtos pelo navegador", "Título, preço, estoque e imagens."],
                  ["Exportação de vendas", "Planilha por período e produto."],
                ].map(([t, d]) => <li key={t}><b>{t}</b><span className="muted">{d}</span></li>)}
              </ul>
            </Tile>
            <Tile icon="bot" label="Bot" title="2x mais rápido." text="Os menus de /configuracoes e /produto configurar abrem e salvam na metade do tempo.">
              <p className="cond num v4-big">2x</p>
            </Tile>
            <Tile icon="phone" label="App mobile" title="Aprove PIX do sofá." text="Receba um aviso a cada venda e aprove pagamentos do PIX Manual direto pelo celular.">
              <div className="v4-approve">
                <span className="muted">PIX Manual, pedido #4821</span>
                <b className="num">R$ 19,90</b>
                <span className="v4-approve-btns"><span className="btn btn-mint">Aprovar</span><span className="btn btn-ghost">Recusar</span></span>
              </div>
            </Tile>
            <Tile icon="bot" label="Bot" title="O cliente sabe o que está pagando." text="Antes do pagamento, o carrinho mostra um resumo com produto, quantidade, cupom e valor final. E a equipe é avisada quando o estoque está acabando." wide>
              <div className="dc v4-summary">
                <div className="dc-container">
                  <h4>Resumo do pedido</h4>
                  <dl>
                    <dt>Conta Premium × 2</dt><dd>R$ 39,80</dd>
                    <dt>Cupom BEMVINDO</dt><dd className="v4-disc">− R$ 3,98</dd>
                    <dt><b>Total</b></dt><dd><b>R$ 35,82</b></dd>
                  </dl>
                </div>
              </div>
            </Tile>
          </div>
        </div>
      </section>

      <section className="v4-secret on-dark" aria-labelledby="confidencial">
        <div className="wrap">
          <div className="v4-secret-head">
            <h2 id="confidencial" className="section-title">Ainda não podemos contar.</h2>
            <p>A v4 é só o começo. Cada arquivo abaixo será revelado na data marcada.</p>
          </div>
          <div className="v4-files">
            <MysteryCard code="Arquivo 01" platform="Bot" reveal="2026-12-07" hint="Uma nova forma de vender para quem ainda nem entrou no seu servidor." />
            <MysteryCard code="Arquivo 02" reveal="2026-12-21" />
            <MysteryCard code="Arquivo 03" platform="Dashboard" reveal="2027-01-11" hint="Relatórios que respondem antes de você perguntar." />
            <MysteryCard code="Arquivo 04" reveal="2027-01-25" />
            <MysteryCard code="Arquivo 05" platform="App mobile" reveal="2027-02-08" hint="O app vai ganhar algo que hoje só existe no Discord." />
            <MysteryCard code="Arquivo 06" period="2027" />
          </div>
        </div>
      </section>

      <section className="close">
        <div className="wrap">
          <h2 className="display">Chega em novembro.</h2>
          <div className="close-side">
            <p>No lançamento, quem usa o ShopEasy recebe a v4 automaticamente. Não precisa reinstalar nada.</p>
            <div className="hero-actions">
              <a className="btn btn-ink btn-lg" href="/invite">Adicionar o ShopEasy</a>
              <Link className="link" href="/plans">Conhecer os planos</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
