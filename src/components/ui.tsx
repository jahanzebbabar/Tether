import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import type { Insider } from '../data/events'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ---------- Buttons ---------- */

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-12 px-6 rounded-full text-[15px] font-semibold leading-none transition-colors duration-200 ease-[var(--ease-out-quart)] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer'

export const btn = {
  /** Deep cobalt: the page's primary actions. */
  primary: cx(base, 'bg-cobalt text-white hover:bg-cobalt-hover'),
  /** Charcoal: the top bar's Partner With Us. */
  dark: cx(base, 'bg-ink text-on-dark hover:bg-[#2a2a2a]'),
  /** Hairline outline for quiet secondary actions. */
  outline: cx(base, 'border border-ink/80 bg-transparent text-ink hover:bg-surface'),
  /** On the charcoal block. */
  light: cx(base, 'bg-on-dark text-ink hover:bg-white'),
}

export const textLink =
  'inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-ink/40 underline-offset-[0.3em] transition-colors hover:decoration-ink cursor-pointer'

/* ---------- Speaker chip ---------- */

export const initials = (n: string) =>
  n
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

export function SpeakerChip({ insider }: { insider: Insider }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full border border-hairline bg-surface text-[12px] font-semibold tracking-wide text-ink"
      >
        {initials(insider.name)}
      </span>
      <p className="min-w-0 text-[14px] leading-snug">
        <span className="font-semibold text-ink">{insider.name}</span>
        <span className="block text-meta">
          {insider.role}, {insider.company}
        </span>
      </p>
    </div>
  )
}

/* ---------- Seats ---------- */

export const SCARCE_AT = 5

export function SeatsLeft({ seats, taken }: { seats: number; taken: number }) {
  const left = Math.max(0, seats - taken)
  if (left === 0) return <p className="text-[14px] font-semibold text-meta">Fully booked</p>
  if (left <= SCARCE_AT)
    return (
      <p className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-amber/50 bg-amber-soft px-3 py-1 text-[13px] font-semibold text-amber-ink">
        <span aria-hidden className="size-1.5 rounded-full bg-amber" />
        Only {left} of {seats} spots left
      </p>
    )
  return (
    <p className="text-[14px] text-meta tabular-nums">
      <span className="font-semibold text-ink">{left}</span> of {seats} spots left
    </p>
  )
}

/* ---------- Dialog ---------- */

export function Dialog({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!open && d.open) d.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className="m-0 mt-auto max-h-[94dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl border border-hairline bg-surface p-0 text-ink sm:m-auto sm:max-h-[90dvh] sm:max-w-[32rem] sm:rounded-2xl"
    >
      <div className="relative p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full text-meta transition-colors hover:bg-canvas hover:text-ink sm:right-4 sm:top-4"
        >
          <X className="size-5" strokeWidth={1.75} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

/* ---------- Form fields ---------- */

export function Field({
  label,
  hint,
  error,
  id,
  children,
}: {
  label: string
  hint?: string
  error?: string
  id: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[14px] font-semibold text-ink">
        {label}
        {hint && <span className="text-[13px] font-normal text-meta">{hint}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-medium text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass =
  'block w-full min-h-12 rounded-lg border border-hairline bg-surface px-3.5 text-[16px] text-ink transition-colors hover:border-[#c4c4c9] focus:border-ink focus:outline-none focus-visible:outline-none focus:ring-1 focus:ring-ink aria-[invalid=true]:border-error aria-[invalid=true]:ring-error'

/* ---------- Brand ---------- */

export function Wordmark({ onDark }: { onDark?: boolean }) {
  return (
    <span className={cx('inline-flex items-baseline gap-1 font-serif text-[30px] leading-none', onDark ? 'text-on-dark' : 'text-ink')}>
      Tether
      <span aria-hidden className="inline-block size-[7px] translate-y-[-1px] rounded-full bg-cobalt" />
    </span>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

/* Shared section container: a publication column. */
export const container = 'mx-auto w-full max-w-5xl px-5 sm:px-8'
