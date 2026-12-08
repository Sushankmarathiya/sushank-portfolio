import { ArrowUp, FileText, Mail } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { GitHubIcon } from '../ui/GitHubIcon'
import { LinkedInIcon } from '../ui/LinkedInIcon'

interface FooterProps {
  onBackToTop: () => void
  onOpenResume: () => void
}

export function Footer({ onBackToTop, onOpenResume }: FooterProps) {
  return (
    <footer className="border-t border-[#F5F0E6]/10 bg-[#0D1D30] px-6 py-12 text-[#F5F0E6] sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        {/* Top Row: Identity on Left, Action Links Aligned on Right */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#FFFFFF]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#EAE3D7]/70">
              {PROFILE.degree} · {PROFILE.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 font-mono text-xs whitespace-nowrap text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
            >
              <FileText className="h-3.5 w-3.5 text-[#FF765E]" />
              <span>Resume</span>
            </button>

            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Open GitHub Profile"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 font-mono text-xs whitespace-nowrap text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Open LinkedIn Profile"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 font-mono text-xs whitespace-nowrap text-[#F5F0E6] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            )}

            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[#F5F0E6]/20 bg-[#142B45] px-4 font-mono text-xs whitespace-nowrap text-[#EAE3D7] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FF765E]" />
              <span>{PROFILE.contactEmail}</span>
            </a>

            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#FF765E] px-4 text-xs font-semibold whitespace-nowrap text-[#0D1D30] transition-colors hover:bg-[#ff6246]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#F5F0E6]/10 pt-5 sm:flex-row sm:items-center">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#EAE3D7]/55 uppercase">
            {PROFILE.brandStatement}
          </span>
          <span className="font-mono text-xs text-[#EAE3D7]/60">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
