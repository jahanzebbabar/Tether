import { useId, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { INSTAGRAM_URL } from '../data/events'
import { isEmail, submit } from '../lib/submit'
import { btn, cx, inputClass, InstagramIcon, Wordmark } from './ui'
import type { Section } from './Navbar'

const YEAR = new Date().getFullYear()

export function Footer({ onNavigate, onPartner }: { onNavigate: (s: Section) => void; onPartner: () => void }) {
  const uid = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isEmail(email)) {
      setError('Enter an email like name@university.edu.pk.')
      return
    }
    setError('')
    setStatus('sending')
    await submit('waitlist', { email })
    setStatus('done')
  }

  const link = 'inline-flex min-h-11 items-center whitespace-nowrap text-[15px] text-ink hover:underline'

  return (
    <footer className="border-t border-line bg-paper text-ink">
      {/* Waitlist strip */}
      <div className="border-b border-line bg-wash">
        <div className="mx-auto grid max-w-[78rem] gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:border-x lg:border-line lg:px-10">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(2rem,6.4vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Cohorts are next.
            </h2>
            <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-slate">
              Skill-specific cohorts &amp; insider-led courses launching soon. Get early access.
            </p>
          </div>
          <div className="lg:col-span-6 lg:self-end">
            {status === 'done' ? (
              <p role="status" className="flex items-center gap-3 border border-line-strong bg-stock p-4 text-[16px] font-medium">
                <span aria-hidden className="grid size-8 shrink-0 place-items-center bg-accent text-ink">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                You&rsquo;re on the early-access list. We&rsquo;ll email {email.trim()} first.
              </p>
            ) : (
              <form noValidate onSubmit={onSubmit}>
                <label htmlFor={`${uid}-email`} className="text-[14px] font-semibold">
                  Email
                </label>
                <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
                  <input
                    id={`${uid}-email`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@university.edu.pk"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${uid}-err` : undefined}
                    className={cx(inputClass, 'flex-1')}
                  />
                  <button type="submit" disabled={status === 'sending'} className={cx(btn.primary, 'shrink-0')}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden /> Joining…
                      </>
                    ) : (
                      'Get early access'
                    )}
                  </button>
                </div>
                {error && (
                  <p id={`${uid}-err`} className="mt-2 flex items-center gap-1.5 text-[14px] font-medium text-error">
                    <AlertCircle className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer base */}
      <div className="mx-auto max-w-[78rem] px-4 py-10 sm:px-6 lg:border-x lg:border-line lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-[22rem] text-[14px] leading-relaxed text-slate">
              Niche, skill-specific events connecting university students in Pakistan with industry insiders.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 sm:flex sm:flex-wrap sm:gap-x-8">
              <li>
                <a href="#events" onClick={(e) => (e.preventDefault(), onNavigate('events'))} className={link}>
                  Events
                </a>
              </li>
              <li>
                <a href="#students" onClick={(e) => (e.preventDefault(), onNavigate('students'))} className={link}>
                  For Students
                </a>
              </li>
              <li>
                <a href="#companies" onClick={(e) => (e.preventDefault(), onNavigate('companies'))} className={link}>
                  For Companies
                </a>
              </li>
              <li>
                <button type="button" onClick={onPartner} className={cx(link, 'cursor-pointer')}>
                  Partner With Us
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-slate">© {YEAR} Tether. Islamabad, Pakistan.</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 self-start rounded-[3px] border border-line-strong px-4 text-[15px] font-medium hover:border-ink"
          >
            <InstagramIcon className="size-5" />
            Follow Tether on Instagram
            <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
