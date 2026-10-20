import { Icon } from '@iconify/react'
import { Cloud } from 'lucide-react'
import type { TechStack } from '../types'

type TechItem = {
  icon: string
  label: string
}

type TechGroup = {
  heading: string
  items: TechItem[]
}

const groups: TechGroup[] = [
  {
    heading: 'Languages',
    items: [
      { icon: 'simple-icons:python', label: 'Python' },
      { icon: 'simple-icons:go', label: 'Go' },
      { icon: 'simple-icons:javascript', label: 'JavaScript' },
      { icon: 'simple-icons:typescript', label: 'TypeScript' },
      { icon: 'simple-icons:postgresql', label: 'SQL' },
    ],
  },
  {
    heading: 'AI & ML',
    items: [
      { icon: 'simple-icons:amazonaws', label: 'AWS Bedrock' },
      { icon: 'simple-icons:openai', label: 'Azure OpenAI' },
      { icon: 'simple-icons:huggingface', label: 'Hugging Face' },
      { icon: 'simple-icons:pytorch', label: 'PyTorch' },
      { icon: 'lucide:network', label: 'RAG & Agentic AI' },
      { icon: 'lucide:share-2', label: 'MCP' },
      { icon: 'lucide:database', label: 'FAISS' },
      { icon: 'lucide:bot', label: 'Bedrock AgentCore' },
      { icon: 'lucide:workflow', label: 'Strands Agents' },
    ],
  },
  {
    heading: 'Backend & Data',
    items: [
      { icon: 'simple-icons:fastapi', label: 'FastAPI' },
      { icon: 'lucide:route', label: 'REST APIs' },
      { icon: 'simple-icons:mongodb', label: 'MongoDB' },
      { icon: 'simple-icons:postgresql', label: 'Aurora PostgreSQL' },
      { icon: 'simple-icons:elasticsearch', label: 'Elasticsearch' },
      { icon: 'simple-icons:react', label: 'React' },
    ],
  },
  {
    heading: 'Cloud & Tools',
    items: [
      { icon: 'simple-icons:amazonaws', label: 'AWS Lambda' },
      { icon: 'simple-icons:amazonaws', label: 'API Gateway' },
      { icon: 'simple-icons:amazonaws', label: 'Amazon S3' },
      { icon: 'simple-icons:docker', label: 'Docker' },
      { icon: 'simple-icons:git', label: 'Git' },
    ],
  },
]

function TechBadge({ icon, label }: TechItem) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-white/70 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white">
      <span className="flex h-4 w-4 shrink-0 items-center justify-center text-white/55">
        {icon.startsWith('simple-icons:amazon') && label.startsWith('AWS') ? (
          <Cloud className="h-4 w-4" aria-label="AWS cloud" />
        ) : (
          <Icon icon={icon} width={18} height={18} />
        )}
      </span>
      <span className="text-xs tracking-tight">{label}</span>
    </span>
  )
}

export default function TechStackBanner({ techStack }: { techStack: TechStack }) {
  return (
    <section id="stack" className="max-w-7xl sm:px-6 sm:mt-16 mt-12 mx-auto px-4">
      <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <div className="mb-7">
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Toolkit</p>
          <h2 className="text-2xl sm:text-3xl tracking-tight text-white">Tech Stack</h2>
          <p className="text-white/60 mt-2 text-sm">Technologies I use across AI, backend, and full-stack work.</p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {groups.map((group, index) => (
            <div key={group.heading} className="grid gap-4 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
              <div className="flex items-baseline gap-3 sm:block">
                <span className="font-mono text-[10px] text-white/30">0{index + 1}</span>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">
                  {group.heading}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => <TechBadge key={item.label} {...item} />)}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 pt-5 sm:flex-row sm:gap-8">
          <p className="shrink-0 text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">Focus</p>
          <p className="text-xs leading-relaxed text-white/50">
            {techStack.focus}
          </p>
        </div>
      </div>
    </section>
  )
}
