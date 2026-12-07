import { cn } from "@/lib/cn";
import { KeyRound, Globe } from "lucide-react";

const METHOD_STYLES: Record<string, { pill: string; accent: string }> = {
  GET: { pill: "bg-blue-500/15 text-blue-400 border-blue-500/30", accent: "before:bg-blue-500" },
  POST: { pill: "bg-green-500/15 text-green-400 border-green-500/30", accent: "before:bg-green-500" },
  PUT: { pill: "bg-orange-500/15 text-orange-400 border-orange-500/30", accent: "before:bg-orange-500" },
  PATCH: { pill: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30", accent: "before:bg-yellow-500" },
  DELETE: { pill: "bg-red-500/15 text-red-400 border-red-500/30", accent: "before:bg-red-500" },
};

/** Destaca os parâmetros `{assim}` da rota. */
function PathWithParams({ path }: { path: string }) {
  return (
    <>
      {path.split(/(\{[^}]+\})/g).map((part, i) =>
        part.startsWith("{") ? (
          <span key={i} className="font-semibold text-emerald-400">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** Cartão "MÉTODO /rota" das páginas da API, com o escopo exigido (ou "sem chave"). */
export function Endpoint({ method, path, scope }: { method: string; path: string; scope?: string }) {
  const style = METHOD_STYLES[method] ?? METHOD_STYLES.GET;
  return (
    <div
      className={cn(
        "not-prose relative my-4 flex flex-wrap items-center gap-x-3 gap-y-2 overflow-hidden rounded-xl border border-fd-border bg-fd-card py-3 pl-5 pr-3 font-mono text-sm shadow-sm",
        "before:absolute before:inset-y-0 before:left-0 before:w-1",
        style.accent,
      )}
    >
      <span className={cn("rounded-md border px-2 py-0.5 text-xs font-bold tracking-wide", style.pill)}>{method}</span>
      <code className="min-w-0 flex-1 break-all text-fd-foreground">
        <PathWithParams path={path} />
      </code>
      {scope ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-muted/60 px-2.5 py-0.5 text-xs text-fd-muted-foreground">
          <KeyRound className="size-3" />
          <span className="text-fd-foreground">{scope}</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-400">
          <Globe className="size-3" />
          sem chave
        </span>
      )}
    </div>
  );
}
