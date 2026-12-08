import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  serifWord?: string
  description?: string
  theme?: 'ivory' | 'navy'
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  serifWord,
  description,
  theme = 'ivory',
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.reveal-item'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [])

  const isNavy = theme === 'navy'

  return (
    <div ref={containerRef} className="mb-12 md:mb-16">
      <div
        className={`reveal-item mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase ${
          isNavy ? 'text-[#EAE3D7]/70' : 'text-[#718096]'
        }`}
      >
        <span className="font-semibold text-[#FF765E]">{index}</span>
        <span className={`h-px w-8 ${isNavy ? 'bg-[#F5F0E6]/20' : 'bg-[#142B45]/20'}`} />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`reveal-item font-display text-3xl leading-[1.04] font-bold tracking-[-0.03em] sm:text-5xl md:text-[3.5rem] ${
          isNavy ? 'text-[#F5F0E6]' : 'text-[#142B45]'
        }`}
      >
        {title}{' '}
        {serifWord && (
          <span className="font-serif font-normal italic text-[#FF765E]">{serifWord}</span>
        )}
      </h2>

      {description && (
        <p
          className={`reveal-item mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isNavy ? 'text-[#EAE3D7]/80' : 'text-[#718096]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
