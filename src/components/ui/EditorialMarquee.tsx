import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PROFILE } from '../../data/profile'

export function EditorialMarquee() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 })

  const items = [...PROFILE.interests, ...PROFILE.interests, ...PROFILE.interests]

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollLeft = el.scrollWidth / 3
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let frameId = 0
    const tick = () => {
      if (!isPaused && !dragState.current.active) {
        el.scrollLeft += 0.5
        const third = el.scrollWidth / 3
        if (third > 0 && el.scrollLeft >= third * 2) {
          el.scrollLeft -= third
        }
      }
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isPaused])

  const handleLoopBounds = () => {
    const el = scrollRef.current
    if (!el) return
    const third = el.scrollWidth / 3
    if (third <= 0) return

    if (el.scrollLeft < 24) {
      el.scrollLeft += third
    } else if (el.scrollLeft > third * 2 + 24) {
      el.scrollLeft -= third
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current
    if (!el) return
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    }
    el.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current
    if (!el || !dragState.current.active) return
    const delta = e.clientX - dragState.current.startX
    el.scrollLeft = dragState.current.startScrollLeft - delta
    handleLoopBounds()
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current
    dragState.current.active = false
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId)
    }
  }

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: direction === 'left' ? -280 : 280, behavior: 'smooth' })
  }

  return (
    <div
      role="region"
      aria-label="Areas of interest scroller"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false)
        dragState.current.active = false
      }}
      className="relative border-y border-[#142B45]/12 bg-[#EAE3D7]"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r from-[#EAE3D7] via-[#EAE3D7]/90 to-transparent pr-6 pl-3 sm:pl-5">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label="Scroll left"
          className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#142B45]/20 bg-[#F5F0E6] text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={scrollRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            scrollByAmount('left')
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            scrollByAmount('right')
          }
        }}
        onScroll={handleLoopBounds}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="no-scrollbar flex cursor-grab items-center gap-8 overflow-x-auto px-14 py-4 select-none focus-visible:outline-none active:cursor-grabbing"
      >
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-display text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-[#142B45] uppercase sm:text-sm">
              {item}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF765E]" />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l from-[#EAE3D7] via-[#EAE3D7]/90 to-transparent pr-3 pl-6 sm:pr-5">
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label="Scroll right"
          className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#142B45]/20 bg-[#F5F0E6] text-[#142B45] transition-colors hover:border-[#FF765E] hover:text-[#FF765E]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
