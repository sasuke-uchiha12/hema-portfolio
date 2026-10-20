import { ChevronDown, ExternalLink } from 'lucide-react'
import type { Certification } from '../types'

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  return (
    <section
      id="certifications"
      className="max-w-7xl sm:px-6 sm:mt-20 border-white/10 border-t mt-16 mx-auto pt-10 px-4"
    >
      <details className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-white/[0.035] sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Professional learning</p>
            <h2 className="mt-1 text-lg tracking-tight text-white sm:text-xl">Licenses &amp; Certifications</h2>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-white/70 sm:px-4 sm:text-sm">
            <span>View {certifications.length} certificates</span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
          </span>
        </summary>

        <div className="border-t border-white/10 px-5 sm:px-6">
          {certifications.map((cert, index) => (
            <article
              key={cert.title}
              className="grid gap-3 border-b border-white/10 py-5 last:border-b-0 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] sm:gap-8 sm:py-6"
            >
              <div className="flex gap-3">
                <span className="mt-0.5 font-mono text-[10px] text-white/30">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-sm font-medium tracking-tight text-white sm:text-base">{cert.title}</h3>
                  <p className="mt-1.5 text-xs text-white/50">{cert.issuer}</p>
                  <p className="mt-1 text-[11px] text-white/35">Issued {cert.date}</p>
                </div>
              </div>

              <div className="pl-6 sm:pl-0">
                {cert.credentialId && (
                  <p className="break-all font-mono text-[10px] text-white/35">Credential ID: {cert.credentialId}</p>
                )}
                {cert.description && <p className="mt-2 text-xs leading-relaxed text-white/60">{cert.description}</p>}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="text-[10px] text-white/40">{skill}</span>
                    ))}
                  </div>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/65 transition-colors hover:text-white"
                  >
                    View credential <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </details>
    </section>
  )
}
