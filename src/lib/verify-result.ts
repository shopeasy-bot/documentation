/** Resultado da verificação dos bots exclusivos (API: GET /guilds/:guildId/login/result/:ref). */
export const VERIFY_STATUSES = ["ok", "denied", "invalid_state", "not_configured", "unavailable", "exchange_failed"] as const;
export type VerifyStatus = (typeof VERIFY_STATUSES)[number];

/** Personalização da loja (dashboard › Verificação › Página). Campo nulo = padrão. */
export interface VerifyPageSettings {
  color: string | null;
  textColor: string | null;
  buttonColor: string | null;
  cardColor: string | null;
  backgroundColor: string | null;
  backgroundUrl: string | null;
  bannerUrl: string | null;
  title: string | null;
  message: string | null;
  buttonLabel: string | null;
  channelId: string | null;
  loader: "shopeasy" | "store" | "ring";
  watermark: "shopeasy" | "store" | "none";
  finish: "gradient" | "solid";
  corners: "round" | "soft" | "square";
  font: "archivo" | "nunito" | "lora" | "jetbrains";
  showBrand: boolean;
  showBanner: boolean;
  showSteps: boolean;
  showSummary: boolean;
  showEffects: boolean;
}

export const VERIFY_PAGE_DEFAULTS: VerifyPageSettings = {
  color: null,
  textColor: null,
  buttonColor: null,
  cardColor: null,
  backgroundColor: null,
  backgroundUrl: null,
  bannerUrl: null,
  title: null,
  message: null,
  buttonLabel: null,
  channelId: null,
  loader: "shopeasy",
  watermark: "shopeasy",
  finish: "gradient",
  corners: "round",
  font: "archivo",
  showBrand: true,
  showBanner: true,
  showSteps: true,
  showSummary: true,
  showEffects: true,
};

export interface VerifyResult {
  status: VerifyStatus;
  guild: { id: string; name: string; iconUrl: string | null; bannerUrl?: string | null } | null;
  /** Ausente = API anterior à personalização. */
  page?: VerifyPageSettings | null;
  user: { name: string; avatarUrl: string | null } | null;
  joined: boolean;
  roleGranted: boolean;
  retryUrl: string | null;
  at: string;
}

export function toVerifyStatus(value: unknown): VerifyStatus | null {
  return VERIFY_STATUSES.find((s) => s === value) ?? null;
}

/** `null` = o resultado venceu (15 min) ou a API não respondeu: a página segue só com o status, sem nomes. */
export async function getVerifyResult(guildId: unknown, ref: unknown): Promise<VerifyResult | null> {
  const api = process.env.API_URL?.replace(/\/+$/, "");
  if (!api || typeof guildId !== "string" || typeof ref !== "string") return null;
  if (!/^\d{15,22}$/.test(guildId) || !/^[\w-]{24}$/.test(ref)) return null;
  try {
    const res = await fetch(`${api}/guilds/${guildId}/login/result/${ref}`, { cache: "no-store", signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const data = (await res.json()) as VerifyResult;
    return toVerifyStatus(data?.status) ? data : null;
  } catch {
    return null;
  }
}
