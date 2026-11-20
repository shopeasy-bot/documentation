/**
 * Vitrine "Quem vende com ShopEasy" da home. Lê as rotas públicas `/marketplace/*` da API
 * (as mesmas do site do marketplace) no servidor, com cache de 10 minutos.
 *
 * Variáveis (só servidor, nunca NEXT_PUBLIC_):
 * - MARKETPLACE_API_KEY: chave dedicada das rotas /marketplace da API. Sem ela, a seção
 *   mostra só os nichos estáticos e o convite para anunciar.
 * - MARKETPLACE_API_URL (opcional): base da API; padrão API_URL.
 * - MARKETPLACE_URL (opcional): site público do marketplace, para os links.
 *
 * Qualquer falha (sem chave, API fora, resposta estranha) devolve vazio: a home nunca quebra.
 */

export type StoreTrust = "new" | "active" | "trusted" | "top";

export interface ShowcaseStore {
  guildId: string;
  name: string;
  iconUrl: string | null;
  trust: StoreTrust;
  sales: string | null;
  listingCount: number;
}

export interface ShowcaseListing {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  price: number | null;
  originalPrice: number | null;
  discountPercent: number | null;
  inStock: boolean;
  store: { guildId: string; name: string | null };
}

export interface ShowcaseCategory {
  slug: string;
  label: string;
  count: number;
}

export interface Showcase {
  stores: ShowcaseStore[];
  listings: ShowcaseListing[];
  categories: ShowcaseCategory[];
}

export const MARKETPLACE_URL = (process.env.MARKETPLACE_URL || "https://marketplace.shopeasy.site").replace(/\/+$/, "");

const REVALIDATE = 600;
const TRUST = new Set<StoreTrust>(["new", "active", "trusted", "top"]);
const SNOWFLAKE = /^\d{17,20}$/;
const LISTING_ID = /^[A-Za-z0-9_-]{1,64}$/;

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function str(v: unknown, max = 200): string | null {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
}

function num(v: unknown): number | null {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : null;
}

/** Só https; ícone de servidor só do CDN do Discord. */
function httpsUrl(v: unknown, host?: string): string | null {
  if (typeof v !== "string" || v.length > 2048) return null;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:") return null;
    if (host && u.hostname !== host) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function salesLabel(v: unknown): string | null {
  return typeof v === "string" && /^\d{1,5}k?\+$/.test(v) ? v : null;
}

function parseStore(v: unknown): ShowcaseStore | null {
  if (!isObj(v) || typeof v.guildId !== "string" || !SNOWFLAKE.test(v.guildId)) return null;
  const name = str(v.name, 100);
  if (!name) return null; // loja sem nome não tem como aparecer na vitrine
  return {
    guildId: v.guildId,
    name,
    iconUrl: httpsUrl(v.iconUrl, "cdn.discordapp.com"),
    trust: TRUST.has(v.trust as StoreTrust) ? (v.trust as StoreTrust) : "new",
    sales: salesLabel(v.sales),
    listingCount: Math.floor(num(v.listingCount) ?? 0),
  };
}

function parseListing(v: unknown): ShowcaseListing | null {
  if (!isObj(v) || typeof v.id !== "string" || !LISTING_ID.test(v.id)) return null;
  const title = str(v.title, 120);
  const store = isObj(v.store) ? v.store : null;
  if (!title || !store || typeof store.guildId !== "string" || !SNOWFLAKE.test(store.guildId)) return null;
  return {
    id: v.id,
    title,
    thumbnailUrl: httpsUrl(v.thumbnailUrl),
    price: num(v.price),
    originalPrice: num(v.originalPrice),
    discountPercent: num(v.discountPercent),
    inStock: v.inStock === true,
    store: { guildId: store.guildId, name: str(store.name, 100) },
  };
}

async function get(path: string): Promise<unknown> {
  const key = process.env.MARKETPLACE_API_KEY;
  const base = (process.env.MARKETPLACE_API_URL || process.env.API_URL || "").replace(/\/+$/, "");
  if (!key || !base) return null;
  try {
    const res = await fetch(`${base}/marketplace${path}`, {
      headers: { accept: "application/json", authorization: `Bearer ${key}` },
      next: { revalidate: REVALIDATE, tags: ["home-showcase"] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getShowcase(): Promise<Showcase> {
  const [storesRes, listingsRes, categoriesRes] = await Promise.all([
    get("/stores?limit=16"),
    get("/listings?limit=8&sort=relevance"),
    get("/categories"),
  ]);

  const stores: ShowcaseStore[] = [];
  if (isObj(storesRes)) {
    const seen = new Set<string>();
    for (const raw of [
      ...(Array.isArray(storesRes.stores) ? storesRes.stores : []),
      ...(Array.isArray(storesRes.newcomers) ? storesRes.newcomers : []),
    ]) {
      const s = parseStore(raw);
      if (s && !seen.has(s.guildId)) {
        seen.add(s.guildId);
        stores.push(s);
      }
    }
  }

  const listings =
    isObj(listingsRes) && Array.isArray(listingsRes.listings)
      ? listingsRes.listings.flatMap((l) => parseListing(l) ?? []).slice(0, 8)
      : [];

  const categories =
    isObj(categoriesRes) && Array.isArray(categoriesRes.categories)
      ? categoriesRes.categories.flatMap((c): ShowcaseCategory[] => {
          if (!isObj(c) || c.parentSlug) return []; // só as principais
          const slug = str(c.slug, 64);
          const label = str(c.label, 64);
          const count = num(c.count) ?? 0;
          return slug && label && /^[a-z0-9-]+$/.test(slug) ? [{ slug, label, count }] : [];
        })
      : [];

  return { stores: stores.slice(0, 24), listings, categories };
}
