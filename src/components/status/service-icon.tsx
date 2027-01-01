import { Icon } from "@/components/site/icon"
import type { ServiceInfo } from "@/lib/status"

export function ServiceIcon({ name }: { name: ServiceInfo["icon"] }) {
  if (name === "discord") return <svg className="ic" aria-hidden="true"><use href="#discord" /></svg>
  return <Icon name={name} />
}
