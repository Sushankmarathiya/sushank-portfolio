import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { PROFILE } from '../../data/profile'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('lenis-stopped')
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.classList.remove('lenis-stopped')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0D1D30]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#F5F0E6]/15 bg-[#F5F0E6] text-[#142B45] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#142B45]/12 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B45] text-[#F5F0E6]">
                  <FileText className="h-4 w-4 text-[#FF765E]" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#142B45] sm:text-lg">
                    {PROFILE.name} — Resume
                  </h2>
                  <p className="text-xs text-[#718096]">{PROFILE.degree}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Sushank-Marathiya-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#142B45]/20 px-4 py-2 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#142B45]/20 px-4 py-2 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                >
                  <span>Open Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#142B45] text-[#F5F0E6] transition-colors hover:bg-[#FF765E] hover:text-[#0D1D30]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#EAE3D7] p-3 sm:p-4">
              <iframe
                src={`${PROFILE.resumeUrl}#view=FitH`}
                title={`${PROFILE.name} Resume`}
                className="h-full w-full rounded-xl border border-[#142B45]/15 bg-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
