import { useId, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { INSTAGRAM_URL } from '../data/events'
import { isEmail, submit } from '../lib/submit'
import { btn, container, cx, inputClass, InstagramIcon, Wordmark } from './ui'

const YEAR = new Date().getFullYear()

export function Footer() {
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

  return (
    <footer className="border-t border-hairline">
      {/* Cohort waitlist */}
      <div className={cx(container, 'grid gap-8 py-24 md:grid-cols-12 md:items-end')}>
        <div className="md:col-span-6">
          <h2 className="font-serif text-[40px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[48px]">
            Insider-led <em>cohorts</em> are next.
          </h2>
          <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.65] text-body">
            Skill-specific cohorts and courses taught by the people in the room. Join the list for early access.
          </p>
        </div>
        <div className="md:col-span-6">
          {status === 'done' ? (
            <p role="status" className="flex items-center gap-3 rounded-lg border border-hairline bg-surface p-4 text-[15px] text-ink">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-cobalt text-white">
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              You&rsquo;re on the early-access list. We&rsquo;ll email {email.trim()} first.
            </p>
          ) : (
            <form noValidate onSubmit={onSubmit}>
              <label htmlFor={`${uid}-email`} className="text-[14px] font-semibold text-ink">
                Email for early access
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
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
                <button type="submit" disabled={status === 'sending'} className={cx(btn.dark, 'shrink-0')}>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden /> Joining…
                    </>
                  ) : (
                    'Join the waitlist'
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

      <div className="border-t border-hairline">
        <div className={cx(container, 'flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between')}>
          <div className="flex items-center gap-4">
            <Wordmark />
            <p className="text-[14px] text-meta">© {YEAR} Tether · Islamabad, Pakistan</p>
          </div>
          {INSTAGRAM_URL ? (
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-[0.3em] hover:decoration-ink sm:self-auto"
          >
            <InstagramIcon className="size-5" />
            Follow Tether on Instagram
            <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden />
          </a>
          ) : (
            <p className="inline-flex min-h-11 items-center gap-2 text-[15px] text-meta">
              <InstagramIcon className="size-5" />
              Instagram handle coming soon
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
