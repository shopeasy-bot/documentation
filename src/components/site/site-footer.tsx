import Link from "next/link"
import { FOOTER_GROUPS } from "./nav-data"

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-brand">
          <Link className="brand" href="/"><svg aria-hidden="true" style={{ color: "var(--mint-deep)" }}><use href="#logo" /></svg>ShopEasy</Link>
          <p>Vendas, pagamentos, atendimento e marketplace para comunidades do Discord.</p>
        </div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h3>{g.title}</h3>
            <ul>{g.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        ))}
        <div className="foot-legal"><span>© {new Date().getFullYear()} ShopEasy</span><span>O ShopEasy não é afiliado ao Discord Inc.</span></div>
      </div>
    </footer>
  )
}
