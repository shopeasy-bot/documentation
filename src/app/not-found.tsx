import { SiteShell } from "@/components/site/site-shell"
import { Icon } from "@/components/site/icon"

export default function NotFound() {
  return (
    <SiteShell>
      <main className="center-stage">
        <div className="wrap">
          <p className="cond num notfound-code">404</p>
          <h1 className="display">Esta página não existe.</h1>
          <p className="lead">O endereço pode ter mudado ou estar digitado errado. Comece pela página inicial ou procure na documentação.</p>
          <div className="hero-actions">
            <a className="btn btn-ink btn-lg" href="/">Voltar ao início</a>
            <a className="link" href="/docs"><Icon name="book" />Abrir a documentação</a>
          </div>
        </div>
      </main>
    </SiteShell>
  )
}
