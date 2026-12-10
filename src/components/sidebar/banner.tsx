import { FaYoutube } from "react-icons/fa"

export function SidebarBanner() {
  return (
    <a
      href="https://youtu.be/-bWY9WApNgU?si=A_PU75zHDMeZzykl"
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-4 flex items-center gap-3 rounded-xl border border-fd-border bg-fd-card p-3 transition-colors hover:border-fd-foreground/40"
    >
      <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-[#ff0033] text-white">
        <FaYoutube className="w-4 h-4" />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-semibold leading-tight text-fd-foreground">Tutorial no YouTube</span>
        <span className="mt-0.5 text-xs font-semibold text-fd-muted-foreground group-hover:underline">Assistir agora</span>
      </span>
    </a>
  )
}
