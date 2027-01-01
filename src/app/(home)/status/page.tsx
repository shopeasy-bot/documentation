import type { Metadata } from "next"
import { StatusBoard } from "@/components/status/status-board"
import { pageMetadata } from "@/lib/seo"
import "@/styles/status.css"

export const metadata: Metadata = pageMetadata({ title: "Status", ogTitle: "O ShopEasy está no ar?", description: "Veja em tempo real se o bot, os bots exclusivos, a API, a dashboard, o marketplace e o armazenamento do ShopEasy estão no ar.", path: "/status" })

export default function StatusPage() {
  return <main><StatusBoard /></main>
}
