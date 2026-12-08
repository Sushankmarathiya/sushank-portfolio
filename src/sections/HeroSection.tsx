import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Mail, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { MagneticButton } from '../components/ui/MagneticButton'
import { LinkedInIcon } from '../components/ui/LinkedInIcon'

gsap.registerPlugin(ScrollTrigger)

const HeroScene3D = lazy(() =>
  import('../components/three/HeroScene3D').then((m) => ({ default: m.HeroScene3D })),
)

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void
  onOpenResume: () => void
}

const HEADING_LINES = [
  'Building Digital',
  'Experiences',
  'That Make an',
  'Impact.',
]

export function HeroSection({ onNavigateSection, onOpenResume }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [connectOpen, setConnectOpen] = useState(false)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 2600)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.hero-line-inner',
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.1, delay: 0.1 },
      )
        .fromTo(
          '.hero-fade',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          '-=0.55',
        )
        .fromTo(
          '.hero-3d-frame',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' },
          '-=0.85',
        )

      gsap.to('.hero-3d-parallax', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F5F0E6] pt-28 pb-8 text-[#142B45] sm:pt-32 sm:pb-10"
    >
      {/* Subtle Editorial Grid & Organic Warm Wash */}
      <div aria-hidden="true" className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-24 h-[440px] w-[440px] rounded-full bg-[#FF765E]/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-[#142B45]/[0.07] blur-[120px]"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14">
        {/* Left Editorial Column */}
        <div className="min-w-0 lg:col-span-7">
          {/* Status / Academic Pill */}
          <div className="hero-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#142B45]/15 bg-[#EAE3D7]/80 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF765E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF765E]" />
            </span>
            <span className="font-mono text-xs tracking-[0.15em] text-[#142B45] uppercase">
              {PROFILE.status.replace('.', '')} · {PROFILE.university}
            </span>
          </div>

          {/* Name & Animated Role Row */}
          <div className="hero-fade mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-sm font-medium tracking-[0.22em] text-[#142B45] uppercase">
              {PROFILE.name}
            </span>
            <span className="h-px w-10 bg-[#142B45]/25" />
            <div className="relative h-7 min-w-[200px] overflow-hidden sm:min-w-[240px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 font-serif text-xl italic text-[#FF765E] sm:text-2xl"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Oversized Editorial Headline */}
          <h1 className="font-display text-[clamp(2.5rem,5.2vw,5.1rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#142B45]">
            {HEADING_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pr-2 pb-1">
                <span className="hero-line-inner block">
                  {index === 1 ? (
                    <span className="font-serif text-[1.08em] font-normal italic text-[#142B45]">
                      {line}
                    </span>
                  ) : index === 3 ? (
                    <span className="relative inline-block text-[#FF765E]">
                      {line}
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -bottom-0.5 left-0 h-[3px] rounded-full bg-[#142B45]"
                      />
                    </span>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          {/* Personal Introduction */}
          <p className="hero-fade mt-7 max-w-2xl text-lg leading-relaxed text-[#718096] sm:text-xl">
            {PROFILE.heroIntro}
          </p>

          {/* CTA Buttons */}
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={() => onNavigateSection('projects')}
              ariaLabel="Explore My Work"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => setConnectOpen((prev) => !prev)}
              ariaLabel="Let's Connect"
            >
              <span>{connectOpen ? 'Hide Options' : "Let's Connect"}</span>
            </MagneticButton>

            <MagneticButton
              variant="coral"
              onClick={onOpenResume}
              ariaLabel="View Resume"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </MagneticButton>
          </div>

          <AnimatePresence>
            {connectOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: 6, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                  {PROFILE.linkedinUrl && (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label="Open LinkedIn Profile"
                      className="inline-flex items-center gap-2 rounded-full border border-[#142B45]/20 bg-[#EAE3D7] px-4 py-2.5 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:bg-[#142B45] hover:text-[#F5F0E6]"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <a
                    href={PROFILE.gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open Gmail to email ${PROFILE.contactEmail}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#142B45]/20 bg-[#EAE3D7] px-4 py-2.5 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:bg-[#142B45] hover:text-[#F5F0E6]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Mail</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Interactive 3D Visual */}
        <div className="hero-3d-frame hero-3d-parallax relative flex h-[340px] items-center justify-center sm:h-[420px] lg:col-span-5 lg:h-[480px] xl:h-[520px]">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 hidden h-28 w-28 rounded-full border border-dashed border-[#FF765E]/40 sm:block"
          />
          <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#142B45]/15 bg-[#EAE3D7]/55">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-40 w-40 animate-pulse rounded-full border border-[#142B45]/20 bg-[#142B45]/5" />
                </div>
              }
            >
              <HeroScene3D />
            </Suspense>

            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-[#142B45]/15 bg-[#F5F0E6]/90 px-3 py-1">
              <Sparkles className="h-3 w-3 text-[#FF765E]" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#142B45] uppercase">
                Interactive 3D Core
              </span>
            </div>

            <div className="pointer-events-none absolute right-4 bottom-4 rounded-full border border-[#142B45]/15 bg-[#F5F0E6]/90 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#718096]">
              Move or drag to orbit
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Brand Statement & Scroll Cue */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1400px] flex-col items-start justify-between gap-4 border-t border-[#142B45]/12 px-6 pt-5 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <p className="font-mono text-xs tracking-[0.14em] text-[#718096] uppercase">
          {PROFILE.identityLine}
        </p>

        <button
          type="button"
          onClick={() => onNavigateSection('about')}
          className="group inline-flex cursor-pointer items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#142B45] uppercase transition-colors hover:text-[#FF765E]"
        >
          <span>Scroll</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#142B45]/25 transition-colors group-hover:border-[#FF765E]">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
        </button>
      </div>
    </section>
  )
}
