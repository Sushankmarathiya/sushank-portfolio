import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Download, ExternalLink, Eye, FileText, X } from 'lucide-react'
import { CERTIFICATES, type CertificateItem } from '../data/certificates'
import { SectionHeader } from '../components/ui/SectionHeader'

type CategoryFilter = 'All' | CertificateItem['category']

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Internship & Training',
  'Data Science & BI',
  'Software & Agile',
  'Communication',
]

function LazyPdfThumbnail({
  encodedUrl,
  title,
  isInternship,
}: {
  encodedUrl: string
  title: string
  isInternship: boolean
}) {
  const holderRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const el = holderRef.current
    if (!el || shouldLoad) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldLoad])

  return (
    <div ref={holderRef} className="h-full w-full">
      {shouldLoad ? (
        <iframe
          src={`${encodedUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          title={`${title} preview`}
          tabIndex={-1}
          loading="lazy"
          className="pointer-events-none h-full w-full border-0"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 ${
            isInternship ? 'text-[#EAE3D7]/60' : 'text-[#718096]'
          }`}
        >
          <FileText className="h-7 w-7 text-[#FF765E]" />
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
            PDF Preview
          </span>
        </div>
      )}
    </div>
  )
}

export function CertificatesSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null)

  useEffect(() => {
    if (!previewCert) return
    document.documentElement.classList.add('lenis-stopped')
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.classList.remove('lenis-stopped')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [previewCert])

  const visibleCertificates =
    selectedCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === selectedCategory)

  const internshipCertificates = visibleCertificates.filter(
    (cert) => cert.category === 'Internship & Training',
  )
  const courseCertificates = visibleCertificates.filter(
    (cert) => cert.category !== 'Internship & Training',
  )

  return (
    <section
      className="relative border-t border-[#142B45]/10 bg-[#F5F0E6] px-6 py-24 text-[#142B45] sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            index="05"
            eyebrow="Certificates"
            title="Verified"
            serifWord="Credentials."
            description="Training, internship, and course completion certificates across Data Analytics, Data Science, Power BI, Database Modeling, and Agile Engineering."
          />

          <div className="mb-12 flex items-center gap-2 rounded-full border border-[#142B45]/15 bg-[#EAE3D7] px-4 py-2 font-mono text-xs text-[#142B45] md:mb-16">
            <Award className="h-4 w-4 text-[#FF765E]" />
            <span>{CERTIFICATES.length} Verified Certificates</span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            const count =
              category === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === category).length

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'text-[#F5F0E6]'
                    : 'border border-[#142B45]/15 bg-[#EAE3D7]/70 text-[#142B45] hover:border-[#FF765E]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cert-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#142B45]"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            )
          })}
        </div>

        {/* Internship & Training Editorial Two-Column Cards */}
        {internshipCertificates.length > 0 && (
          <div className={courseCertificates.length > 0 ? 'mb-10' : ''}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {internshipCertificates.map((cert, idx) => {
                const encodedUrl = encodeURI(cert.fileUrl)

                return (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                    className="flex flex-col justify-between rounded-3xl border border-[#142B45]/12 bg-[#EAE3D7]/60 p-7 text-[#142B45] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#142B45]/30"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FF765E] uppercase">
                          {cert.roleType ?? cert.category}
                        </span>
                        <span className="font-mono text-xs text-[#718096]">{cert.date}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl leading-snug font-bold text-[#142B45]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#142B45]/80">{cert.issuer}</p>
                      {cert.summary && (
                        <p className="mt-3 text-sm leading-relaxed text-[#718096]">
                          {cert.summary}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#142B45]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#142B45] px-4 py-2.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:bg-[#FF765E] hover:text-[#0D1D30]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Certificate</span>
                      </button>

                      <a
                        href={encodedUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${cert.title} PDF in new tab`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#142B45]/20 text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        )}

        {/* Course & Skill Certificate Cards Grid */}
        {courseCertificates.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courseCertificates.map((cert, idx) => {
              const encodedUrl = encodeURI(cert.fileUrl)

              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                  className="group flex flex-col justify-between rounded-3xl border border-[#142B45]/12 bg-[#EAE3D7]/60 p-6 text-[#142B45] transition-all duration-300 hover:-translate-y-1 hover:border-[#142B45]/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#142B45]/15 bg-[#F5F0E6] px-3 py-1 font-mono text-[10px] tracking-wider text-[#142B45] uppercase">
                        {cert.category}
                      </span>

                      <span className="font-mono text-[11px] text-[#718096]">{cert.date}</span>
                    </div>

                    {/* Live PDF Thumbnail Frame */}
                    <div
                      onClick={() => setPreviewCert(cert)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setPreviewCert(cert)
                      }}
                      className="relative mt-4 h-44 cursor-pointer overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#FFFFFF]"
                    >
                      <LazyPdfThumbnail
                        encodedUrl={encodedUrl}
                        title={cert.title}
                        isInternship={false}
                      />
                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#0D1D30]/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0E6] px-3 py-1 font-mono text-[10px] font-semibold text-[#142B45]">
                          <Eye className="h-3 w-3 text-[#FF765E]" />
                          <span>Click to Expand</span>
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-lg leading-snug font-bold text-[#142B45]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#718096]">{cert.issuer}</p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#142B45]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#142B45] px-4 py-2.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:bg-[#FF765E] hover:text-[#0D1D30]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={encodedUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${cert.title} PDF in new tab`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#142B45]/20 text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Certificate PDF Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1D30]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#F5F0E6]/15 bg-[#F5F0E6] text-[#142B45] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#142B45]/12 px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#FF765E] uppercase">
                    {previewCert.category} · {previewCert.date}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#142B45]">
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-[#718096]">{previewCert.issuer}</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#142B45]/20 px-3.5 py-2 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>

                  <a
                    href={encodeURI(previewCert.fileUrl)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#142B45]/20 px-3.5 py-2 text-xs font-medium text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
                  >
                    <span>Open Tab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#142B45] text-[#F5F0E6] transition-colors hover:bg-[#FF765E] hover:text-[#0D1D30]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#EAE3D7] p-4">
                <iframe
                  src={encodeURI(previewCert.fileUrl)}
                  title={previewCert.title}
                  className="h-full w-full rounded-xl border border-[#142B45]/15 bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
