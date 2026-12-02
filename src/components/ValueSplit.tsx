import { ArrowRight } from 'lucide-react'
import { btn, cx } from './ui'

export type Side = 'students' | 'companies'

const SIDES: Record<
  Side,
  { tab: string; heading: string; points: [string, string][]; cta: string }
> = {
  students: {
    tab: 'For Students',
    heading: 'Sit across from the people doing the job.',
    points: [
      ['Direct access', 'Ask a working ML engineer, designer or growth lead your question, not a recruiter’s brochure.'],
      ['One niche per room', 'Every event is about one skill, so the conversation goes deep instead of wide.'],
      ['Zero fluff', 'No twelve-person panels or stalls. Small rooms, named insiders, real answers.'],
      ['A clear next step', 'Leave knowing what to learn next, which teams hire for it and who to follow up with.'],
    ],
    cta: 'Find your room',
  },
  companies: {
    tab: 'For Companies',
    heading: 'Meet students who already chose your field.',
    points: [
      ['Pre-filtered talent', 'Everyone in the room signed up for your niche, so you skip the general career-fair crowd.'],
      ['Low effort, high impact', 'You bring the insight; we handle the room, the invites and the follow-up list.'],
      ['Employer branding', 'Be the team students remember for teaching them something real, not for the tote bag.'],
      ['Talent pipeline', 'Spot strong students early and stay in touch through future cohorts.'],
    ],
    cta: 'Partner With Us',
  },
}

export function ValueSplit({
  active,
  onActive,
  onStudents,
  onPartner,
}: {
  active: Side
  onActive: (s: Side) => void
  onStudents: () => void
  onPartner: () => void
}) {
  return (
    <section aria-labelledby="split-title" className="border-b border-line">
      <div className="mx-auto max-w-[78rem] lg:border-x lg:border-line">
        <div className="px-4 pb-10 pt-16 sm:px-6 sm:pt-28 lg:px-10">
          <h2
            id="split-title"
            className="max-w-[16ch] text-[clamp(2.1rem,7vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
          >
            Two sides of the same room.
          </h2>

          {/* Mobile toggle */}
          <div role="group" aria-label="Show benefits for" className="mt-8 grid grid-cols-2 border border-line-strong md:hidden">
            {(Object.keys(SIDES) as Side[]).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={active === s}
                aria-controls={s}
                onClick={() => onActive(s)}
                className={cx(
                  'min-h-12 cursor-pointer text-[15px] font-semibold transition-colors',
                  s === 'companies' && 'border-l border-line-strong',
                  active === s ? 'bg-accent text-ink' : 'bg-transparent',
                )}
              >
                {SIDES[s].tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid border-t border-line md:grid-cols-2">
          {(Object.keys(SIDES) as Side[]).map((s) => {
            const d = SIDES[s]
            const isCo = s === 'companies'
            return (
              <div
                key={s}
                id={s}
                className={cx(
                  'scroll-mt-20 flex-col md:flex',
                  active === s ? 'flex' : 'hidden',
                  isCo && 'md:border-l md:border-line',
                )}
              >
                <div aria-hidden className={cx('h-1.5 border-b border-line', isCo ? 'band-product' : 'bg-accent')} />

                <div className="flex flex-1 flex-col px-4 pb-10 pt-8 sm:px-6 lg:px-10 lg:pb-14">
                  <h3 className="max-w-[18ch] text-[26px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[30px]">
                    {d.heading}
                  </h3>
                  <dl className="mt-8 border-t border-line">
                    {d.points.map(([k, text]) => (
                      <div key={k} className="grid gap-1 border-b border-line py-4 lg:grid-cols-[11rem_1fr] lg:gap-5">
                        <dt className="text-[16px] font-semibold">{k}</dt>
                        <dd className="text-[15px] leading-relaxed text-slate">{text}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto pt-8">
                    <button
                      type="button"
                      onClick={isCo ? onPartner : onStudents}
                      className={cx(isCo ? btn.secondary : btn.primary, 'w-full sm:w-auto')}
                    >
                      {d.cta}
                      <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
