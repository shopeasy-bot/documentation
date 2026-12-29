/** URL pública do site, sem barra no final. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://shopeasy.site").replace(/\/+$/, "");

export const siteName = "ShopEasy";

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteUrl}/`).toString();
}

/** Dashboard: em produção o padrão; no `npm run dev:local`, a local. */
export const dashboardUrl = (process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dash.shopeasy.site").replace(/\/+$/, "");
