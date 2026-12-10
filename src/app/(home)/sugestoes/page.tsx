import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback-form";
import { PageHero } from "@/components/site/site-shell";
import { Icon } from "@/components/site/icon";

export const metadata: Metadata = {
  title: "Sugestões - ShopEasy",
  description: "Tem uma ideia para o ShopEasy? Conte pra gente.",
  openGraph: {
    title: "Sugestões - ShopEasy",
    description: "Tem uma ideia para o ShopEasy? Conte pra gente.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/sugestoes`,
  },
};

export default function SugestoesPage() {
  return (
    <main>
      <PageHero
        narrow
        title="Tem uma ideia para o ShopEasy?"
        lead="Recursos, melhorias, integrações: queremos ouvir. As ideias que mais ajudam as lojas entram nas próximas atualizações."
      />
      <section className="page">
        <div className="wrap split">
          <div className="aside">
            <h2 className="section-title">O que torna uma sugestão boa</h2>
            <ul className="check-list">
              <li><Icon name="check" />O problema que ela resolve na sua loja.</li>
              <li><Icon name="check" />Como você imagina que funcionaria.</li>
              <li><Icon name="check" />Se é no bot, na dashboard ou no marketplace.</li>
            </ul>
          </div>
          <FeedbackForm type="sugestao" />
        </div>
      </section>
    </main>
  );
}
