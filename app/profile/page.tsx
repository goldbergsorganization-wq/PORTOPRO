"use client"

import { Navigation } from "@/components/Navigation"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Profile {
  full_name: string
  email: string
  location: string
  phone: string
  bio: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    email: "",
    location: "",
    phone: "",
    bio: "",
  })
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("/api/profile")
      const data = await res.json()
      if (data.id) {
        setProfile(data)
      }
    }

    fetchProfile()
  }, [])

  const handleSave = async () => {
    setLoading(true)
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    })

    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
              <p className="text-muted-foreground">Edite suas informações pessoais</p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome Completo</label>
                <input
                  type="text"
                  value={profile.full_name}
                  onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Localização</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  placeholder="ex: Santos, SP"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Telefone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  placeholder="Conte um pouco sobre você..."
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent h-24"
                />
              </div>

              {saved && (
                <div className="p-3 rounded-lg bg-green-500/20 text-green-400 text-sm">
                  ✓ Perfil atualizado com sucesso!
                </div>
              )}

              <button
                onClick={handleSave}
                disabled={loading}
                className="w-full py-2 px-4 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 disabled:opacity-50"
              >
                {loading ? "Salvando..." : "Salvar Alterações"}
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-2 px-4 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 font-medium transition"
            >
              Sair
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
