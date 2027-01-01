import {
  Activity, ArrowRight, BadgeCheck, Blocks, LayoutDashboard, BadgePercent, Bell, Bot, BookOpen, CalendarClock, Check, ChevronDown, CircleAlert, CircleCheck,
  Clock, Copy, CreditCard, Database, Download, ExternalLink, FileText, Gift, GraduationCap, HandCoins, HardDrive, Headset, Image, Info, Layers, Lightbulb,
  Loader, Lock, LogIn, Mail, MessageCircle, MessageSquareText, Package, PackageCheck, Play, QrCode, Rocket, Search,
  Send, ShieldCheck, Smartphone, Sparkles, Star, Store, Ticket, TriangleAlert, Users, Wallet, X, Zap,
  type LucideIcon,
} from "lucide-react"
import type { ComponentType, SVGProps } from "react"
import { LiaGlyph } from "./lia-mark"

/** Ícones Lucide usados nas páginas do site, com o traço do mockup aprovado. */
const ICONS = {
  activity: Activity, database: Database, drive: HardDrive, image: Image, layers: Layers, "arrow-right": ArrowRight, blocks: Blocks, dashboard: LayoutDashboard, "badge-check": BadgeCheck, "badge-percent": BadgePercent, bell: Bell, bot: Bot, book: BookOpen,
  calendar: CalendarClock, check: Check, "chevron-down": ChevronDown, alert: CircleAlert, "circle-check": CircleCheck,
  clock: Clock, copy: Copy, card: CreditCard, download: Download, external: ExternalLink, file: FileText, gift: Gift,
  course: GraduationCap, coins: HandCoins, headset: Headset, info: Info, idea: Lightbulb, loader: Loader, lock: Lock,
  login: LogIn, mail: Mail, chat: MessageCircle, message: MessageSquareText, package: Package, "package-check": PackageCheck,
  play: Play, qr: QrCode, rocket: Rocket, search: Search, send: Send, shield: ShieldCheck, phone: Smartphone,
  sparkles: Sparkles, star: Star, store: Store, ticket: Ticket, warning: TriangleAlert, users: Users, wallet: Wallet,
  x: X, zap: Zap, lia: LiaGlyph,
} satisfies Record<string, LucideIcon | ComponentType<SVGProps<SVGSVGElement>>>

export type IconName = keyof typeof ICONS

export function Icon({ name, className = "ic", ...rest }: { name: IconName; className?: string } & React.SVGProps<SVGSVGElement>) {
  const C = ICONS[name] as ComponentType<SVGProps<SVGSVGElement>>
  return <C className={className} aria-hidden="true" strokeWidth={2} {...(rest as object)} />
}
