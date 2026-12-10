"use client"

import { useUser } from "@/context/user"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { FiLogIn, FiLogOut } from "react-icons/fi"


export function UserButton() {
  const { user, loading, logout } = useUser()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  if (loading) {
    return <div className="w-8 h-8 rounded-full bg-fd-muted animate-pulse" />
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center justify-center gap-2 px-4 h-9 rounded-lg bg-[#111318] text-white text-sm font-semibold transition-colors hover:bg-[#2a2d35]"
      >
        <FiLogIn className="w-4 h-4" />
        <span>Entrar</span>
      </Link>
    )
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-fd-border bg-fd-card hover:bg-fd-muted transition-all duration-200"
      >
        <Image
          src={user.avatarUrl}
          alt={user.globalName}
          width={24}
          height={24}
          className="rounded-full"
          unoptimized
        />
        <span className={`text-sm font-semibold text-fd-foreground max-w-[100px] truncate`}>
          {user.globalName}
        </span>
        <svg
          className={`w-3 h-3 text-fd-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-fd-border bg-fd-popover shadow-xl overflow-hidden z-50">
          <div className="px-3 py-2.5 border-b border-fd-border">
            <p className="text-sm font-semibold text-fd-foreground truncate">{user.globalName}</p>
            <p className="text-xs text-fd-muted-foreground truncate">@{user.username}</p>
          </div>
          <div className="p-1">
            <button
              onClick={async () => {
                setOpen(false)
                await logout()
              }}
              className={`flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-semibold text-[#b42318] hover:bg-red-500/10 transition-all duration-150`}
            >
              <FiLogOut className="w-3.5 h-3.5" />
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
