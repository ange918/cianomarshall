import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Sparkles } from 'lucide-react'

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const

export const springUi = { type: 'spring' as const, stiffness: 320, damping: 30 }

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src?: string | null
  alt: string
  className?: string
  fallbackTitle?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#171717] via-[#0F0F0F] to-[#080808] p-6 text-center ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -right-8 -bottom-8 h-40 w-40 text-[#C6A15B]/10"
        >
          <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <Sparkles className="mb-3 h-5 w-5 text-[#C6A15B]/70" />
        <span className="font-display text-sm font-semibold tracking-wide text-[#FCFBF8]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`block max-w-full ${className}`}
    />
  )
}

export function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement | null>(null)
  const animated = useRef(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    setDisplay(value)
  }, [value])

  useEffect(() => {
    const el = ref.current
    if (!el || value === 0 || animated.current) return
    if (reduce) {
      animated.current = true
      setDisplay(value)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated.current) {
          animated.current = true
          const duration = 700
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setDisplay(Math.round(value * eased))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('fr-FR')}
      {suffix}
    </span>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(false)

  useLayoutEffect(() => {
    if (reduce) {
      setShown(true)
      return
    }
    const el = ref.current
    if (!el) return
    let finished = false
    const show = () => {
      if (finished) return
      finished = true
      setShown(true)
    }
    const near = () => {
      const box = el.getBoundingClientRect()
      const height = window.innerHeight || 1
      return box.top < height + 240 && box.bottom > -240
    }
    if (near()) show()
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) show()
      },
      { threshold: 0, rootMargin: '240px 0px' },
    )
    observer.observe(el)
    window.addEventListener('scroll', nearAndShow, { passive: true })
    window.addEventListener('resize', nearAndShow)
    const failsafe = window.setTimeout(show, 900)
    function nearAndShow() {
      if (near()) show()
    }
    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
      window.removeEventListener('scroll', nearAndShow)
      window.removeEventListener('resize', nearAndShow)
    }
  }, [reduce])

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={reduce || shown ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
      transition={reduce || !shown ? { duration: 0 } : { duration: 0.55, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode
  light?: boolean
  className?: string
}) {
  return (
    <p
      className={`inline-flex max-w-full items-center gap-2 text-left text-sm font-medium tracking-[0.14em] uppercase ${
        light ? 'text-[#E2C27A]' : 'text-[#73572A]'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${light ? 'bg-[#C6A15B]' : 'bg-[#8E6B32]'}`}
      />
      <span>{children}</span>
    </p>
  )
}

export function SectionRule() {
  return (
    <div className="wrap flex items-center" aria-hidden="true">
      <span className="h-2 w-px bg-[#C6A15B]" />
      <span className="h-px flex-1 bg-current opacity-15" />
      <span className="h-2 w-px bg-[#C6A15B]" />
    </div>
  )
}

export function PageBanner({
  kicker,
  title,
  description,
  dark = true,
  rightSlot,
}: {
  kicker: string
  title: string
  description?: string
  dark?: boolean
  rightSlot?: ReactNode
}) {
  return (
    <section
      className={`page-hero relative overflow-hidden pt-32 pb-28 text-center lg:pt-40 lg:pb-36 ${
        dark ? 'bg-[#080808] text-[#FCFBF8]' : 'bg-[#F5F2EA] text-[#080808]'
      }`}
    >
      <div className="grain" aria-hidden="true" />
      <p className="watermark" aria-hidden="true" style={dark ? undefined : { color: 'rgba(8,8,8,0.045)' }}>
        AFRICA
      </p>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          dark ? 'bg-[radial-gradient(ellipse_at_top,rgba(198,161,91,0.18),transparent_58%)]' : ''
        }`}
      />
      <div className="wrap relative z-10">
        <Eyebrow light={dark} className="mb-6 justify-center">
          {kicker}
        </Eyebrow>
        <h1 className="font-display mx-auto max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
          {title}
        </h1>
        {description && (
          <p className={`mx-auto mt-6 max-w-xl text-base leading-relaxed ${dark ? 'text-[#A8A39A]' : 'text-[#4A463F]'}`}>
            {description}
          </p>
        )}
        {rightSlot && <div className="mx-auto mt-8 max-w-sm text-left">{rightSlot}</div>}
      </div>
    </section>
  )
}
