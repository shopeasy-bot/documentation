import type { Metadata } from "next";
import { PageHero } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Termos de Uso - ShopEasy",
  description: "Leia os termos de uso e políticas do ShopEasy. Saiba seus direitos e responsabilidades ao usar nossa plataforma.",
  openGraph: {
    title: "Termos de Uso - ShopEasy",
    description: "Leia os termos de uso e políticas do ShopEasy. Saiba seus direitos e responsabilidades ao usar nossa plataforma.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/terms`,
  },
  twitter: {
    title: "Termos de Uso - ShopEasy",
    description: "Leia os termos de uso e políticas do ShopEasy. Saiba seus direitos e responsabilidades ao usar nossa plataforma.",
  },
};

export default function TermsPage() {
  return (
    <main>
      <PageHero narrow title="Termos de Serviço" lead="As regras de uso do ShopEasy." />
      <section className="page">
        <div className="wrap">
          <article className="prose">
          <section>
            <h2
            >
              1. Termos de Serviço
            </h2>
            <p>
              Bem-vindo ao ShopEasy! Ao utilizar nossos serviços, você concorda
              em cumprir estes termos e condições de uso. Se não concordar com
              qualquer parte, não utilize nossos serviços.
            </p>
            <p>
              O ShopEasy é um bot de Discord que fornece{" "}
              <strong>
                uma ferramenta para automatizar e gerenciar lojas e transações
                em servidores
              </strong>
              . Nós{" "}
              <strong>
                não vendemos produtos nem participamos das transações
              </strong>{" "}
              realizadas pelos usuários. Cada usuário é{" "}
              <strong>totalmente responsável</strong> por seus
              próprios produtos, preços e conformidade legal.
            </p>
            <p>
              Reservamo-nos o direito de modificar estes Termos a qualquer
              momento. Quaisquer alterações serão publicadas nesta página, e o
              uso continuado dos serviços após tais modificações constitui sua
              aceitação.
            </p>
          </section>

          <section>
            <h2
            >
              2. Política de Privacidade
            </h2>
            <p>
              Os dados que tratamos, para que servem, com quem são
              compartilhados e por quanto tempo ficam guardados estão na{" "}
              <a href="/privacidade">Política de Privacidade</a>. Para apagar a
              sua conta, veja <a href="/excluir-conta">como excluir a conta e
              os dados</a>.
            </p>
          </section>

          <section>
            <h2
            >
              3. Responsabilidade do Usuário
            </h2>
            <p>
              O ShopEasy fornece apenas a ferramenta para vendas e automação.
              Todo conteúdo, produto ou transação realizada por usuários é de{" "}
              <strong>
                responsabilidade exclusiva do próprio usuário
              </strong>
              . Nós não nos responsabilizamos por disputas, ilegalidades ou
              problemas de transações.
            </p>
          </section>

          <section>
            <h2
            >
              4. Contato
            </h2>
            <p>
              Dúvidas sobre os Termos: fale com a equipe por um dos canais da
              página de <a href="/support">suporte</a>. Sobre os seus dados, use o
              contato da <a href="/privacidade">Política de Privacidade</a>.
            </p>
          </section>
      </article>
        </div>
      </section>
    </main>
  );
}
