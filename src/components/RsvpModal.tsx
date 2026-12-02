import { useId, useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import type { TetherEvent } from '../data/events'
import { BACKEND_CONNECTED, isEmail, isPhone, submit } from '../lib/submit'
import { EventMeta, PassCard, passNumber } from './Pass'
import { btn, cx, Dialog, Field, inputClass, TrackTag } from './ui'

type Values = { name: string; org: string; email: string; phone: string; question: string }
const EMPTY: Values = { name: '', org: '', email: '', phone: '', question: '' }

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (!v.name.trim()) e.name = 'Add your full name so it prints on your pass.'
  if (!v.org.trim()) e.org = 'Add your university or organization.'
  if (!isEmail(v.email)) e.email = 'Enter an email like name@university.edu.pk.'
  if (!isPhone(v.phone)) e.phone = 'Enter a WhatsApp number like 0300 1234567.'
  return e
}

export function RsvpModal({
  event,
  onClose,
  onReserved,
}: {
  event: TetherEvent | null
  onClose: () => void
  onReserved: (e: TetherEvent) => void
}) {
  const uid = useId()
  const [v, setV] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [seat, setSeat] = useState(0)


  if (!event) return <Dialog open={false} onClose={onClose} labelledBy={`${uid}-t`}>{null}</Dialog>

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    await submit('rsvp', { event: event.id, ...v })
    setSeat(event.taken + 1)
    onReserved(event)
    setStatus('done')
  }

  const fid = (k: keyof Values) => `${uid}-${k}`
  const aria = (k: keyof Values) => ({
    id: fid(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${fid(k)}-error` : undefined,
  })

  return (
    <Dialog open onClose={onClose} labelledBy={`${uid}-t`}>
      {status === 'done' ? (
        <div className="px-5 pb-7 pt-6 sm:px-7">
          <h2 id={`${uid}-t`} className="pr-12 text-[28px] font-semibold leading-none tracking-[-0.03em]">
            You&rsquo;re in.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate">
            Here&rsquo;s your pass. Screenshot it.{' '}
            {BACKEND_CONNECTED
              ? 'Event details will follow by email and WhatsApp.'
              : 'Preview: this RSVP is saved on this device only until sign-ups are connected.'}
          </p>

          <div aria-hidden className="mt-6 h-2 border border-line-strong bg-wash" />
          <div className="pass-print mx-3">
            <PassCard
              event={event}
              titleAs="p"
              footer={
                <>
                  <span>Admit one</span>
                  <span>
                    {passNumber(event)}-{String(seat).padStart(3, '0')}
                  </span>
                </>
              }
            >
              <dl className="mt-5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 border-t border-line pt-4">
                <div className="min-w-0">
                  <dt className="text-[12px] text-slate">Attendee</dt>
                  <dd className="truncate text-[20px] font-semibold leading-tight tracking-[-0.02em]">
                    {v.name.trim()}
                  </dd>
                  <dd className="truncate text-[14px] text-slate">{v.org.trim()}</dd>
                </div>
                <div className="text-right">
                  <dt className="text-[12px] text-slate">Seat</dt>
                  <dd className="bg-accent px-2 text-[28px] font-semibold leading-tight tabular-nums">
                    {String(seat).padStart(2, '0')}
                  </dd>
                </div>
              </dl>
            </PassCard>
          </div>

          <button
            type="button"
            onClick={() => {
              setV(EMPTY)
              onClose()
            }}
            className={cx(btn.secondary, 'mt-7 w-full')}
          >
            Done
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} className="px-5 pb-7 pt-6 sm:px-7">
          <h2 id={`${uid}-t`} className="pr-12 text-[26px] font-semibold leading-[1.02] tracking-[-0.03em]">
            Reserve your spot
          </h2>
          <div className="mt-4 border border-line bg-wash p-3.5">
            <TrackTag track={event.track} />
            <p className="mt-1.5 text-[16px] font-semibold leading-snug">{event.title}</p>
            <EventMeta event={event} className="mt-1.5 text-[13px]" />
            <p className="mt-2 border-t border-line pt-2 text-[12px] text-slate">Sample event shown for preview.</p>
          </div>

          <div className="mt-6 space-y-4">
            <Field label="Full name" id={fid('name')} error={errors.name}>
              <input {...aria('name')} className={inputClass} autoComplete="name" value={v.name} onChange={set('name')} />
            </Field>
            <Field label="University / organization" id={fid('org')} error={errors.org}>
              <input
                {...aria('org')}
                className={inputClass}
                autoComplete="organization"
                placeholder="e.g. NUST, FAST, COMSATS"
                value={v.org}
                onChange={set('org')}
              />
            </Field>
            <Field label="Email" id={fid('email')} error={errors.email}>
              <input
                {...aria('email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                className={inputClass}
                value={v.email}
                onChange={set('email')}
              />
            </Field>
            <Field label="WhatsApp number" id={fid('phone')} error={errors.phone}>
              <input
                {...aria('phone')}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0300 1234567"
                className={inputClass}
                value={v.phone}
                onChange={set('phone')}
              />
            </Field>
            <Field label="What do you want to ask the speakers?" hint="Optional" id={fid('question')}>
              <input
                id={fid('question')}
                className={inputClass}
                maxLength={140}
                placeholder="One line is enough"
                value={v.question}
                onChange={set('question')}
              />
            </Field>
          </div>

          <button type="submit" disabled={status === 'sending'} className={cx(btn.primary, 'mt-7 w-full')}>
            {status === 'sending' ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden /> Reserving…
              </>
            ) : (
              'Reserve my spot'
            )}
          </button>
        </form>
      )}
    </Dialog>
  )
}
