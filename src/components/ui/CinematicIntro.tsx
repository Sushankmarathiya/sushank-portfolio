import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../../data/profile'

interface CinematicIntroProps {
  onComplete: () => void
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setProgress(100)
      onComplete()
      return
    }

    document.documentElement.classList.add('lenis-stopped')
    const duration = 1250
    const start = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      // Ease out cubic for crisp editorial pacing
      const eased = 1 - Math.pow(1 - raw, 3)
      const pct = Math.round(eased * 100)
      setProgress(pct)

      if (raw < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        document.documentElement.classList.remove('lenis-stopped')
      }
    }

    frameId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frameId)
      document.documentElement.classList.remove('lenis-stopped')
    }
  }, [onComplete])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting ? (
        <motion.div
          key="cinematic-intro"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.68, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#142B45] px-6 py-8 text-[#F5F0E6] sm:px-12 sm:py-12"
        >
          {/* Subtle animated background grid */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.25, scale: 1.04 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="bg-navy-grid pointer-events-none absolute inset-0"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[#F5F0E6]/15 pb-4 sm:pb-5">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#EAE3D7] uppercase sm:text-xs sm:tracking-[0.22em]">
              Portfolio · Edition {new Date().getFullYear()}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#FF765E] uppercase sm:text-xs sm:tracking-[0.22em]">
              SRMIST · Data Science
            </span>
          </div>

          {/* Center Oversized Name Typography */}
          <div className="relative z-10 my-auto">
            <p className="mb-4 font-serif text-xl italic text-[#EAE3D7]/80 sm:text-2xl">
              {PROFILE.brandStatement}
            </p>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.92] font-bold tracking-[-0.04em] text-[#F5F0E6] uppercase"
              >
                SUSHANK
                <span className="block text-[#EAE3D7]/85">MARATHIYA</span>
              </motion.h1>
            </div>
          </div>

          {/* Bottom Progress & Percentage */}
          <div className="relative z-10">
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-xs tracking-[0.2em] text-[#EAE3D7]/70 uppercase">
                Preparing Experience
              </span>
              <span className="font-display text-4xl font-bold tabular-nums text-[#F5F0E6] sm:text-5xl">
                {String(progress).padStart(2, '0')}
                <span className="text-[#FF765E]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F5F0E6]/15">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#FF765E] transition-[width] duration-75 ease-out"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
