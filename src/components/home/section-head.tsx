import type { ReactNode } from "react"
import { Reveal } from "./motion"

/**
 * Cabeçalho das seções da home: título de no máximo duas linhas e uma frase de apoio.
 * "split" põe a frase à direita, alinhada pela base do título; "center" centraliza tudo.
 */
export function SectionHead({ id, title, text, layout = "split" }: { id: string; title: ReactNode; text?: ReactNode; layout?: "split" | "center" }) {
  return (
    <Reveal className={`lp-head lp-head-${layout}`}>
      <div>
        <h2 id={id} className="lp-h2">{title}</h2>
      </div>
      {text ? <p className="lp-sub">{text}</p> : null}
    </Reveal>
  )
}
