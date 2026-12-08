import { Suspense, lazy, useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useLenis } from './hooks/useLenis'
import { PaperGrain } from './components/ui/PaperGrain'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { CinematicIntro } from './components/ui/CinematicIntro'
import { Navbar } from './components/layout/Navbar'
import { HomePage } from './pages/HomePage'

const CircleCursor = lazy(() =>
  import('./components/ui/CircleCursor').then((m) => ({ default: m.CircleCursor })),
)
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer })),
)
const ResumeModal = lazy(() =>
  import('./components/ui/ResumeModal').then((m) => ({ default: m.ResumeModal })),
)

function PortfolioShell() {
  const [introDone, setIntroDone] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [resumeOpen, setResumeOpen] = useState(false)
  const { scrollToSection, scrollToTop } = useLenis(introDone)

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  const handleOpenResume = useCallback(() => {
    setResumeOpen(true)
  }, [])

  const handleCloseResume = useCallback(() => {
    setResumeOpen(false)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#F5F0E6] text-[#142B45]">
      {!introDone && <CinematicIntro onComplete={handleIntroComplete} />}

      <PaperGrain />
      <Suspense fallback={null}>
        <CircleCursor />
      </Suspense>
      <ScrollProgress />
      <Navbar
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        onOpenResume={handleOpenResume}
      />

      <main>
        <Routes>
          <Route
            path="*"
            element={
              <HomePage
                onNavigateSection={scrollToSection}
                onActiveSectionChange={setActiveSection}
                onOpenResume={handleOpenResume}
              />
            }
          />
        </Routes>
      </main>

      <Suspense fallback={<div className="h-28 bg-[#0D1D30]" />}>
        <Footer onBackToTop={scrollToTop} onOpenResume={handleOpenResume} />
      </Suspense>

      <Suspense fallback={null}>
        {resumeOpen && <ResumeModal open={resumeOpen} onClose={handleCloseResume} />}
      </Suspense>
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
