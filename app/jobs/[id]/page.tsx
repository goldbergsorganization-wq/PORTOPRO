"use client"

import { Navigation } from "@/components/Navigation"
import { useParams } from "next/navigation"
import { useState } from "react"

export default function JobDetailsPage() {
  const params = useParams()
  const [applied, setApplied] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleApply = async () => {
    setLoading(true)
    const res = await fetch(`/api/jobs/${params.id}/apply`, {
      method: "POST",
    })

    if (res.ok) {
      setApplied(true)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Gerente de Operações Portuárias</h1>
              <p className="text-xl text-accent">Porto de Santos</p>
              <p className="text-muted-foreground">📍 Santos, SP • 🏢 Empresa de Logística • 💼 Tempo Integral</p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-2xl font-bold mb-4">Descrição da Vaga</h2>
              <p className="text-muted-foreground leading-relaxed">
                Buscamos um profissional experiente para gerenciar operações portuárias. Responsável por coordenar
                movimentação de cargas, supervisionar equipes e otimizar processos.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-bold mb-3">Requisitos</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ 5+ anos experiência em porto</li>
                  <li>✓ Certificação em Segurança Portuária</li>
                  <li>✓ Conhecimento de sistemas de gestão</li>
                  <li>✓ Liderança de equipes</li>
                </ul>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-bold mb-3">Informações</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    Salário: <span className="font-bold text-accent">R$ 5.000 - R$ 8.000</span>
                  </p>
                  <p>
                    Tipo: <span className="font-bold">Tempo Integral</span>
                  </p>
                  <p>
                    Data: <span className="font-bold">29 de Nov, 2025</span>
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleApply}
              disabled={applied || loading}
              className="w-full py-3 px-6 rounded-lg bg-accent text-accent-foreground font-bold hover:bg-accent/90 disabled:opacity-50 transition text-lg"
            >
              {applied ? "✓ Candidatura Enviada" : loading ? "Candidatando..." : "Candidatar"}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
