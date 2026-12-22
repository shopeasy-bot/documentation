import type { Metadata } from "next"
import { PageHero } from "@/components/site/site-shell"
import { CONTACT_EMAIL, DISCORD_SUPPORT_URL } from "@/lib/contacts"
import { dado, empresa } from "@/lib/empresa"
import { absoluteUrl } from "@/lib/site"

const title = "Excluir a conta do ShopEasy"
const description = "Como pedir a exclusão da sua conta do ShopEasy e dos seus dados, pelo aplicativo ou sem ele, e o que é apagado."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/excluir-conta") },
  openGraph: { title, description, url: absoluteUrl("/excluir-conta") },
}

const DASHBOARD_SUPPORT_URL = "https://dash.shopeasy.site/dashboard/account/support/new"

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Excluir minha conta do ShopEasy")}&body=${encodeURIComponent(
  "Quero excluir a minha conta do ShopEasy e os meus dados pessoais.\n\nMeu ID ou nome de usuário do Discord: \nE-mail da conta, se houver: \n",
)}`

export default function DeleteAccountPage() {
  return (
    <main>
      <PageHero
        narrow
        title={title}
        lead="Vale para o aplicativo ShopEasy, o painel e o bot. Você não precisa ter o aplicativo instalado para pedir."
      >
        <div className="hero-actions">
          <a className="btn btn-ink btn-lg" href={mailto}>Pedir por e-mail</a>
          <a className="btn btn-ghost btn-lg" href="#pelo-aplicativo">Pedir pelo aplicativo</a>
        </div>
      </PageHero>
      <section className="page">
        <div className="wrap">
          <article className="prose">
            <h2 id="pelo-aplicativo">Pelo aplicativo</h2>
            <ol>
              <li>Abra o ShopEasy e entre na sua conta.</li>
              <li>Vá em <strong>Conta › Preferências</strong>.</li>
              <li>Em <strong>Privacidade e conta</strong>, toque em <strong>Excluir minha conta</strong> e confirme.</li>
            </ol>
            <p>O pedido vira um chamado para a nossa equipe, e você acompanha a resposta em Conta › Chamados.</p>

            <h2 id="sem-o-aplicativo">Sem o aplicativo</h2>
            <ul>
              <li><strong>E-mail:</strong> escreva para <a href={mailto}>{CONTACT_EMAIL}</a>, de preferência pelo e-mail da conta, com o seu ID ou nome de usuário do Discord.</li>
              <li><strong>Painel:</strong> <a href={DASHBOARD_SUPPORT_URL}>abra um chamado no navegador</a> e peça a exclusão da conta.</li>
              <li><strong>Discord:</strong> abra um ticket no <a href={DISCORD_SUPPORT_URL}>servidor de suporte</a>.</li>
            </ul>
            <p>Podemos pedir uma confirmação de que a conta é sua. Nunca pediremos a sua senha nem um código de acesso.</p>

            <h2 id="antes">Antes de pedir</h2>
            <ul>
              <li>Saque o saldo da carteira: sem o cadastro do titular, não há como sacar depois.</li>
              <li>Desligue a renovação dos planos das suas lojas.</li>
              <li>Se você é dono de uma loja, diga se ela também deve ser apagada ou quem vai continuar com ela.</li>
            </ul>

            <h2 id="apagado">O que é apagado</h2>
            <ul>
              <li>a sua conta: ID do Discord, e-mail, preferências e a autorização de acesso ao Discord;</li>
              <li>os aparelhos e navegadores que recebem alertas;</li>
              <li>o cadastro da carteira (CPF, nome e celular), se ela nunca foi ativada nem teve saque;</li>
              <li>os dados da sua loja, se você pedir.</li>
            </ul>
            <p>O pedido é concluído em até {dado(empresa.prazoExclusao)}. Depois disso, não dá para desfazer.</p>

            <h2 id="mantido">O que pode ser mantido, e por quê</h2>
            <ul>
              <li><strong>Titular de carteira ativada ou com saques:</strong> CPF, nome e celular ficam guardados, cifrados, por 5 anos após o encerramento, para cumprir a lei e prevenir fraude. A carteira fica encerrada e não pode ser usada.</li>
              <li><strong>Compras, vendas, pagamentos e saques:</strong> {dado(empresa.guarda.comprasEVendas)}. A loja também precisa deles para atender e provar as vendas que fez.</li>
              <li><strong>Provas de aceite e registros de segurança da carteira:</strong> só códigos e datas, sem CPF, nome nem celular.</li>
            </ul>
            <p>
              Mensagens publicadas em servidores do Discord ficam sob o controle do Discord e dos donos dos servidores. Dados já enviados a um meio de pagamento
              seguem as regras dele. Excluir a conta do ShopEasy não exclui a sua conta do Discord.
            </p>

            <h2 id="sem-excluir">Apagar só uma parte</h2>
            <p>
              Você pode pedir a eliminação apenas do cadastro da carteira ou de outros dados, sem encerrar a conta, pelos mesmos canais. Todos os prazos estão na{" "}
              <a href="/privacidade#guarda">Política de Privacidade</a>.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
