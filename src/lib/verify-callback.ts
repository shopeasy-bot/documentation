/** APIs que podem receber a volta do Discord. Lista fechada: o `state` vem da URL e o `code` não pode ir a outro lugar. */
const API_HOSTS = ["api.shopeasy.site", "apidev.shopeasy.site"];

/**
 * Endereço da API para onde o membro segue. A API que abriu a autorização põe o próprio host no `state`
 * (`<host>~<aleatório>`); sem um host conhecido vai para a de produção, que mostra "link vencido".
 */
export function verifyCallbackTarget(query: URLSearchParams): string {
  const state = query.get("state") ?? "";
  const host = API_HOSTS.find((h) => state.startsWith(`${h}~`)) ?? API_HOSTS[0];
  const url = new URL(`https://${host}/verification/callback`);
  for (const key of ["code", "state", "error"]) {
    const value = query.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}
