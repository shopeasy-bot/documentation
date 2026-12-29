/** Cores da página /verified a partir das escolhas da loja. Espelhado em dashboard/src/lib/verify-theme.ts (prévia). */
export const VERIFY_BRAND = "#01d592";
export const VERIFY_CARD = "#1f2023";
export const VERIFY_BACKGROUND = "#161719";
const DARK = "#020b08";

const channels = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = channels(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Contraste WCAG entre duas cores (1 a 21). */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const mix = (hex: string, target: number, amount: number) =>
  `#${channels(hex)
    .map((v) => Math.round(v * (1 - amount) + target * amount).toString(16).padStart(2, "0"))
    .join("")}`;
const pick = (color: string | null | undefined, fallback: string) => (/^#[0-9a-f]{6}$/i.test(color ?? "") ? (color as string).toLowerCase() : fallback);
/** Texto sempre legível: escuro ou branco, o que contrastar mais. */
const on = (bg: string) => (bg === VERIFY_BRAND ? "#022016" : contrast(bg, DARK) >= contrast(bg, "#ffffff") ? DARK : "#ffffff");

export interface VerifyColors {
  color?: string | null;
  textColor?: string | null;
  buttonColor?: string | null;
  cardColor?: string | null;
  backgroundColor?: string | null;
}
export interface VerifyTheme {
  /** Cartão da conclusão e o texto sobre ele. */
  fill: string;
  onFill: string;
  /** Cartão do carregamento e dos erros. */
  card: string;
  onCard: string;
  /** `fill` ajustado para aparecer sobre `card`. */
  accent: string;
  onAccent: string;
  /** Botão na conclusão e nas outras telas. */
  button: string;
  onButton: string;
  cardButton: string;
  onCardButton: string;
  background: string;
  onBackground: string;
}

export function verifyTheme(colors: VerifyColors): VerifyTheme {
  const fill = pick(colors.color, VERIFY_BRAND);
  const card = pick(colors.cardColor, VERIFY_CARD);
  const background = pick(colors.backgroundColor, VERIFY_BACKGROUND);
  const onFill = pick(colors.textColor, on(fill));
  const onCard = on(card) === "#ffffff" ? "#f3f4f5" : "#17181a";
  // Cor principal igual à do cartão (branco no branco): a do botão assume, se aparecer.
  const custom = pick(colors.buttonColor, fill);
  let accent = contrast(fill, card) < 1.6 && contrast(custom, card) >= 2 ? custom : fill;
  for (let i = 0; i < 8 && contrast(accent, card) < 2; i++) accent = mix(accent, onCard === "#f3f4f5" ? 255 : 0, 0.2);
  const button = pick(colors.buttonColor, onFill);
  const cardButton = pick(colors.buttonColor, accent);
  return { fill, onFill, card, onCard, accent, onAccent: on(accent), button, onButton: on(button), cardButton, onCardButton: on(cardButton), background, onBackground: on(background) };
}
