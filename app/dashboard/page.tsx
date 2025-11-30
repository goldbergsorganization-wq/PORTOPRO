"use client"

import { Navigation } from "@/components/Navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Stats {
  certificates: number
  applications: number
  messages: number
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState<Stats>({ certificates: 0, applications: 0, messages: 0 })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const [profileRes, certsRes, appsRes] = await Promise.all([
        fetch("/api/profile"),
        fetch("/api/certificates"),
        fetch("/api/jobs"),
      ])

      const profileData = await profileRes.json()
      const certsData = await certsRes.json()

      setProfile(profileData)
      setStats({
        certificates: Array.isArray(certsData) ? certsData.length : 0,
        applications: 0,
        messages: 0,
      })
      setLoading(false)
    }

    fetchData()
  }, [supabase])

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Bem-vindo, {profile?.full_name?.split(" ")[0]}!</h1>
              <p className="text-muted-foreground">{profile?.location}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard icon="📜" label="Certificados" value={stats.certificates} />
              <StatCard icon="📝" label="Candidaturas" value={stats.applications} />
              <StatCard icon="💬" label="Mensagens IA" value={stats.messages} />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <QuickActionCard href="/jobs" icon="🎯" label="Encontrar Vagas" />
              <QuickActionCard href="/certificates" icon="🏆" label="Certificados" />
              <QuickActionCard href="/resume" icon="📄" label="Gerar Currículo" />
              <QuickActionCard href="/chat" icon="🤖" label="Assistente IA" />
            </div>

            {/* Recent Activity */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-xl font-bold mb-4">Próximos Passos</h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>✓ Complete seu perfil</li>
                <li>✓ Upload seus certificados</li>
                <li>✓ Explore vagas disponíveis</li>
                <li>✓ Configure seu currículo com IA</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: number }) {
  return (
    <div className="bg-card rounded-lg border border-border p-6 space-y-2">
      <div className="text-3xl">{icon}</div>
      <p className="text-muted-foreground text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}

function QuickActionCard({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link
      href={href}
      className="bg-card hover:bg-muted rounded-lg border border-border p-4 flex flex-col items-center gap-2 transition hover:border-accent"
    >
      <span className="text-3xl">{icon}</span>
      <span className="text-xs font-medium text-center">{label}</span>
    </Link>
  )
}
