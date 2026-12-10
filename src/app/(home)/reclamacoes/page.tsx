import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback-form";
import { PageHero } from "@/components/site/site-shell";
import { Icon } from "@/components/site/icon";

export const metadata: Metadata = {
  title: "Reclamações - ShopEasy",
  description: "Teve um problema com o ShopEasy? Conte pra gente e vamos resolver.",
  openGraph: {
    title: "Reclamações - ShopEasy",
    description: "Teve um problema com o ShopEasy? Conte pra gente e vamos resolver.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/reclamacoes`,
  },
};

export default function ReclamacoesPage() {
  return (
    <main>
      <PageHero
        narrow
        title="Algo não saiu como deveria?"
        lead="Conte com detalhes o que aconteceu. Toda reclamação é lida pela equipe e respondida o mais rápido possível."
      />
      <section className="page">
        <div className="wrap split">
          <div className="aside">
            <h2 className="section-title">Ajude a gente a resolver mais rápido</h2>
            <ul className="check-list">
              <li><Icon name="check" />Diga o servidor e o produto envolvidos.</li>
              <li><Icon name="check" />Informe a data e o valor da compra, se houver.</li>
              <li><Icon name="check" />Deixe um e-mail ou WhatsApp para receber a resposta.</li>
            </ul>
            <p className="notice">Problema com uma compra feita numa loja? A loja é responsável pelo produto. Use o botão <b>Denunciar</b> na mensagem da compra no Discord para avisar a equipe do ShopEasy.</p>
          </div>
          <FeedbackForm type="reclamacao" />
        </div>
      </section>
    </main>
  );
}
