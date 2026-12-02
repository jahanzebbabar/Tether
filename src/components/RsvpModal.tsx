import { useId, useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { formatLabel, type TetherEvent } from '../data/events'
import { BACKEND_CONNECTED, isEmail, isPhone, submit } from '../lib/submit'
import { btn, cx, Dialog, Field, inputClass } from './ui'

type Values = { name: string; org: string; email: string; phone: string; question: string }
const EMPTY: Values = { name: '', org: '', email: '', phone: '', question: '' }

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (!v.name.trim()) e.name = 'Add your full name so it appears on your ticket.'
  if (!v.org.trim()) e.org = 'Add your university or organization.'
  if (!isEmail(v.email)) e.email = 'Enter an email like name@university.edu.pk.'
  if (!isPhone(v.phone)) e.phone = 'Enter a WhatsApp number like 0300 1234567.'
  return e
}

const ticketNo = (e: TetherEvent, seat: number) => {
  const n = [...e.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9000, 7) + 1000
  return `TTH-${n}-${String(seat).padStart(3, '0')}`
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
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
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
        <div>
          <h2 id={`${uid}-t`} className="pr-12 font-serif text-[38px] leading-[1.05] tracking-[-0.02em] text-ink">
            You&rsquo;re <em>in the room</em>.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-body">
            Screenshot your ticket.{' '}
            {BACKEND_CONNECTED
              ? 'Session details will follow by email and WhatsApp.'
              : 'Preview: this RSVP is saved on this device only until sign-ups are connected.'}
          </p>

          {/* Ticket */}
          <div className="mt-7 rounded-xl border border-hairline bg-canvas">
            <div className="p-5">
              <p className="font-serif text-[24px] leading-[1.15] text-ink">{event.title}</p>
              <p className="mt-2 text-[14px] text-body">
                {event.date}, {event.time} · {formatLabel(event)}
              </p>
            </div>
            <div className="relative border-t border-dashed border-[#c4c4c9]">
              <span aria-hidden className="absolute -left-2.5 -top-2.5 size-5 rounded-full border border-hairline bg-surface [clip-path:inset(0_0_0_50%)]" />
              <span aria-hidden className="absolute -right-2.5 -top-2.5 size-5 rounded-full border border-hairline bg-surface [clip-path:inset(0_50%_0_0)]" />
            </div>
            <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 p-5">
              <div className="min-w-0">
                <dt className="text-[12px] font-medium text-meta">Attendee</dt>
                <dd className="truncate text-[17px] font-semibold text-ink">{v.name.trim()}</dd>
                <dd className="truncate text-[14px] text-body">{v.org.trim()}</dd>
              </div>
              <div className="text-right">
                <dt className="text-[12px] font-medium text-meta">Seat</dt>
                <dd className="font-serif text-[36px] leading-none text-ink tabular-nums">{String(seat).padStart(2, '0')}</dd>
              </div>
              <dd className="col-span-2 mt-3 text-[12px] font-medium tracking-wide text-meta tabular-nums">
                Admit one · Sample session · {ticketNo(event, seat)}
              </dd>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              setV(EMPTY)
              onClose()
            }}
            className={cx(btn.dark, 'mt-7 w-full')}
          >
            Done
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <h2 id={`${uid}-t`} className="pr-12 font-serif text-[36px] leading-[1.05] tracking-[-0.02em] text-ink">
            Reserve your spot
          </h2>
          <div className="mt-5 border-y border-hairline py-4">
            <p className="text-[16px] font-semibold leading-snug text-ink">{event.title}</p>
            <p className="mt-1 text-[14px] text-meta">
              {event.date}, {event.time} · {formatLabel(event)}
            </p>
            <p className="mt-2 text-[12px] text-meta">Sample session shown for preview.</p>
          </div>

          <div className="mt-6 space-y-5">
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
              <input {...aria('email')} type="email" inputMode="email" autoComplete="email" className={inputClass} value={v.email} onChange={set('email')} />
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

          <button type="submit" disabled={status === 'sending'} className={cx(btn.primary, 'mt-8 w-full')}>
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
