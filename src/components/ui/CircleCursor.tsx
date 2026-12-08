import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CircleCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 })
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], label, canvas'),
      )
      setInteractive(isInteractive)
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [rawX, rawY, visible])

  if (!enabled) return null

  return (
    <>
      {/* Outer Editorial Circle Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : interactive ? 1.55 : 1,
          backgroundColor: interactive ? 'rgba(255, 118, 94, 0.14)' : 'rgba(255, 118, 94, 0.04)',
          borderColor: interactive ? '#FF765E' : 'rgba(255, 118, 94, 0.85)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[75] h-9 w-9 rounded-full border-[1.75px] shadow-[0_0_0_1px_rgba(20,43,69,0.2)]"
      />

      {/* Crisp Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 1.4 : interactive ? 0.65 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-[76] h-2 w-2 rounded-full bg-[#FF765E] ring-1 ring-[#142B45]/40"
      />
    </>
  )
}
