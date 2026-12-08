import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroSection } from '../sections/HeroSection'

gsap.registerPlugin(ScrollTrigger)

const EditorialMarquee = lazy(() =>
  import('../components/ui/EditorialMarquee').then((m) => ({ default: m.EditorialMarquee })),
)
const AboutSection = lazy(() =>
  import('../sections/AboutSection').then((m) => ({ default: m.AboutSection })),
)
const SkillsSection = lazy(() =>
  import('../sections/SkillsSection').then((m) => ({ default: m.SkillsSection })),
)
const ProjectsSection = lazy(() =>
  import('../sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
)
const CertificatesSection = lazy(() =>
  import('../sections/CertificatesSection').then((m) => ({ default: m.CertificatesSection })),
)
const ExperienceSection = lazy(() =>
  import('../sections/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
)

interface HomePageProps {
  onNavigateSection: (sectionId: string) => void
  onActiveSectionChange: (sectionId: string) => void
  onOpenResume: () => void
}

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'certificates', 'experience']

export function HomePage({
  onNavigateSection,
  onActiveSectionChange,
  onOpenResume,
}: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = pageRef.current
    if (!el) return

    let rafId = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    })
    observer.observe(el)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              onActiveSectionChange(id)
            }
          })
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 },
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [onActiveSectionChange])

  return (
    <motion.div
      ref={pageRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection onNavigateSection={onNavigateSection} onOpenResume={onOpenResume} />

      <Suspense fallback={<div className="h-[58px] border-y border-[#142B45]/12 bg-[#EAE3D7]" />}>
        <EditorialMarquee />
      </Suspense>

      <div id="about">
        <Suspense fallback={<div className="min-h-[540px] bg-[#F5F0E6]" />}>
          <AboutSection />
        </Suspense>
      </div>

      <div id="skills">
        <Suspense fallback={<div className="min-h-[560px] bg-[#EAE3D7]/60" />}>
          <SkillsSection />
        </Suspense>
      </div>

      <div id="projects">
        <Suspense fallback={<div className="min-h-[540px] bg-[#0D1D30]" />}>
          <ProjectsSection />
        </Suspense>
      </div>

      <div id="certificates">
        <Suspense fallback={<div className="min-h-[600px] bg-[#F5F0E6]" />}>
          <CertificatesSection />
        </Suspense>
      </div>

      <div id="experience">
        <Suspense fallback={<div className="min-h-[480px] bg-[#EAE3D7]/65" />}>
          <ExperienceSection />
        </Suspense>
      </div>
    </motion.div>
  )
}
