import type { NextRequest } from "next/server"
import { verifyCallbackTarget } from "@/lib/verify-callback"

export const dynamic = "force-dynamic"

/** URL de redirect que o cliente cadastra no app da verificação (/verificacao). Repassa a volta do Discord à API. */
export function GET(request: NextRequest) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: verifyCallbackTarget(request.nextUrl.searchParams) ?? "/verified?s=invalid_state",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  })
}
