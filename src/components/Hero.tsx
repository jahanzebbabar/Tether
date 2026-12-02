import { ArrowRight } from 'lucide-react'
import { formatLabel, seatsLeft, type TetherEvent } from '../data/events'
import { btn, container, cx, SCARCE_AT, textLink } from './ui'

export function Hero({
  next,
  onReserve,
  onExplore,
  onPartner,
}: {
  next: TetherEvent
  onReserve: (e: TetherEvent) => void
  onExplore: () => void
  onPartner: () => void
}) {
  const left = seatsLeft(next)
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className={cx(container, 'grid gap-12 pb-16 pt-14 sm:pt-20 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-24')}>
        <div className="md:col-span-9">
          <h1
            id="hero-title"
            className="font-serif text-5xl leading-[1.05] [text-wrap:wrap] tracking-[-0.03em] text-ink md:text-7xl"
          >
            Real careers aren&rsquo;t built at <em>career fairs</em>. They&rsquo;re built <em>in&nbsp;the&nbsp;room</em>.
          </h1>
          <p className="mt-7 max-w-[36rem] text-[17px] leading-[1.65] text-body sm:text-[18px]">
            Tether hosts small, skill-specific sessions where university students sit across from the engineers,
            designers and operators already doing the work. One niche per room, named insiders, real questions.
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
            <button type="button" onClick={onExplore} className={btn.primary}>
              Browse Upcoming Sessions
            </button>
            <button type="button" onClick={onPartner} className={textLink}>
              Host a session with your team <span aria-hidden>→</span>
            </button>
          </div>
        </div>

        {/* Margin note: the next room, one click from a seat */}
        <aside
          aria-label="Next session"
          className="border-t border-ink pt-4 md:col-span-3 md:self-end md:mb-2"
        >
          <p className="font-serif text-[22px] leading-[1.2] text-ink">{next.title}</p>
          <p className="mt-2 text-[14px] text-meta">
            Next · {next.date}, {next.time}
            <br />
            {formatLabel(next)}
          </p>
          <p className={cx('mt-3 text-[14px]', left <= SCARCE_AT ? 'font-semibold text-amber-ink' : 'text-body')}>
            {left} of {next.seats} spots left
          </p>
          <button type="button" onClick={() => onReserve(next)} className={cx(textLink, 'mt-1 text-cobalt decoration-cobalt/40 hover:decoration-cobalt')}>
            Reserve a spot <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </button>
        </aside>
      </div>

      {/* Credibility strip */}
      <div className="border-y border-hairline">
        <ul
          className={cx(
            container,
            'flex flex-col gap-2 py-5 text-[14px] text-body sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-0 sm:gap-y-2',
          )}
        >
          {['Curated, small-group sessions in Islamabad and online', '25–40 seats per room', 'Zero fluff'].map((t, i) => (
            <li key={t} className="flex items-center">
              {i > 0 && <span aria-hidden className="mx-4 hidden text-meta sm:inline">•</span>}
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
