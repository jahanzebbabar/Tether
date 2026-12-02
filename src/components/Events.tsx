import { useState } from 'react'
import { CalendarX } from 'lucide-react'
import { TRACKS, seatsLeft, type TetherEvent, type Track } from '../data/events'
import { EventMeta } from './Pass'
import { btn, cx, InsiderBadge, SeatCells, TrackSwatch, TrackTag } from './ui'

type Filter = 'all' | Track

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'eng', label: TRACKS.eng.label },
  { id: 'product', label: TRACKS.product.label },
  { id: 'business', label: TRACKS.business.label },
]

export function Events({
  events,
  onReserve,
}: {
  events: TetherEvent[]
  onReserve: (e: TetherEvent) => void
}) {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = filter === 'all' ? events : events.filter((e) => e.track === filter)

  return (
    <section id="events" aria-labelledby="events-title" className="border-b border-line">
      <div className="mx-auto max-w-[78rem] lg:border-x lg:border-line">
        <div className="px-4 pb-8 pt-16 sm:px-6 sm:pt-28 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2
              id="events-title"
              className="text-[clamp(2.1rem,7vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
            >
              Pick your room.
            </h2>
            <p className="max-w-[27rem] text-[16px] leading-relaxed text-slate">
              Every event is scoped to one skill, with the insiders named up front. Seats are capped so
              everyone gets their question in.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter events by track"
            className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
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
                    'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors',
                    active ? 'border-accent bg-accent text-ink' : 'border-line-strong bg-transparent hover:border-ink',
                  )}
                >
                  {f.id !== 'all' && <TrackSwatch track={f.id} className="h-3 w-5" />}
                  {f.label}
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-[13px] text-slate" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? 'event' : 'events'}
            {filter !== 'all' && ` in ${TRACKS[filter].label}`}. Sample line-up; the real schedule drops
            on Instagram.
          </p>
        </div>

        {shown.length === 0 ? (
          <div className="flex flex-col items-start gap-3 border-t border-line px-4 py-14 sm:px-6 lg:px-10">
            <CalendarX className="size-6" strokeWidth={1.75} aria-hidden />
            <p className="text-[19px] font-semibold">No events in this track yet.</p>
            <button type="button" onClick={() => setFilter('all')} className={btn.secondary}>
              See all events
            </button>
          </div>
        ) : (
          <ol className="border-t border-line">
            {shown.map((e) => (
              <EventRow key={e.id} event={e} onReserve={onReserve} />
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

function EventRow({ event, onReserve }: { event: TetherEvent; onReserve: (e: TetherEvent) => void }) {
  const left = seatsLeft(event)
  const [dow, day, mon] = event.date.split(' ')
  const titleId = `ev-${event.id}`
  return (
    <li className="border-b border-line last:border-b-0">
      <article
        aria-labelledby={titleId}
        className="grid gap-5 px-4 py-8 sm:px-6 md:grid-cols-12 md:gap-6 lg:px-10 lg:py-10"
      >
        {/* Date block */}
        <div className="flex items-center gap-4 md:col-span-2 md:flex-col md:items-start md:gap-1">
          <p className="flex items-baseline gap-2 md:flex-col md:gap-0">
            <span className="text-[44px] font-medium leading-none tracking-[-0.03em] tabular-nums md:text-[56px]">
              {day}
            </span>
            <span className="text-[14px] font-semibold uppercase tracking-[0.06em] text-slate">
              {mon} · {dow}
            </span>
          </p>
        </div>

        {/* Main */}
        <div className="min-w-0 md:col-span-6">
          <h3
            id={titleId}
            className="text-[22px] font-semibold leading-[1.15] tracking-[-0.015em] sm:text-[26px]"
          >
            {event.title}
          </h3>
          <EventMeta event={event} className="mt-2.5" />
          <div className="mt-2">
            <TrackTag track={event.track} />
          </div>
          <div className="mt-5 grid gap-3 sm:max-md:grid-cols-2 lg:grid-cols-2">
            {event.insiders.map((i) => (
              <InsiderBadge key={i.name} insider={i} track={event.track} />
            ))}
          </div>
        </div>

        {/* Seats + action */}
        <div className="flex flex-col gap-4 border-t border-line pt-5 md:col-span-4 md:border-l md:border-line md:border-t-0 md:pl-6 md:pt-0 lg:pl-8">
          <SeatCells seats={event.seats} taken={event.taken} compact />
          <button
            type="button"
            disabled={left === 0}
            onClick={() => onReserve(event)}
            aria-describedby={titleId}
            className={cx(btn.secondary, 'w-full md:mt-auto')}
          >
            {left === 0 ? 'Fully booked' : 'Reserve Spot'}
          </button>
        </div>
      </article>
    </li>
  )
}

