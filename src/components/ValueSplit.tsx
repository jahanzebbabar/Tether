import { ArrowRight } from 'lucide-react'
import { btn, container, cx, textLink } from './ui'

const STUDENTS: [string, string][] = [
  ['Learn directly from practitioners', 'Ask a working ML engineer, designer or growth lead your question, not a recruiter with a brochure.'],
  ['Niche skill focus', 'Every session is about one skill, so the conversation goes deep instead of wide.'],
  ['Direct warm intros', 'Leave with a name, a follow-up and a clear idea of what to learn next.'],
]

const COMPANIES: [string, string][] = [
  ['Pre-filtered talent', 'Everyone in the room chose your niche, so you skip the general career-fair crowd.'],
  ['60-minute high-signal format', 'You bring the insight; we handle the room, the invites and the follow-up list.'],
  ['Zero recruiting noise', 'No stalls or tote bags. Teams are remembered for teaching something real.'],
]

export function ValueSplit({ onStudents, onPartner }: { onStudents: () => void; onPartner: () => void }) {
  return (
    <section aria-label="Who Tether is for" className="pb-24">
      <div className={cx(container, 'grid gap-4 md:grid-cols-2 md:gap-0')}>
        {/* Students */}
        <div id="students" className="scroll-mt-20 rounded-2xl border border-hairline bg-surface p-8 sm:p-10 md:rounded-r-none">
          <h2 className="font-serif text-[36px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[42px]">
            For University <em>Students</em>
          </h2>
          <ol className="mt-8">
            {STUDENTS.map(([k, t], i) => (
              <li key={k} className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-hairline py-5">
                <span className="font-serif text-[22px] leading-none text-meta">{i + 1}.</span>
                <div>
                  <p className="text-[16px] font-semibold text-ink">{k}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-body">{t}</p>
                </div>
              </li>
            ))}
          </ol>
          <button type="button" onClick={onStudents} className={cx(textLink, 'mt-4')}>
            Browse upcoming sessions <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </button>
        </div>

        {/* Companies */}
        <div id="companies" className="on-dark scroll-mt-20 rounded-2xl bg-ink p-8 text-on-dark sm:p-10 md:rounded-l-none">
          <h2 className="font-serif text-[36px] leading-[1.08] tracking-[-0.02em] sm:text-[42px]">
            For Companies <em>&amp; Insiders</em>
          </h2>
          <ol className="mt-8">
            {COMPANIES.map(([k, t], i) => (
              <li key={k} className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-on-dark-line py-5">
                <span className="font-serif text-[22px] leading-none text-on-dark-body">{i + 1}.</span>
                <div>
                  <p className="text-[16px] font-semibold text-on-dark">{k}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-on-dark-body">{t}</p>
                </div>
              </li>
            ))}
          </ol>
          <button type="button" onClick={onPartner} className={cx(btn.light, 'mt-6')}>
            Apply to Host
          </button>
        </div>
      </div>
    </section>
  )
}
