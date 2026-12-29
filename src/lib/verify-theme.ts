/** Cores da página /verified a partir da cor da loja. Espelhado em dashboard/src/lib/verify-theme.ts (prévia). */
export const VERIFY_BRAND = "#01d592";
const DARK = "#020b08";

const channel = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => channel(Number.parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const mix = (hex: string, target: number, amount: number) =>
  `#${[1, 3, 5].map((i) => Math.round(Number.parseInt(hex.slice(i, i + 2), 16) * (1 - amount) + target * amount).toString(16).padStart(2, "0")).join("")}`;

export interface VerifyTheme {
  /** Cor da loja cheia: cartão da conclusão. */
  fill: string;
  /** Texto sobre `fill`. */
  onFill: string;
  /** A mesma cor sobre o cartão escuro, clareada quando some nele. */
  accent: string;
  onAccent: string;
}

/** Texto sempre legível: escuro ou branco, o que contrastar mais com a cor escolhida. */
export function verifyTheme(color: string | null | undefined): VerifyTheme {
  const fill = /^#[0-9a-f]{6}$/i.test(color ?? "") ? (color as string).toLowerCase() : VERIFY_BRAND;
  const on = (bg: string) => (bg === VERIFY_BRAND ? "#022016" : contrast(bg, DARK) >= contrast(bg, "#ffffff") ? DARK : "#ffffff");
  let accent = fill;
  for (let i = 0; i < 8 && contrast(accent, "#1f2023") < 3; i++) accent = mix(accent, 255, 0.2);
  return { fill, onFill: on(fill), accent, onAccent: on(accent) };
}
