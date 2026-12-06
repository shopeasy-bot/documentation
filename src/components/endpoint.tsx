import { cn } from "@/lib/cn";

const METHOD_STYLES: Record<string, string> = {
  GET: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  POST: "bg-green-500/15 text-green-400 border-green-500/30",
  PUT: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  PATCH: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  DELETE: "bg-red-500/15 text-red-400 border-red-500/30",
};

/** Linha "MÉTODO /rota" das páginas da API, com o escopo exigido quando houver. */
export function Endpoint({ method, path, scope }: { method: string; path: string; scope?: string }) {
  return (
    <div className="not-prose my-4 flex flex-wrap items-center gap-2 font-mono text-sm">
      <span className={cn("rounded border px-2 py-0.5 font-bold", METHOD_STYLES[method] ?? METHOD_STYLES.GET)}>
        {method}
      </span>
      <code className="break-all">{path}</code>
      {scope && (
        <span className="rounded border border-fd-border bg-fd-muted px-2 py-0.5 text-xs text-fd-muted-foreground">
          escopo <span className="text-fd-foreground">{scope}</span>
        </span>
      )}
    </div>
  );
}
