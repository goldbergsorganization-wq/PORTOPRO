"use client"

import type React from "react"

import { Navigation } from "@/components/Navigation"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function AddCertificatePage() {
  const [formData, setFormData] = useState({
    title: "",
    certificate_type: "",
    issuer: "",
    issue_date: "",
    expiry_date: "",
    certificate_number: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const res = await fetch("/api/certificates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      router.push("/certificates")
    } else {
      const data = await res.json()
      setError(data.error)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Adicionar Certificado</h1>
              <p className="text-muted-foreground">Adicione um novo certificado profissional</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-lg border border-border p-6">
              <div>
                <label className="block text-sm font-medium mb-2">Título do Certificado</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="ex: Certificação OGMO"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tipo</label>
                <select
                  value={formData.certificate_type}
                  onChange={(e) => setFormData({ ...formData, certificate_type: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                >
                  <option value="">Selecione um tipo</option>
                  <option value="profissional">Profissional</option>
                  <option value="seguranca">Segurança</option>
                  <option value="tecnico">Técnico</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Órgão Emissor</label>
                <input
                  type="text"
                  value={formData.issuer}
                  onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                  placeholder="ex: OGMO"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Data de Emissão</label>
                  <input
                    type="date"
                    value={formData.issue_date}
                    onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Data de Validade</label>
                  <input
                    type="date"
                    value={formData.expiry_date}
                    onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Número do Certificado</label>
                <input
                  type="text"
                  value={formData.certificate_number}
                  onChange={(e) => setFormData({ ...formData, certificate_number: e.target.value })}
                  placeholder="(Opcional)"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/20 text-destructive-foreground text-sm">{error}</div>
              )}

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2 px-4 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 disabled:opacity-50"
                >
                  {loading ? "Salvando..." : "Salvar Certificado"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
