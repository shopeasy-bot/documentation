import type { Metadata } from "next"
import { PageHero } from "@/components/site/site-shell"
import { CONTACT_EMAIL } from "@/lib/contacts"
import { dado, dataPorExtenso, empresa } from "@/lib/empresa"
import { absoluteUrl } from "@/lib/site"

const title = "Política de Privacidade"
const description = "Quais dados o ShopEasy trata no aplicativo, no painel, no site e no bot do Discord, para que servem, com quem são compartilhados e como excluir."

export const metadata: Metadata = {
  title: { absolute: `${title} | ShopEasy` },
  description,
  alternates: { canonical: absoluteUrl("/privacidade") },
  openGraph: { title: `${title} | ShopEasy`, description, url: absoluteUrl("/privacidade") },
}

export default function PrivacyPage() {
  const { guarda, textos } = empresa
  return (
    <main>
      <PageHero narrow title={title} lead="Vale para o aplicativo ShopEasy, o painel, o site e o bot para Discord." />
      <section className="page">
        <div className="wrap">
          <article className="prose">
            <p>Última atualização: {dataPorExtenso(empresa.politicaPublicadaEm)}.</p>

            <h2 id="responsavel">1. Quem é responsável</h2>
            <p>
              O ShopEasy é oferecido por <strong>{dado(empresa.razaoSocial)}</strong>, CNPJ {dado(empresa.cnpj)}, com endereço em {dado(empresa.endereco)}.
            </p>
            <p>
              Contato sobre dados pessoais: {dado(empresa.encarregado)}, pelo e-mail <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
            <p>Quando uma loja vende com o ShopEasy, é ela que escolhe o que vende e como atende. {dado(textos.papelDaLojaEDoShopEasy)}</p>

            <h2 id="dados">2. Dados que tratamos</h2>
            <h3>Conta</h3>
            <p>
              ID, nome e imagem do seu perfil do Discord e a lista de servidores de que você participa, para mostrar os que você administra. O e-mail, quando
              você entra pelo site ou o informa em Preferências. Guardamos também a autorização que o Discord nos dá para fazer essas consultas. Nunca
              recebemos a sua senha do Discord.
            </p>
            <h3>Loja</h3>
            <p>
              Produtos, estoque, preços, textos, imagens, catálogos, cupons, canais, equipe e configurações. Se você conectar um meio de pagamento, as
              credenciais dele e a sua chave Pix. Se conectar outro serviço para confirmar pagamentos ou entregar itens, o acesso que você nos der a ele.
            </p>
            <h3>Compras e vendas</h3>
            <p>
              Itens, valores, situação do pagamento, entrega e reembolsos, com o ID do Discord de quem comprou. Em alguns produtos de jogos, o nome ou o ID
              da conta do jogo que receberá o item.
            </p>
            <h3>Carteira, se você ativar</h3>
            <p>
              CPF, nome completo e celular do titular, aceite dos termos, saldo e histórico de saques. A chave Pix do saque é usada para enviar o pedido;
              guardamos só o tipo dela.
            </p>
            <h3>Alertas, se você ativar</h3>
            <p>
              O endereço de entrega de notificações do aparelho ou navegador, as chaves que cifram o aviso e a identificação do aplicativo ou navegador. Para
              avisos no WhatsApp, o número que pediu para recebê-los.
            </p>
            <h3>Atendimento e denúncias</h3>
            <p>
              Mensagens, imagens que você anexar e os dados da compra envolvida. Se você falar conosco pelo chat do site com a conta conectada, o chat recebe
              o seu nome, imagem, e-mail e ID do Discord.
            </p>
            <h3>Inteligência artificial</h3>
            <p>
              Quando a loja ativa a IA de atendimento, os textos cadastrados por ela, os produtos e as mensagens enviadas à IA são processados para gerar a
              resposta. Produtos enviados ao marketplace passam por uma análise automática de textos e imagens. A IA também ajuda no atendimento da nossa equipe.
            </p>
            <h3>Segurança e funcionamento</h3>
            <p>
              Registro de alterações feitas no painel, registros de erro e endereço IP, usado para limitar tentativas e investigar acessos recusados. O site
              também mede as páginas visitadas.
            </p>
            <h3 id="aplicativo">No aplicativo</h3>
            <p>
              O aplicativo não acessa localização, contatos, microfone nem a lista de aplicativos instalados, não usa identificador de publicidade e não tem
              anúncios. Só recebe as imagens que você escolher enviar. No aparelho ficam a sua sessão, em um cofre protegido pelo sistema, e preferências como
              o tema.
            </p>

            <h2 id="uso">3. Para que usamos</h2>
            <ul>
              <li>criar e manter a sua conta e permitir o acesso;</li>
              <li>operar a loja, registrar vendas e entregar os produtos;</li>
              <li>mostrar o saldo, conferir quem é o titular e encaminhar saques;</li>
              <li>enviar os alertas que você ativou e responder ao atendimento;</li>
              <li>avisar sobre o plano da sua loja e enviar ofertas do ShopEasy;</li>
              <li>prevenir fraude e abuso, corrigir falhas e proteger o serviço;</li>
              <li>cumprir obrigações legais.</li>
            </ul>
            <p>
              As ofertas podem chegar por mensagem no Discord, por e-mail ou no painel. Para parar de recebê-las, responda ao e-mail ou escreva para{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
            <p>
              Tratamos os dados para cumprir o contrato com você, para cumprir a lei, pelo interesse legítimo na segurança, na prevenção de fraude e na
              divulgação do próprio serviço e, quando necessário, com o seu consentimento.
            </p>

            <h2 id="compartilhamento">4. Com quem compartilhamos</h2>
            <p>Não vendemos os seus dados. Eles são compartilhados com:</p>
            <ul>
              <li><strong>Meios de pagamento:</strong> os dados da cobrança. Na carteira, o parceiro que você escolher também recebe o seu ID do Discord, os valores e, para o saque, o CPF e, se ele exigir, o nome do titular. Isso só acontece depois que você confirma o aviso daquele parceiro. Cada um tem a própria política.</li>
              <li><strong>Discord:</strong> o que o bot publica ou faz nos servidores a pedido da loja.</li>
              <li><strong>Loja em que você compra:</strong> o seu ID e nome do Discord e os dados da compra. A loja pode conectar outros sistemas para receber as vendas dela.</li>
              <li><strong>Fornecedores de entrega:</strong> os dados da conta do jogo, quando a loja usa um fornecedor para entregar o item.</li>
              <li><strong>Prestadores de serviço:</strong> Square Cloud (hospedagem, arquivos e IA), Resend (envio de e-mails), OpenAI (análise de imagens do marketplace), Crisp (chat do site), Vercel (medição de visitas do site), Google, Apple e outros serviços de notificação do seu navegador (entrega dos alertas) e WhatsApp (avisos e atendimento).</li>
              <li><strong>Autoridades:</strong> quando a lei exigir.</li>
            </ul>
            <p>{dado(textos.dadosForaDoBrasil)}</p>

            <h2 id="seguranca">5. Segurança</h2>
            <p>
              Os dados trafegam por conexão criptografada. O e-mail, a autorização do Discord, as credenciais de pagamento e os dados do titular da carteira são
              guardados cifrados. O CPF nunca aparece inteiro na tela, nem para a nossa equipe. A sessão vale por até 7 dias e é encerrada quando você sai. Nenhum
              sistema é totalmente imune: se houver um incidente que possa causar risco a você, avisaremos como a lei determina.
            </p>

            <h2 id="guarda">6. Por quanto tempo guardamos</h2>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead><tr><th scope="col">Dado</th><th scope="col">Prazo</th></tr></thead>
                <tbody>
                  <tr><td>Conta, loja e preferências</td><td>Enquanto a conta existir. Depois do pedido, a exclusão é concluída em até {dado(empresa.prazoExclusao)}</td></tr>
                  <tr><td>Compras, vendas e pagamentos</td><td>{dado(guarda.comprasEVendas)}</td></tr>
                  <tr><td>Cadastro da carteira nunca usado</td><td>1 ano sem uso</td></tr>
                  <tr><td>Cadastro da carteira recusado</td><td>180 dias, ou 5 anos em caso de fraude</td></tr>
                  <tr><td>Titular de carteira ativada ou com saques</td><td>5 anos após o encerramento</td></tr>
                  <tr><td>Imagens anexadas a chamados</td><td>1 ano</td></tr>
                  <tr><td>Mensagens de atendimento</td><td>{dado(guarda.atendimento)}</td></tr>
                  <tr><td>Alertas do aparelho</td><td>Até você desligar ou o endereço deixar de funcionar</td></tr>
                  <tr><td>Registros de segurança e IP</td><td>{dado(guarda.seguranca)}</td></tr>
                  <tr><td>Cópias de segurança</td><td>{dado(guarda.copiasDeSeguranca)}</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="exclusao">7. Como excluir a conta e os dados</h2>
            <p>
              No aplicativo, abra Conta › Preferências › Privacidade e conta › <strong>Excluir minha conta</strong>. Sem o aplicativo, siga a página{" "}
              <a href="/excluir-conta">Excluir a conta do ShopEasy</a>, que também explica o que é apagado e o que precisa ser guardado.
            </p>

            <h2 id="direitos">8. Seus direitos</h2>
            <p>
              Pela Lei Geral de Proteção de Dados, você pode confirmar se tratamos os seus dados, acessar, corrigir, pedir a eliminação ou a portabilidade, saber
              com quem compartilhamos, retirar o consentimento e se opor a um tratamento. Escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ou
              abra um chamado no aplicativo ou no painel. Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).
            </p>

            <h2 id="idade">9. Idade</h2>
            <p>O aplicativo é destinado a maiores de 18 anos. {dado(textos.idadeMinima)}</p>

            <h2 id="mudancas">10. Mudanças</h2>
            <p>As mudanças são publicadas nesta página, com a nova data. Quando os termos da carteira mudam, pedimos um novo aceite antes do próximo saque.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
