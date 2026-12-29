import type { Metadata } from "next"
import { SiteSprite } from "@/components/site/sprite"
import { getVerifyResult, toVerifyStatus } from "@/lib/verify-result"
import { VerifyCard } from "./verify-card"

export const metadata: Metadata = {
  title: "Verificação",
  description: "Resultado da sua verificação no servidor.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
}

export default async function VerifiedPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  const result = await getVerifyResult(query.g, query.r)
  // Endereço aberto direto, sem status: trata como link vencido.
  const status = result?.status ?? toVerifyStatus(query.s) ?? "invalid_state"

  return (
    <>
      <SiteSprite />
      <VerifyCard status={status} result={result} />
    </>
  )
}
