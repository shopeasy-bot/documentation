import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Entrar", description: "Entre com o Discord para abrir a dashboard da sua loja ShopEasy.", path: "/login", noindex: true });

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
