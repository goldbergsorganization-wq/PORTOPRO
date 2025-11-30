"use client"

import { Navigation } from "@/components/Navigation"
import { useEffect, useState } from "react"
import Link from "next/link"

interface Job {
  id: string
  title: string
  company: string
  location: string
  job_type: string
  salary_min: number | null
  salary_max: number | null
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [location, setLocation] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchJobs = async () => {
      const url = location ? `/api/jobs?location=${location}` : "/api/jobs"
      const res = await fetch(url)
      const data = await res.json()
      setJobs(data)
      setLoading(false)
    }

    fetchJobs()
  }, [location])

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <Navigation />

      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Vagas Disponíveis</h1>
              <p className="text-muted-foreground">Encontre seu próximo trabalho</p>
            </div>

            {/* Filter */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Filtrar por cidade..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Carregando vagas...</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {jobs.map((job) => (
                  <Link key={job.id} href={`/jobs/${job.id}`}>
                    <div className="bg-card rounded-lg border border-border p-6 hover:border-accent hover:bg-muted transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-bold">{job.title}</h3>
                          <p className="text-accent text-sm">{job.company}</p>
                        </div>
                        <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-medium">
                          {job.job_type}
                        </span>
                      </div>

                      <p className="text-muted-foreground text-sm mb-4">{job.location}</p>

                      {job.salary_min && job.salary_max && (
                        <p className="text-foreground font-medium">
                          R$ {job.salary_min.toLocaleString()} - R$ {job.salary_max.toLocaleString()}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
