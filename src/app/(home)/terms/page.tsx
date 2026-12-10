import { GridDecoration } from "@/components/decoration/Grid";
import { FlareDecoration } from "@/components/decoration/Flare";
import { cn } from "@/lib/cn";
import { Poppins } from "next/font/google";
import Link from "next/link";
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
      <PageHero narrow title="Termos de Serviço e Política de Privacidade" lead="As regras de uso do ShopEasy e como tratamos os seus dados." />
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
              A privacidade é importante. Esta política descreve como coletamos
              e usamos dados mínimos necessários para operar o ShopEasy.
            </p>
            <h3
            >
              2.1. Coleta de Dados
            </h3>
            <ul>
              <li>IDs de usuários e servidores Discord para operar o bot.</li>
              <li>
                Dados relacionados a transações dentro do servidor para
                gerenciar lojas automatizadas.
              </li>
              <li>
                Configurações específicas do servidor para personalização do
                bot.
              </li>
            </ul>
            <p>
              Não coletamos mensagens privadas, informações pessoais fora do
              contexto de IDs de Discord, ou dados desnecessários.
            </p>

            <h3
            >
              2.2. Uso de Dados
            </h3>
            <ul>
              <li>Manter e operar as funcionalidades do bot.</li>
              <li>Melhorar a experiência do usuário.</li>
              <li>Fornecer suporte técnico.</li>
              <li>Garantir segurança e integridade do serviço.</li>
            </ul>

            <h3
            >
              2.3. Compartilhamento de Dados
            </h3>
            <p>
              Não vendemos ou compartilhamos dados com terceiros, exceto quando
              exigido por lei ou para proteger nossos direitos. Apenas pessoal
              autorizado acessa os dados para manutenção e desenvolvimento.
            </p>

            <h3
            >
              2.4. Seus Direitos
            </h3>
            <p>
              Você pode solicitar acesso, correção ou exclusão dos seus dados
              armazenados pelo ShopEasy através do nosso suporte no Discord.
            </p>

            <h3
            >
              2.5. Alterações
            </h3>
            <p>
              Atualizaremos esta política periodicamente. Revisões importantes
              serão publicadas nesta página.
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
              Para dúvidas sobre Termos ou Política de Privacidade, entre em
              contato via nosso servidor de suporte no Discord.
            </p>
          </section>
      </article>
        </div>
      </section>
    </main>
  );
}
