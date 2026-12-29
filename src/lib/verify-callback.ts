/** APIs que podem receber a volta do Discord. Lista fechada: o `state` vem da URL e o `code` não pode ir a outro lugar. */
const API_HOSTS = ["api.shopeasy.site", "apidev.shopeasy.site"];

/** `<host da API>~<32 caracteres aleatórios>`, criado pela API (src/lib/oauthVerification.ts, verifyStateFor). */
const STATE = /^([a-z.]+)~[\w-]{32}$/;

/**
 * Endereço da API para onde o membro segue, ou `null` quando o `state` não é de uma API nossa: aí o `code` é
 * descartado e o membro vê "link vencido". Só repassa os campos do OAuth, com tamanho limitado.
 */
export function verifyCallbackTarget(query: URLSearchParams): string | null {
  const state = query.get("state") ?? "";
  const host = STATE.exec(state)?.[1];
  if (!host || !API_HOSTS.includes(host)) return null;

  const url = new URL(`https://${host}/verification/callback`);
  url.searchParams.set("state", state);
  const code = query.get("code");
  const error = query.get("error");
  if (error) url.searchParams.set("error", error.slice(0, 200));
  else if (code && code.length <= 512) url.searchParams.set("code", code);
  return url.toString();
}
