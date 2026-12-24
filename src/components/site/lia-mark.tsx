/* eslint-disable @next/next/no-img-element */
import type { SVGProps } from "react"

/**
 * Marca da Lia, a mesma da dashboard (dashboard/src/components/assistant/lia-mark.tsx): etiqueta de loja
 * pendurada pelo cordão, piscando. Uma cor só (`currentColor`); rosto e furo são vazados.
 */
export function LiaGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="14 -16 500 500" fill="currentColor" aria-hidden="true" {...props}>
      <g transform="rotate(-10 256 280)">
        <path
          fillRule="evenodd"
          d="M197.3 103.1A28 28 0 0 1 218 94H294A28 28 0 0 1 314.7 103.1L396.7 193.1A28 28 0 0 1 404 212V430A28 28 0 0 1 376 458H136A28 28 0 0 1 108 430V212A28 28 0 0 1 115.3 193.1ZM256 134a27 27 0 1 0 0 54 27 27 0 0 0 0-54ZM164 286a30 30 0 0 1 60 0v62a30 30 0 0 1-60 0ZM262 336a56 56 0 0 1 112 0 21 21 0 0 1-42 0 14 14 0 0 0-28 0 21 21 0 0 1-42 0Z"
        />
        <path d="M256 108C254 50 292 14 336 24S380 88 346 92" fill="none" stroke="currentColor" strokeWidth={36} strokeLinecap="round" />
      </g>
    </svg>
  )
}

const ART = { still: "/lia/avatar.svg", idle: "/lia/idle.svg", thinking: "/lia/thinking.svg" } as const

/** Rosto redondo da Lia. `idle` balança e pisca, `thinking` é a espera; o SVG para sozinho com movimento reduzido. */
export function LiaAvatar({ mood = "still", size = 40, className }: { mood?: keyof typeof ART; size?: number; className?: string }) {
  return <img src={ART[mood]} alt="" width={size} height={size} className={className} style={{ width: size, height: size, borderRadius: "50%", flex: "none" }} />
}
