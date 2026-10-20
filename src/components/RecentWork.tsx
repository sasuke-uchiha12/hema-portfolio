import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import type { Project } from '../types'

export default function RecentWork({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured)

  return (
    <section
      id="work"
      className="max-w-7xl sm:px-6 sm:mt-20 border-white/10 border-t mt-16 mx-auto pt-10 px-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl tracking-tight">Projects</h2>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm tracking-tight text-white/70 hover:text-white transition-colors"
        >
          <span>View all</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-6 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <div className="mt-3 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
        >
          <span>Browse all projects</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
