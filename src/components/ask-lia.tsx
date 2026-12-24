import Link from "next/link"
import { LiaAvatar } from "@/components/site/lia-mark"

/** Dica da documentação: o que perguntar à Lia sobre o assunto da página. Uso em MDX: <AskLia question="Como crio um cupom?" />. */
export function AskLia({ question }: { question: string }) {
  return (
    <aside className="not-prose my-6 flex items-center gap-3 rounded-xl border bg-fd-card px-4 py-3" aria-label="Pergunte à Lia">
      <LiaAvatar size={36} />
      <p className="m-0 min-w-0 text-sm text-fd-muted-foreground">
        Está na dashboard? Pergunte à <Link href="/docs/lia" className="font-medium text-fd-foreground underline underline-offset-2">Lia</Link>:{" "}
        <q className="text-fd-foreground">{question}</q>
      </p>
    </aside>
  )
}
