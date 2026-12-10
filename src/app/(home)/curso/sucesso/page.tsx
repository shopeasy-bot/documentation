import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/site/icon";

export const metadata: Metadata = {
  title: "Pagamento confirmado - ShopEasy",
  description: "Seu pagamento foi confirmado e o acesso ao curso foi liberado.",
  robots: { index: false, follow: false },
};

export default function CursoSucessoPage() {
  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic"><Icon name="circle-check" /></span>
        <h1 className="display">Pagamento confirmado.</h1>
        <p className="lead">Seu acesso ao Curso de Vendas no Discord foi liberado. Em breve você recebe as informações para acessar o conteúdo.</p>
        <div className="hero-actions">
          <Link className="btn btn-ink btn-lg" href="/curso">Voltar para a página do curso</Link>
        </div>
      </div>
    </main>
  );
}
