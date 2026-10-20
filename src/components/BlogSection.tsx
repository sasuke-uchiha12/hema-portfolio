import { ArrowUpRight, PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BlogSection() {
  return (
    <section id="blog" className="max-w-7xl sm:px-6 sm:mt-16 mt-12 mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <PenLine className="h-4 w-4 text-white/70" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Writing</p>
            <h2 className="mt-1 text-xl sm:text-2xl tracking-tight">Notes from the work</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
              I’m preparing practical notes on applied AI, backend systems, and lessons from building software. The first posts are on the way.
            </p>
          </div>
        </div>
        <Link to="/blog" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition-colors">
          Visit the blog <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
