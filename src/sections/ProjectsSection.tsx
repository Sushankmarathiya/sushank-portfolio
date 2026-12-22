import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, ExternalLink, FolderGit2, GitFork, Star } from 'lucide-react'
import {
  GITHUB_PROFILE_URL,
  GITHUB_REPOS_SEED,
  GITHUB_USERNAME,
  type GitHubRepoItem,
} from '../data/projects'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard } from '../components/ui/TiltCard'
import { GitHubIcon } from '../components/ui/GitHubIcon'

function formatUpdatedDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export function ProjectsSection() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(GITHUB_REPOS_SEED)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepoItem[] | null) => {
        if (Array.isArray(data) && data.length > 0) {
          const merged = data.map((repo) => {
            const seed = GITHUB_REPOS_SEED.find(
              (s) => s.name.toLowerCase() === repo.name.toLowerCase(),
            )
            return {
              ...repo,
              description: repo.description || seed?.description || null,
              language: repo.language || seed?.language || null,
              topics: repo.topics && repo.topics.length > 0 ? repo.topics : (seed?.topics ?? []),
            }
          })
          setRepos(merged)
        }
      })
      .catch(() => {
        // Keep verified seeded repository data on network errors
      })

    return () => controller.abort()
  }, [])

  return (
    <section
      className="relative bg-[#0D1D30] px-6 py-24 text-[#FFFFFF] sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="04"
            eyebrow="GitHub Projects"
            title="Open Source &"
            serifWord="Repositories."
            theme="navy"
            description="Directly connected to my GitHub profile. Inspect source code repositories or explore my latest commits on GitHub."
          />

          <div className="mb-12 md:mb-16">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-3 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-5 py-3 text-xs font-medium tracking-wide text-[#F5F0E6] transition-all duration-300 hover:border-[#FF765E] hover:bg-[#FF765E] hover:text-[#0D1D30]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>github.com/{GITHUB_USERNAME}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Repositories + Direct GitHub Profile Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {repos.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard
                glowColor="coral"
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#F5F0E6]/12 bg-[#142B45] p-8 transition-colors duration-300 hover:border-[#FF765E]/55 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#EAE3D7]/70 uppercase">
                      <FolderGit2 className="h-4 w-4 text-[#FF765E]" />
                      <span>Repository {String(idx + 1).padStart(2, '0')}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      {repo.language && (
                        <span className="rounded-full border border-[#FF765E]/40 bg-[#FF765E]/15 px-3 py-1 font-mono text-[11px] text-[#FF765E]">
                          {repo.language}
                        </span>
                      )}
                      {repo.pushed_at && (
                        <span className="font-mono text-[11px] text-[#EAE3D7]/60">
                          {formatUpdatedDate(repo.pushed_at)}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl">
                    {repo.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAE3D7]/85 sm:text-base">
                    {repo.description || 'Public repository hosted on GitHub.'}
                  </p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {repo.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[#F5F0E6]/15 bg-[#0D1D30]/70 px-3 py-1 font-mono text-[11px] text-[#F5F0E6]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F0E6]/12 pt-6">
                  <div className="flex items-center gap-4 font-mono text-xs text-[#EAE3D7]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 text-[#FF765E]" />
                      <span>{repo.stargazers_count}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GitFork className="h-3.5 w-3.5" />
                      <span>{repo.forks_count}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`View ${repo.name} source code on GitHub`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5F0E6] px-5 py-2.5 text-xs font-semibold text-[#142B45] transition-colors duration-300 hover:bg-[#FF765E] hover:text-[#0D1D30]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${repo.name} on GitHub`}
                      title="Open on GitHub"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E6]/25 bg-[#0D1D30]/60 text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>

                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${repo.name} live demo`}
                        title="Live Demo"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E6]/25 bg-[#0D1D30]/60 text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {/* Direct GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className={repos.length % 2 === 0 ? 'lg:col-span-2' : ''}
          >
            <TiltCard
              glowColor="blue"
              className="flex h-full flex-col justify-between rounded-3xl border border-[#F5F0E6]/15 bg-gradient-to-br from-[#142B45] to-[#0D1D30] p-8 sm:p-10"
            >
              <div
                className={
                  repos.length % 2 === 0
                    ? 'flex h-full flex-col justify-between gap-8 lg:flex-row lg:items-center'
                    : 'flex h-full flex-col justify-between'
                }
              >
                <div className={repos.length % 2 === 0 ? 'max-w-2xl' : ''}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.16em] text-[#FF765E] uppercase">
                      GitHub Profile
                    </span>
                    {repos.length % 2 !== 0 && (
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E6]/20 bg-[#0D1D30] text-[#F5F0E6]">
                        <GitHubIcon className="h-5 w-5" />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl">
                    @{GITHUB_USERNAME}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAE3D7]/80 sm:text-base">
                    Explore all repositories, code commits, experiments, and upcoming full stack &
                    AI/ML builds directly on my GitHub profile.
                  </p>
                </div>

                <div
                  className={
                    repos.length % 2 === 0
                      ? 'flex shrink-0 flex-wrap items-center gap-3'
                      : 'mt-8 flex flex-wrap items-center gap-3 border-t border-[#F5F0E6]/12 pt-6'
                  }
                >
                  <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FF765E] px-6 py-3 text-xs font-semibold text-[#0D1D30] transition-colors hover:bg-[#ff6246]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Open GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
