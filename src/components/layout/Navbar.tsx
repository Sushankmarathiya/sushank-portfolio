import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../../data/profile'
import { GitHubIcon } from '../ui/GitHubIcon'

interface NavbarProps {
  activeSection: string
  onNavigateSection: (sectionId: string) => void
  onOpenResume: () => void
}

export function Navbar({ activeSection, onNavigateSection, onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.documentElement.classList.add('lenis-stopped')
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.classList.remove('lenis-stopped')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    onNavigateSection(sectionId)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled ? 'px-4 pt-3 sm:px-6' : 'px-0 pt-0'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            isScrolled
              ? 'max-w-[1400px] rounded-2xl border border-[#142B45]/12 bg-[#F5F0E6]/92 px-5 py-3 shadow-[0_18px_48px_rgba(20,43,69,0.1)] backdrop-blur-xl'
              : 'w-full border-b border-[#142B45]/10 bg-transparent px-6 py-4 sm:px-10 lg:px-14'
          }`}
        >
          {/* Functional Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#142B45]/20 bg-[#142B45] font-display text-xs font-bold tracking-wider text-[#F5F0E6] transition-colors duration-300 group-hover:bg-[#0D1D30]">
              {PROFILE.monogram}
              <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-[#FF765E]" />
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-bold tracking-tight text-[#142B45]">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-[#718096] uppercase">
                CSE · Data Science
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative cursor-pointer px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[#142B45]'
                      : 'text-[#718096] hover:text-[#142B45]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-3.5 bottom-0.5 left-3.5 h-[2px] rounded-full bg-[#FF765E]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Resume CTA, GitHub Icon Link & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center gap-2 rounded-full bg-[#142B45] px-4 py-2 text-xs font-medium tracking-wide text-[#F5F0E6] transition-colors duration-200 hover:bg-[#FF765E] hover:text-[#0D1D30] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Open GitHub Profile"
                title="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#142B45]/20 bg-[#EAE3D7]/70 text-[#142B45] transition-colors hover:border-[#FF765E] hover:bg-[#142B45] hover:text-[#F5F0E6]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#142B45]/20 bg-[#EAE3D7]/70 text-[#142B45] transition-colors lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#142B45] px-6 pt-28 pb-10 text-[#F5F0E6] lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.32 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex cursor-pointer items-center justify-between border-b border-[#F5F0E6]/12 py-4 text-left font-display text-2xl font-bold transition-colors ${
                      isActive ? 'text-[#FF765E]' : 'text-[#F5F0E6] hover:text-[#FF765E]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#EAE3D7]/55">{item.index}</span>
                  </motion.button>
                )
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenResume()
                }}
                className="mt-4 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#FF765E] px-5 py-2.5 text-sm font-semibold text-[#0D1D30]"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[#F5F0E6]/15 pt-6 text-xs text-[#EAE3D7]/75">
              <span>{PROFILE.university}</span>
              <span className="font-mono text-[#FF765E]">{PROFILE.status}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
