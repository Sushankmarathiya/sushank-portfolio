import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard } from '../components/ui/TiltCard'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.about-reveal'),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F5F0E6] px-6 py-24 text-[#142B45] sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          index="02"
          eyebrow="About Me"
          title="Beyond the"
          serifWord="Code."
          description={PROFILE.brandStatement}
        />

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="about-reveal space-y-6 lg:col-span-7">
            <p className="font-serif text-2xl leading-[1.35] text-[#142B45] sm:text-3xl">
              I am <span className="italic text-[#FF765E]">{PROFILE.name}</span>, a final-year
              Computer Science and Engineering undergraduate specializing in{' '}
              <span className="underline decoration-[#FF765E]/60 underline-offset-4">
                Data Science
              </span>{' '}
              at {PROFILE.university}.
            </p>

            <div className="h-px w-full bg-[#142B45]/12" />

            <div className="grid grid-cols-1 gap-6 text-base leading-relaxed text-[#718096] sm:grid-cols-2">
              <p>
                My academic path in Computer Science and Data Science has shaped how I approach
                complex problems—combining structured software engineering with statistical
                thinking, Artificial Intelligence, and Machine Learning.
              </p>
              <p>
                Alongside intelligent systems, I design and build full stack web applications and
                interactive digital experiences. Through continuous learning and hands-on
                experimentation, I strive to create practical solutions that feel clear, fast, and
                thoughtfully crafted.
              </p>
            </div>

            <div className="pt-2">
              <span className="mb-3 block font-mono text-[11px] tracking-[0.2em] text-[#718096] uppercase">
                Core Areas of Interest
              </span>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest, idx) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.4 }}
                    whileHover={{ y: -2 }}
                    className="rounded-full border border-[#142B45]/15 bg-[#EAE3D7]/70 px-4 py-1.5 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E]"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Asymmetric Editorial Graphic & Dark Navy Dossier */}
          <div className="about-reveal space-y-6 lg:col-span-5">
            {/* Kinetic Orbital Graphic Composition */}
            <div className="group relative flex h-56 items-center justify-center overflow-hidden rounded-3xl border border-[#142B45]/12 bg-[#EAE3D7]">
              <div aria-hidden="true" className="bg-editorial-grid absolute inset-0 opacity-70" />
              <svg
                viewBox="0 0 320 180"
                className="relative z-10 h-full w-full max-w-[300px]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M72 90 H248 M160 20 V160"
                  stroke="#142B45"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />

                {/* Slowly Rotating Dashed Outer Ring + Nodes */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '160px', originY: '90px' }}
                >
                  <circle
                    cx="160"
                    cy="90"
                    r="64"
                    stroke="#142B45"
                    strokeOpacity="0.34"
                    strokeDasharray="4 5"
                  />
                  <circle cx="224" cy="90" r="4" fill="#142B45" />
                  <circle cx="96" cy="90" r="3.5" fill="#FF765E" />
                </motion.g>

                {/* Counter-Rotating Coral Inner Orbit */}
                <motion.g
                  animate={{ rotate: -360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '160px', originY: '90px' }}
                >
                  <circle cx="160" cy="90" r="42" stroke="#FF765E" strokeWidth="1.5" />
                  <circle cx="202" cy="90" r="5" fill="#FF765E" />
                  <circle cx="118" cy="90" r="4" fill="#142B45" />
                </motion.g>

                {/* Pulsing Center Core */}
                <motion.circle
                  cx="160"
                  cy="90"
                  r="7"
                  fill="#142B45"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ originX: '160px', originY: '90px' }}
                />
              </svg>
              <span className="absolute right-4 bottom-3 font-mono text-[10px] tracking-[0.18em] text-[#718096] uppercase">
                Data · Logic · Craft
              </span>
            </div>

            {/* Selected Dark Navy Contrast Card with White Text */}
            <TiltCard
              glowColor="coral"
              className="rounded-3xl bg-[#0D1D30] p-7 text-[#FFFFFF] shadow-[0_20px_50px_rgba(13,29,48,0.16)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#FF765E] uppercase">
                  Academic Profile
                </span>
                <GraduationCap className="h-5 w-5 text-[#EAE3D7]" />
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#FFFFFF]">
                {PROFILE.university}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EAE3D7]/80">
                {PROFILE.degree}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-[#F5F0E6]/12 pt-4">
                <span className="font-mono text-xs text-[#EAE3D7]/70">Current Standing</span>
                <span className="rounded-full bg-[#FF765E] px-3 py-1 font-mono text-[11px] font-semibold text-[#0D1D30]">
                  {PROFILE.status.replace('.', '')}
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
