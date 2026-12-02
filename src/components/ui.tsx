import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { TRACKS, type Insider, type Track } from '../data/events'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
export { cx }

/* ---------- Buttons ---------- */

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-12 px-5 rounded-[3px] border text-[15px] font-semibold leading-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-quart)] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer'

export const btn = {
  primary: cx(base, 'border-accent bg-accent text-ink hover:border-ink hover:bg-ink hover:text-paper'),
  secondary: cx(base, 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper'),
}

/* ---------- Track band ---------- */

export const bandClass: Record<Track, string> = {
  eng: 'band-eng',
  product: 'band-product',
  business: 'band-business',
}

export function TrackSwatch({ track, className }: { track: Track; className?: string }) {
  return (
    <span
      aria-hidden
      className={cx('inline-block shrink-0 border border-line-strong', bandClass[track], className ?? 'h-3 w-6')}
    />
  )
}

export function TrackTag({ track }: { track: Track }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-slate">
      <TrackSwatch track={track} />
      {TRACKS[track].label}
    </span>
  )
}

/* ---------- Seat cells: open seats lit, taken seats kept as ghosts ---------- */

/** `lit` fills open seats in ochre on the next-event pass; elsewhere they stay hollow hairline cells. */
export function SeatCells({ seats, taken, compact, lit }: { seats: number; taken: number; compact?: boolean; lit?: boolean }) {
  const left = Math.max(0, seats - taken)
  return (
    <div>
      <div
        role="img"
        aria-label={`${left} of ${seats} seats left`}
        className={cx('grid gap-[3px]', compact ? 'grid-cols-[repeat(20,minmax(0,8px))]' : 'grid-cols-20')}
      >
        {Array.from({ length: seats }, (_, i) => (
          <span
            key={i}
            className={cx(
              'aspect-square',
              i < taken ? 'bg-ghost' : lit ? 'bg-accent' : 'border border-ink/45 bg-stock',
            )}
          />
        ))}
      </div>
      <p className="mt-2 text-[13px] text-slate tabular-nums">
        <strong className={cx('font-semibold text-ink', left > 0 && left <= 5 && 'bg-accent-soft px-1')}>
          {left === 0 ? 'Full' : `${left} ${left === 1 ? 'seat' : 'seats'} left`}
        </strong>{' '}
        of {seats}
      </p>
    </div>
  )
}

/* ---------- Insider badge ---------- */

const initials = (n: string) =>
  n
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

/** A speaker badge in miniature: punched slot, the event's track band, initials. */
export function InsiderBadge({ insider, track }: { insider: Insider; track: Track }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden className="flex h-12 w-10 shrink-0 flex-col border border-line-strong bg-stock">
        <span className="flex h-2.5 items-center justify-center">
          <span className="h-[3px] w-3 rounded-full border border-line-strong" />
        </span>
        <span className={cx('h-1.5 border-y border-line-strong', bandClass[track])} />
        <span className="grid flex-1 place-items-center text-[12px] font-semibold tracking-[-0.02em]">
          {initials(insider.name)}
        </span>
      </span>
      <div className="min-w-0 leading-tight">
        <p className="text-[15px] font-semibold">{insider.name}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-slate">
          <span>{insider.role}</span>
          <span className="border border-line bg-stock px-1.5 py-px text-[12px] font-medium text-ink">
            {insider.company}
          </span>
        </p>
      </div>
    </div>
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
      className="m-0 mt-auto max-h-[94dvh] w-full max-w-none overflow-y-auto overscroll-contain border-t border-line-strong bg-stock p-0 text-ink sm:m-auto sm:max-h-[90dvh] sm:max-w-[34rem] sm:border sm:border-line-strong"
    >
      <div className="relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-[3px] border border-transparent hover:border-ink"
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
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[14px] font-semibold">
        {label}
        {hint && <span className="text-[13px] font-normal text-slate">{hint}</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-medium text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass =
  'block w-full min-h-12 rounded-[3px] border border-line-strong bg-stock px-3.5 text-[16px] text-ink transition-colors focus:border-ink focus:outline-2 focus:outline-offset-0 focus:outline-ink aria-[invalid=true]:border-error aria-[invalid=true]:outline-error'

/* ---------- Brand ---------- */

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" fill="#141414" />
      <rect x="11" y="4" width="10" height="3" rx="1.5" fill="#B08A2E" />
      <path d="M8 12h16v4h-6v12h-4V16H8z" fill="#FAF9F6" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <Mark className="size-7" />
      <span className="text-[21px] font-semibold tracking-[-0.025em]">Tether</span>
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
