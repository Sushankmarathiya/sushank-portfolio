import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Compass, GraduationCap, Mail, X } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { EDUCATION, EXPERIENCE_ITEMS } from '../data/experience'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard } from '../components/ui/TiltCard'
import { LinkedInIcon } from '../components/ui/LinkedInIcon'

gsap.registerPlugin(ScrollTrigger)

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [connectOpen, setConnectOpen] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    const line = lineRef.current
    if (!el || !line) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 74%',
            end: 'bottom 82%',
            scrub: 0.7,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#142B45]/10 bg-[#EAE3D7]/65 px-6 py-24 text-[#142B45] sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          index="06"
          eyebrow="Experience"
          title="Education &"
          serifWord="Trajectory."
          description="Grounded in Computer Science and Data Science coursework at SRM Institute of Science and Technology, with hands-on engineering across AI, Data Science, and Full Stack Web Development."
        />

        <div className="relative grid grid-cols-1 gap-6 pl-6 lg:grid-cols-12 lg:pl-10">
          {/* Animated Scroll Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-[#142B45]/20"
          >
            <div ref={lineRef} className="h-full w-full origin-top bg-[#FF765E]" />
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 -left-[4px] h-2.5 w-2.5 rounded-full bg-[#FF765E]"
            />
          </div>

          <TiltCard
            glowColor="blue"
            className="rounded-3xl border border-[#142B45]/12 bg-[#F5F0E6] p-8 sm:p-10 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#142B45] px-3.5 py-1 font-mono text-[11px] text-[#F5F0E6]">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF765E]" />
                <span>Undergraduate Degree</span>
              </span>
              <span className="font-mono text-xs font-semibold text-[#FF765E]">
                {EDUCATION.status.replace('.', '')}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold text-[#142B45] sm:text-3xl">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1.5 text-base font-medium text-[#142B45]/80">
              {EDUCATION.institution}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#718096] sm:text-base">
              {EDUCATION.summary}
            </p>
          </TiltCard>

          {/* Dark Navy Contrast Card */}
          <TiltCard
            glowColor="coral"
            className="rounded-3xl bg-[#0D1D30] p-8 text-[#FFFFFF] sm:p-10 lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#FF765E]">
                <Compass className="h-4 w-4" />
                <span className="font-mono text-xs tracking-[0.18em] uppercase">
                  Collaboration
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#FFFFFF]">
                Open to Internships & Creative Builds
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EAE3D7]/80">
                Continuously experimenting and building across AI, Machine Learning, Data Science,
                and Full Stack Creative Web Development.
              </p>

              <div className="mt-5 space-y-2 border-t border-[#F5F0E6]/12 pt-4">
                {PROFILE.interests.slice(0, 4).map((area) => (
                  <div key={area} className="flex items-center gap-3 text-xs text-[#EAE3D7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF765E]" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setConnectOpen((prev) => !prev)}
                aria-expanded={connectOpen}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#FF765E] px-5 py-2.5 text-xs font-semibold text-[#0D1D30] transition-colors hover:bg-[#ff6246]"
              >
                <span>{connectOpen ? 'Close Options' : 'Connect With Me'}</span>
                {connectOpen ? (
                  <X className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>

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
                          className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 py-2.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:bg-[#FF765E] hover:text-[#0D1D30]"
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
                        className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 py-2.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:bg-[#FF765E] hover:text-[#0D1D30]"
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
            </div>
          </TiltCard>

          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-[#142B45]/12 bg-[#F5F0E6] p-7 lg:col-span-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] tracking-wider text-[#FF765E] uppercase">
                  {item.type}
                </span>
                <span className="font-mono text-xs text-[#718096]">{item.period}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#142B45]">{item.role}</h3>
              <p className="mt-1 text-sm font-medium text-[#142B45]/80">{item.organization}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#718096]">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
