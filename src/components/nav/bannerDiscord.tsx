import { FaDiscord } from "react-icons/fa";

export function BannerDiscordNav() {
  return (
    <a
      href="/discord"
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-full mt-4 rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors duration-200 hover:border-fd-foreground/40"
    >
      <div className="flex items-center gap-3">
        <FaDiscord size={18} className="text-[#5865f2] shrink-0" />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fd-foreground">Entrar no Discord</span>
          <span className="text-xs text-fd-muted-foreground leading-snug">Junte-se à nossa comunidade</span>
        </div>
      </div>
    </a>
  );
}
