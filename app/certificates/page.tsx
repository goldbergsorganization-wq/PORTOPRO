"use client"

import { Navigation } from "@/components/Navigation"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Certificate {
  id: string
  title: string
  certificate_type: string
  issuer: string
  issue_date: string
  expiry_date: string | null
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCertificates = async () => {
      const res = await fetch("/api/certificates")
      const data = await res.json()
      setCertificates(data)
      setLoading(false)
    }

    fetchCertificates()
  }, [])

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/certificates/${id}`, {
      method: "DELETE",
    })

    if (res.ok) {
      setCertificates(certificates.filter((c) => c.id !== id))
    }
  }

  const getStatus = (expiryDate: string | null) => {
    if (!expiryDate) return { label: "Válido", color: "bg-green-500/20 text-green-400" }

    const expiry = new Date(expiryDate)
    const now = new Date()
    const daysLeft = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

    if (daysLeft < 0) return { label: "Expirado", color: "bg-red-500/20 text-red-400" }
    if (daysLeft < 30) return { label: "Vencendo", color: "bg-yellow-500/20 text-yellow-400" }
    return { label: "Válido", color: "bg-green-500/20 text-green-400" }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">Certificados</h1>
                <p className="text-muted-foreground">Gerencie seus certificados profissionais</p>
              </div>
              <Link
                href="/certificates/add"
                className="px-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90"
              >
                + Adicionar
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Carregando certificados...</p>
              </div>
            ) : certificates.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-lg border border-border">
                <p className="text-muted-foreground mb-4">Nenhum certificado adicionado</p>
                <Link
                  href="/certificates/add"
                  className="inline-block px-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90"
                >
                  Adicionar Certificado
                </Link>
              </div>
            ) : (
              <div className="grid gap-4">
                {certificates.map((cert) => {
                  const status = getStatus(cert.expiry_date)
                  return (
                    <div key={cert.id} className="bg-card rounded-lg border border-border p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold">{cert.title}</h3>
                          <p className="text-accent text-sm">{cert.certificate_type}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Emissor</p>
                          <p className="font-medium">{cert.issuer}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Emitido em</p>
                          <p className="font-medium">{new Date(cert.issue_date).toLocaleDateString("pt-BR")}</p>
                        </div>
                        {cert.expiry_date && (
                          <div>
                            <p className="text-muted-foreground">Vence em</p>
                            <p className="font-medium">{new Date(cert.expiry_date).toLocaleDateString("pt-BR")}</p>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => handleDelete(cert.id)}
                        className="text-destructive text-sm hover:underline"
                      >
                        Remover
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
