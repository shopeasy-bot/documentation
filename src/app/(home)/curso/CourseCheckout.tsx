"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import Link from "next/link"
import { useUser } from "@/context/user"
import { Icon } from "@/components/site/icon"

const COURSE_ID = "vendas-discord"

interface CourseAccessContextValue {
  hasAccess: boolean
  checkingAccess: boolean
}

const CourseAccessContext = createContext<CourseAccessContextValue>({ hasAccess: false, checkingAccess: true })

export function useCourseAccess() {
  return useContext(CourseAccessContext)
}

/** Só sabe se o usuário logado já tem acesso — nenhuma ação de pagamento vive aqui. */
export function CourseAccessProvider({ children }: { children: ReactNode }) {
  const { user, loading: userLoading } = useUser()
  const [hasAccess, setHasAccess] = useState(false)
  const [checkingAccess, setCheckingAccess] = useState(true)

  useEffect(() => {
    if (userLoading) return
    if (!user) { setCheckingAccess(false); return }

    fetch(`/api/courses/${COURSE_ID}/access`)
      .then((r) => (r.ok ? r.json() : { hasAccess: false }))
      .then((data) => setHasAccess(Boolean(data?.hasAccess)))
      .catch(() => setHasAccess(false))
      .finally(() => setCheckingAccess(false))
  }, [user, userLoading])

  return (
    <CourseAccessContext.Provider value={{ hasAccess, checkingAccess }}>
      {children}
    </CourseAccessContext.Provider>
  )
}

interface CourseCtaLinkProps {
  className: string
  label: string
  labelAlreadyOwned?: string
}

/** CTA único da página do curso — só leva pro checkout dedicado, onde o método (PIX/cartão) é escolhido. */
export function CourseCtaLink({ className, label, labelAlreadyOwned = "Você já garantiu seu acesso" }: CourseCtaLinkProps) {
  const { hasAccess } = useCourseAccess()

  if (hasAccess) {
    return (
      <span className={`${className} owned`}>
        <Icon name="circle-check" />
        {labelAlreadyOwned}
      </span>
    )
  }

  return (
    <Link href="/curso/checkout" className={className}>
      <Icon name="zap" />
      {label}
    </Link>
  )
}
