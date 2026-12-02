import type { ReactNode } from 'react'
import { CalendarDays, MapPin, Radio } from 'lucide-react'
import { TRACKS, formatLabel, type TetherEvent } from '../data/events'
import { bandClass, cx } from './ui'

/** The lanyard strap, printed with the wordmark the way real lanyards are. */
export function Strap({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx('relative mx-auto w-6 overflow-hidden border-x border-line-strong bg-stock', className)}>
      <span className="absolute left-1/2 top-2 hidden -translate-x-1/2 whitespace-nowrap sm:block text-[9px] font-medium tracking-[0.22em] text-slate [writing-mode:vertical-rl]">
        TETHER · TETHER · TETHER · TETHER · TETHER · TETHER
      </span>
    </div>
  )
}

export function Clip() {
  return (
    <div aria-hidden className="mx-auto flex h-5 w-12 items-center justify-center border border-line-strong bg-stock">
      <span className="h-1.5 w-6 rounded-full border border-line-strong" />
    </div>
  )
}

export function EventMeta({ event, className }: { event: TetherEvent; className?: string }) {
  const Icon = event.format === 'live' ? Radio : MapPin
  return (
    <p className={cx('flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-slate sm:gap-x-4 sm:text-[14px]', className)}>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-4 text-ink" strokeWidth={1.75} aria-hidden />
        <span className="tabular-nums">
          {event.date} · {event.time}
        </span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Icon className="size-4 text-ink" strokeWidth={1.75} aria-hidden />
        {formatLabel(event)}
      </span>
    </p>
  )
}

/**
 * A pass card: punched slot, track band, then content.
 * The band carries the niche label so track identity reads before the title.
 */
export function PassCard({
  event,
  children,
  footer,
  className,
  titleAs: Title = 'h3',
  titleId,
}: {
  event: TetherEvent
  children?: ReactNode
  footer?: ReactNode
  className?: string
  titleAs?: 'h2' | 'h3' | 'p'
  titleId?: string
}) {
  return (
    <article
      className={cx(
        'relative border border-line-strong bg-stock',
        className,
      )}
    >
      <div className="flex h-6 items-center justify-center sm:h-9">
        <span aria-hidden className="h-2 w-12 rounded-full border border-line-strong bg-paper" />
      </div>
      <div aria-hidden className={cx('h-2 border-y border-line-strong', bandClass[event.track])} />
      <div className="px-4 pb-4 pt-3 sm:px-5 sm:pt-4">
        <Title id={titleId} className="text-[20px] font-semibold leading-[1.18] tracking-[-0.015em] sm:text-[23px]">
          {event.title}
        </Title>
        <EventMeta event={event} className="mt-2.5" />
        <p className="mt-2 flex items-center gap-2 text-[13px] text-slate">
          <span aria-hidden className={cx('h-2.5 w-4 shrink-0 border border-line-strong', bandClass[event.track])} />
          {TRACKS[event.track].label}
        </p>
        {children}
      </div>
      {footer && (
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-line-strong px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-slate tabular-nums sm:px-5">
          {footer}
        </div>
      )}
    </article>
  )
}

export const passNumber = (event: TetherEvent) => {
  const n = [...event.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9000, 7) + 1000
  return `TTH-${n}`
}
