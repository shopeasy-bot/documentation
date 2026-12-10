import Link from "next/link"
import { Icon } from "@/components/site/icon"

// O link do APK abaixo é o mesmo que já estava publicado nesta página.
const APK_URL = "https://seu-link-do-apk.com/shopeasy.apk"

export default function InstallPage() {
  return (
    <main className="center-stage">
      <div className="wrap install">
        <div>
          <p className="kicker">Exclusivo do plano Completo</p>
          <h1 className="display">ShopEasy para Android.</h1>
          <p className="lead">Acompanhe a loja pelo celular, com o app oficial do ShopEasy.</p>
          <ul className="hero-points">
            <li><Icon name="phone" />Android</li>
            <li><Icon name="shield" />Seguro</li>
            <li><Icon name="zap" />Rápido</li>
          </ul>
          <div className="hero-actions">
            <Link className="btn btn-ink btn-lg" href={APK_URL} target="_blank"><Icon name="download" />Baixar para Android</Link>
            <span className="muted-ink">Versão 1.0.0, 12 MB</span>
          </div>
        </div>
      </div>
    </main>
  )
}
