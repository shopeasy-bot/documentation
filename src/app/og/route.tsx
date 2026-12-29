import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

/**
 * Imagem de compartilhamento (Open Graph) de todas as páginas do site, no visual da home:
 * fundo grafite com brilho verde, logo, título da página e os selos "Bot grátis" e "0% de taxa nas vendas".
 * Uso: /og?title=Planos&description=...
 */
export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams
  const title = (params.get("title") || "Bot de vendas grátis para Discord").slice(0, 90)
  const description = (params.get("description") || "").slice(0, 160)

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px",
        backgroundColor: "#161719", color: "#f2f3f5", fontFamily: "sans-serif",
        backgroundImage: "radial-gradient(circle at 88% 8%, rgba(1,213,146,0.30), rgba(1,213,146,0) 45%)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="52" height="68" viewBox="400 215 1145 1500">
            <path fill="#01d592" d="M970 225 1535 550V770L1322 893 1295 868V685L970 497 680 665 1530 1150V1380L970 1705 405 1380V1175L615 1050 645 1075V1260L970 1447 1260 1280 410 790V550Z" />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>ShopEasy</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: title.length > 40 ? 64 : 80, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
          {description ? <div style={{ fontSize: 30, lineHeight: 1.4, color: "#a4a6ab", maxWidth: 980 }}>{description}</div> : null}
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Bot grátis", "0% de taxa nas vendas", "PIX, cartão e cripto"].map((t, i) => (
            <div key={t} style={{ display: "flex", padding: "12px 24px", borderRadius: 999, fontSize: 26, fontWeight: 600,
              backgroundColor: i < 2 ? "rgba(1,213,146,0.14)" : "rgba(255,255,255,0.06)", color: i < 2 ? "#4fe6b5" : "#c9cbd0",
              border: i < 2 ? "1px solid rgba(1,213,146,0.4)" : "1px solid rgba(255,255,255,0.12)" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  )
}
