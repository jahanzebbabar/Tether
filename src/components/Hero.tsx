import { ArrowRight } from 'lucide-react'
import { seatsLeft, type TetherEvent } from '../data/events'
import { Clip, PassCard, Strap, passNumber } from './Pass'
import { btn, cx, InsiderBadge, SeatCells } from './ui'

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
  const full = seatsLeft(next) === 0
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="mx-auto grid max-w-[78rem] grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:border-x lg:border-line">
        {/* Thesis */}
        <div className="px-4 pb-4 pt-5 sm:px-6 sm:pb-8 sm:pt-14 lg:col-span-7 lg:border-r lg:border-line lg:px-10 lg:pb-16 lg:pt-20">
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,10.6vw,5.6rem)] font-semibold leading-[1] tracking-[-0.035em]"
          >
            Meet the people doing the job you want.
          </h1>
          <p className="mt-3 max-w-[34rem] text-[16px] leading-[1.5] text-slate sm:mt-6 sm:text-[19px] sm:leading-[1.55]">
            Career fairs hand you a brochure. Tether puts you in a small room with the engineers,
            designers and operators already doing the work<span className="max-sm:hidden">: one skill niche per event, real
            questions, real connections</span>.
          </p>
          <div className="mt-8 hidden flex-wrap gap-3 lg:flex">
            <button type="button" onClick={onExplore} className={btn.primary}>
              Explore Upcoming Events
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
            </button>
            <button type="button" onClick={onPartner} className={btn.secondary}>
              Host / Partner as a Company
            </button>
          </div>
        </div>

        {/* The next event, hanging on its lanyard */}
        <div className="border-t border-line bg-paper px-4 pb-10 sm:px-6 lg:col-span-5 lg:border-t-0 lg:px-10 lg:pb-16">
          <div className="pass-hang mx-auto max-w-[23rem]">
            <Strap className="h-5 sm:h-12 lg:h-20" />
            <Clip />
            <PassCard
              event={next}
              titleAs="h2"
              footer={
                <>
                  <span>Sample · next event</span>
                  <span>{passNumber(next)}</span>
                </>
              }
            >
              <div className="mt-3 space-y-2 border-t border-line pt-3 sm:mt-5 sm:space-y-3 sm:pt-4">
                <p className="text-[13px] font-semibold max-sm:sr-only">In the room</p>
                {next.insiders.map((i) => (
                  <InsiderBadge key={i.name} insider={i} track={next.track} />
                ))}
              </div>
              <div className="mt-3 border-t border-line pt-3 sm:mt-5 sm:pt-4">
                <SeatCells seats={next.seats} taken={next.taken} compact lit />
              </div>
              <button
                type="button"
                onClick={() => onReserve(next)}
                disabled={full}
                className={cx(btn.primary, 'mt-4 w-full sm:mt-5')}
              >
                {full ? 'Fully booked' : 'Reserve Spot'}
              </button>
            </PassCard>
          </div>
        </div>

        {/* Mobile CTAs follow the pass */}
        <div className="flex flex-col gap-3 border-t border-line px-4 py-6 sm:flex-row sm:px-6 lg:hidden">
          <button type="button" onClick={onExplore} className={cx(btn.primary, 'w-full sm:w-auto')}>
            Explore Upcoming Events
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </button>
          <button type="button" onClick={onPartner} className={cx(btn.secondary, 'w-full sm:w-auto')}>
            Host / Partner as a Company
          </button>
        </div>
      </div>

      {/* Proof strip */}
      <div className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-[78rem] flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <p className="text-[15px] font-medium text-ink">
            Connecting students from top universities with insiders at leading tech &amp; product teams.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-slate">
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 bg-accent" />
              One niche per room
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 bg-accent" />
              Named insiders
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 bg-accent" />
              Islamabad + live online
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
