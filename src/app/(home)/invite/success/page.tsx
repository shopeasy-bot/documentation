import { Icon } from "@/components/site/icon";

export default function inviteSuccessPage() {
  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic"><Icon name="circle-check" /></span>
        <h1 className="display">Bot adicionado ao seu servidor.</h1>
        <p className="lead">
          Agora monte a loja no próprio Discord: <b>/pagamento configurar</b> para escolher como receber,{" "}
          <b>/produto criar</b> para o primeiro produto e <b>/painel</b> para publicar. Se tiver dúvida, o suporte ajuda.
        </p>
        <div className="hero-actions">
          <a className="btn btn-ink btn-lg" href="/docs"><Icon name="book" />Ler a documentação</a>
          <a className="link" href="/support">Falar com o suporte</a>
        </div>
      </div>
    </main>
  );
}
