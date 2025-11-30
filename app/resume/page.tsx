"use client"

import { Navigation } from "@/components/Navigation"
import { useState } from "react"

export default function ResumePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    location: "",
    skills: "",
    experience: "",
    education: "",
    certifications: "",
  })
  const [generated, setGenerated] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    const res = await fetch("/api/resume/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        skills: formData.skills.split(",").map((s) => s.trim()),
        certifications: formData.certifications.split(",").map((c) => c.trim()),
      }),
    })

    if (res.ok) {
      const data = await res.json()
      setGenerated(data.content)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Gerar Currículo com IA</h1>
                <p className="text-muted-foreground">Preenchas suas informações</p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nome Completo"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <input
                  type="text"
                  placeholder="Localização"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <textarea
                  placeholder="Habilidades (separadas por vírgula)"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent h-24"
                />
                <textarea
                  placeholder="Experiência"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent h-24"
                />
                <textarea
                  placeholder="Educação"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent h-24"
                />
                <textarea
                  placeholder="Certificações (separadas por vírgula)"
                  value={formData.certifications}
                  onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent h-24"
                />

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full py-2 px-4 rounded-lg bg-accent text-accent-foreground font-bold hover:bg-accent/90 disabled:opacity-50"
                >
                  {loading ? "Gerando..." : "Gerar Currículo"}
                </button>
              </div>
            </div>

            {/* Preview */}
            {generated && (
              <div className="bg-card rounded-lg border border-border p-6 h-fit sticky top-4">
                <h2 className="text-xl font-bold mb-4">Preview</h2>
                <div className="prose prose-invert max-w-none text-sm whitespace-pre-wrap text-muted-foreground">
                  {generated}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
