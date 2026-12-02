import { useState } from 'react'
import { MapPin, Radio } from 'lucide-react'
import { TRACKS, formatLabel, seatsLeft, type TetherEvent, type Track } from '../data/events'
import { btn, container, cx, SeatsLeft, SpeakerChip } from './ui'

type Filter = 'all' | Track

const FILTERS: { id: Filter; label: string; short: string }[] = [
  { id: 'all', label: 'All Sessions', short: 'All' },
  { id: 'eng', label: TRACKS.eng.label, short: 'Eng & AI' },
  { id: 'product', label: TRACKS.product.label, short: 'Product' },
  { id: 'business', label: TRACKS.business.label, short: 'Business' },
]

export function Events({ events, onReserve }: { events: TetherEvent[]; onReserve: (e: TetherEvent) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = filter === 'all' ? events : events.filter((e) => e.track === filter)

  return (
    <section id="events" aria-labelledby="events-title" className="py-24">
      <div className={container}>
        <div className="grid gap-5 md:grid-cols-12 md:items-end">
          <h2 id="events-title" className="font-serif text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:col-span-7 md:text-[56px]">
            Upcoming sessions
          </h2>
          <p className="text-[16px] leading-[1.65] text-body md:col-span-5">
            Each session is scoped to one skill, with the insiders named up front. Rooms stay small so everyone gets
            their question in.
          </p>
        </div>

        <div className="mt-12 border-b border-hairline">
          <div
            role="group"
            aria-label="Filter sessions by track"
            className="flex gap-x-5 sm:gap-x-8"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={cx(
                    '-mb-px inline-flex min-h-12 shrink-0 cursor-pointer items-center border-b-2 text-[15px] transition-colors',
                    active ? 'border-ink font-semibold text-ink' : 'border-transparent font-medium text-meta hover:text-ink',
                  )}
                >
                  <span className="sm:hidden" aria-hidden>{f.short}</span>
                  <span className="max-sm:sr-only">{f.label}</span>
                </button>
              )
            })}
          </div>
        </div>
        <p className="mt-4 text-[13px] text-meta" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'session' : 'sessions'}
          {filter !== 'all' && ` in ${TRACKS[filter].label}`} · Sample line-up; the real schedule is announced on
          Instagram.
        </p>

        {shown.length === 0 ? (
          <div className="mt-8 border-y border-hairline py-16 text-center">
            <p className="font-serif text-[28px] text-ink">No sessions in this track yet.</p>
            <button type="button" onClick={() => setFilter('all')} className={cx(btn.outline, 'mt-6')}>
              See all sessions
            </button>
          </div>
        ) : (
          <ol className="mt-6 border-t border-hairline">
            {shown.map((e) => (
              <AgendaRow key={e.id} event={e} onReserve={onReserve} />
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

function AgendaRow({ event, onReserve }: { event: TetherEvent; onReserve: (e: TetherEvent) => void }) {
  const left = seatsLeft(event)
  const [dow, day, mon] = event.date.split(' ')
  const titleId = `ev-${event.id}`
  const Icon = event.format === 'live' ? Radio : MapPin
  return (
    <li className="border-b border-hairline">
      <article
        aria-labelledby={titleId}
        className="group relative grid gap-6 py-8 transition-colors duration-200 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-cobalt before:opacity-0 before:transition-opacity hover:bg-surface hover:before:opacity-100 lg:grid-cols-12 lg:gap-8 lg:px-5 lg:py-10"
      >
        {/* When and where */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:col-span-3 lg:flex-col lg:items-start lg:gap-y-2">
          <p className="flex items-baseline gap-2">
            <span className="font-serif text-[40px] leading-none text-ink tabular-nums">{day}</span>
            <span className="text-[15px] font-semibold text-ink">{mon}</span>
          </p>
          <p className="text-[14px] text-meta">
            {dow}, {event.time}
          </p>
          <p className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-hairline bg-surface px-2.5 py-1 text-[12px] font-medium text-body">
            <Icon className="size-3.5" strokeWidth={1.75} aria-hidden />
            {formatLabel(event)}
          </p>
          <p className="text-[13px] text-meta">{TRACKS[event.track].label}</p>
        </div>

        {/* What you leave with, and who's in the room */}
        <div className="min-w-0 lg:col-span-6">
          <h3 id={titleId} className="text-[20px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink sm:text-[22px]">
            {event.title}
          </h3>
          <p className="mt-3 max-w-[38rem] text-[15px] leading-[1.6] text-body">{event.takeaway}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {event.insiders.map((i) => (
              <SpeakerChip key={i.name} insider={i} />
            ))}
          </div>
        </div>

        {/* Seats + action */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between lg:col-span-3 lg:flex-col lg:items-stretch lg:justify-between">
          <SeatsLeft seats={event.seats} taken={event.taken} />
          <button
            type="button"
            disabled={left === 0}
            onClick={() => onReserve(event)}
            aria-describedby={titleId}
            className={cx(btn.primary, 'w-full sm:w-auto lg:w-full')}
          >
            {left === 0 ? 'Fully booked' : 'Reserve Spot'}
          </button>
        </div>
      </article>
    </li>
  )
}
