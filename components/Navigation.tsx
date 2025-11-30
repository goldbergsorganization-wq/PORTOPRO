"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname.startsWith(path)

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:relative md:border-r md:w-64 md:h-screen md:bottom-auto md:left-auto md:right-auto md:flex md:flex-col md:justify-between">
      <div className="flex md:flex-col gap-0 h-16 md:h-auto md:gap-1 md:p-4">
        <NavLink href="/dashboard" isActive={isActive("/dashboard")} label="Painel" icon="📊" />
        <NavLink href="/jobs" isActive={isActive("/jobs")} label="Vagas" icon="🎯" />
        <NavLink href="/certificates" isActive={isActive("/certificates")} label="Certificados" icon="🏆" />
        <NavLink href="/chat" isActive={isActive("/chat")} label="Assistente" icon="🤖" />
        <NavLink href="/profile" isActive={isActive("/profile")} label="Perfil" icon="👤" />
      </div>
    </nav>
  )
}

function NavLink({
  href,
  isActive,
  label,
  icon,
}: {
  href: string
  isActive: boolean
  label: string
  icon: string
}) {
  return (
    <Link
      href={href}
      className={`flex-1 md:flex-none flex flex-col items-center justify-center md:flex-row md:gap-2 px-4 py-2 rounded-lg transition ${
        isActive ? "bg-accent text-accent-foreground" : "hover:bg-muted text-muted-foreground hover:text-foreground"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs md:text-sm">{label}</span>
    </Link>
  )
}
