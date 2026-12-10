import type { Metadata } from "next";
import { Icon } from "@/components/site/icon";

export const metadata: Metadata = {
  title: "Em breve - ShopEasy",
  description: "Algo novo está chegando.",
  openGraph: {
    title: "Em breve - ShopEasy",
    description: "Algo novo está chegando.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/app`,
  },
  twitter: {
    title: "Em breve - ShopEasy",
    description: "Algo novo está chegando.",
  },
};

export default function AppPage() {
  return (
    <main className="center-stage">
      <div className="wrap">
        <span className="badge-ic"><Icon name="phone" /></span>
        <h1 className="display">Algo novo está chegando.</h1>
        <p className="lead">Esta página está sendo preparada. Enquanto isso, acompanhe suas vendas pela dashboard, que também funciona no celular.</p>
        <div className="hero-actions">
          <a className="btn btn-ink btn-lg" href="/login"><Icon name="login" />Entrar na dashboard</a>
          <a className="link" href="/">Voltar ao início</a>
        </div>
      </div>
    </main>
  );
}
