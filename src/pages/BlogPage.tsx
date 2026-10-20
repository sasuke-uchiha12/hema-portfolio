import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BlogCard from '../components/BlogCard'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getBlogPosts, getProfile } from '../lib/api'
import type { BlogPost, Profile } from '../types'

const upcomingTopics = [
  { title: 'Grounded retrieval for product support', category: 'Applied AI' },
  { title: 'Designing stateful multi-agent workflows', category: 'AI systems' },
  { title: 'Automating engineering-data analysis', category: 'Engineering tools' },
]

export default function BlogPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    Promise.all([getBlogPosts(), getProfile()])
      .then(([posts, profileData]) => {
        if (!cancelled) {
          setBlogPosts(posts)
          setProfile(profileData)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unexpected loading error')
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar resumeUrl={profile?.identity.resumeUrl} />

      {loading && <LoadingState label="Loading blog" />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
          <h1 className="text-2xl sm:text-3xl tracking-tight">Blog</h1>
          <p className="mt-2 text-sm text-white/60">
            Notes on AI, machine learning, and the things I build along the way.
          </p>

          <div className="mt-8 space-y-5">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
            {blogPosts.length === 0 && (
              <div className="mt-10">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                  <p className="text-sm font-medium text-white">The first posts are in progress.</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">I’m preparing practical notes from my work in applied AI and software engineering.</p>
                </div>
                <h2 className="mt-10 text-[11px] uppercase tracking-[0.18em] text-white/45">Topics I plan to write about</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {upcomingTopics.map((topic) => (
                    <article key={topic.title} className="min-h-32 rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between">
                      <h3 className="text-base leading-snug tracking-tight text-white/85">{topic.title}</h3>
                      <p className="mt-5 text-xs text-white/45">{topic.category} · Coming soon</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {profile && <Footer profile={profile} />}
    </div>
  )
}
