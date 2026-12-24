import type { Metadata } from "next"
import { Icon } from "@/components/site/icon"
import { SiteSprite } from "@/components/site/sprite"
import { getVerifyResult, toVerifyStatus, type VerifyResult, type VerifyStatus } from "@/lib/verify-result"
import s from "./verificado.module.css"

export const metadata: Metadata = {
  title: "Verificação",
  description: "Resultado da sua verificação no servidor.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
}

const ERRORS: Record<Exclude<VerifyStatus, "ok">, { title: string; lead: string; next: string }> = {
  denied: {
    title: "Você cancelou a verificação.",
    lead: "Nada foi autorizado e a sua conta continua como estava.",
    next: "Para liberar o seu acesso, comece de novo e clique em Autorizar na tela do Discord.",
  },
  invalid_state: {
    title: "Este link já venceu.",
    lead: "Cada link serve uma vez só e dura 10 minutos.",
    next: "Volte ao servidor e clique em Verificar para abrir um link novo.",
  },
  exchange_failed: {
    title: "O Discord não confirmou.",
    lead: "A autorização chegou até nós, mas o Discord não concluiu o processo.",
    next: "Espere alguns instantes e tente de novo. Se continuar, avise a equipe do servidor.",
  },
  not_configured: {
    title: "A verificação ainda não está pronta.",
    lead: "Falta a equipe do servidor terminar a configuração.",
    next: "Avise a equipe do servidor. Não há nada para corrigir na sua conta.",
  },
  unavailable: {
    title: "A verificação está desligada.",
    lead: "A equipe do servidor desativou a verificação no momento.",
    next: "Avise a equipe do servidor. Não há nada para corrigir na sua conta.",
  },
}

const GRANTS = [
  { icon: "badge-check", title: "Ver o seu perfil", text: "Nome, foto e ID da conta. Sem e-mail e sem senha." },
  { icon: "store", title: "Ver a lista dos seus servidores", text: "Nome, ícone e se você é o dono. Suas mensagens não aparecem." },
  { icon: "users", title: "Adicionar você a servidores", text: "O servidor pode trazer você de volta ou levar para outro servidor dele." },
] as const

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(new Date(iso))

function Face({ src, name, square }: { src: string | null; name: string; square?: boolean }) {
  const className = square ? `${s.face} ${s.square}` : s.face
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img className={className} src={src} alt="" width={56} height={56} /> : <span className={className} aria-hidden="true">{[...name.trim()][0]?.toUpperCase() ?? "?"}</span>
}

function Receipt({ result }: { result: VerifyResult | null }) {
  const { guild = null, user = null } = result ?? {}
  return (
    <section className={s.slip} aria-label="Comprovante da verificação">
      <div className={s.paper}>
        {guild && user && (
          <div className={s.pair}>
            <Face src={user.avatarUrl} name={user.name} />
            <span className={s.link} aria-hidden="true"><Icon name="check" className={s.tick} /></span>
            <Face src={guild.iconUrl} name={guild.name} square />
          </div>
        )}
        {result && (
          <dl className={s.rows}>
            {user && <div><dt>Conta</dt><dd>{user.name}</dd></div>}
            {guild && <div><dt>Servidor</dt><dd>{guild.name}</dd></div>}
            {result.roleGranted && <div><dt>Cargo</dt><dd>Recebido</dd></div>}
            <div><dt>Data</dt><dd>{formatDate(result.at)}</dd></div>
          </dl>
        )}
        <h2 className={s.sub}>O que você autorizou</h2>
        <ul className={s.grants}>
          {GRANTS.map((g) => (
            <li key={g.title}><Icon name={g.icon} className={s.gi} /><p><b>{g.title}</b>{g.text}</p></li>
          ))}
        </ul>
        <p className={s.revoke}>
          Mudou de ideia? No Discord, abra <b>Configurações do usuário › Aplicativos autorizados</b> e remova o bot.
        </p>
      </div>
    </section>
  )
}

export default async function VerifiedPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  const result = await getVerifyResult(query.g, query.r)
  // Endereço aberto direto, sem status: trata como link vencido.
  const status = result?.status ?? toVerifyStatus(query.s) ?? "invalid_state"
  const guild = result?.guild ?? null
  const discordUrl = `https://discord.com/channels/${guild?.id ?? "@me"}`
  const error = status === "ok" ? null : ERRORS[status]

  return (
    <main className={error ? `${s.page} ${s.failed}` : s.page}>
      <SiteSprite />
      <div className={s.wrap}>
        <a className={s.brand} href="/" aria-label="ShopEasy, início"><svg aria-hidden="true"><use href="#logo" /></svg>ShopEasy</a>

        <div className={error ? s.single : s.grid}>
          <div className={s.copy}>
            {error && guild && <p className={s.where}><Face src={guild.iconUrl} name={guild.name} square />{guild.name}</p>}
            <h1>{error ? error.title : "Você está verificado."}</h1>
            <p className={s.lead}>
              {error ? error.lead : (
                <>
                  {guild ? <>Seu acesso a <b>{guild.name}</b> foi confirmado.</> : "Seu acesso ao servidor foi confirmado."}
                  {result?.roleGranted && " O cargo já está na sua conta."}
                  {" "}Pode voltar para o Discord.
                </>
              )}
            </p>
            {error && <p className={s.next}>{error.next}</p>}
            <div className={s.actions}>
              {error && result?.retryUrl && <a className={s.primary} href={result.retryUrl}>Verificar de novo</a>}
              <a className={error && result?.retryUrl ? s.secondary : s.primary} href={discordUrl}>
                <svg aria-hidden="true"><use href="#discord" /></svg>Voltar ao Discord
              </a>
            </div>
          </div>
          {!error && <Receipt result={result} />}
        </div>
      </div>
    </main>
  )
}
