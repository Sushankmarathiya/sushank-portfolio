import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'coral'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * 0.2)
    y.set(offsetY * 0.2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E6] cursor-pointer'

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#142B45] text-[#F5F0E6] shadow-[0_14px_32px_rgba(20,43,69,0.2)] hover:bg-[#0D1D30]'
      : variant === 'coral'
        ? 'bg-[#FF765E] text-[#0D1D30] font-semibold shadow-[0_14px_32px_rgba(255,118,94,0.25)] hover:bg-[#ff6246]'
        : 'border border-[#142B45]/25 bg-[#F5F0E6]/80 text-[#142B45] hover:border-[#FF765E] hover:bg-[#EAE3D7]'

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  )

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {content}
        </button>
      )}
    </motion.div>
  )
}
