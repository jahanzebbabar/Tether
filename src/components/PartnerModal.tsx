import { useId, useState, type FormEvent } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { isEmail, isLinkedIn, submit } from '../lib/submit'
import { btn, cx, Dialog, Field, inputClass } from './ui'

const INTERESTS = [
  { id: 'host', label: 'Host a Niche Session', note: 'Run a small, focused room on your team’s craft.' },
  { id: 'insiders', label: 'Send Company Insiders', note: 'Put your engineers, designers or operators in the room.' },
  { id: 'pipeline', label: 'Talent Pipeline', note: 'Meet students who chose your field before they graduate.' },
] as const

type Values = { name: string; company: string; role: string; contact: string; interests: string[] }
const EMPTY: Values = { name: '', company: '', role: '', contact: '', interests: [] }

export function PartnerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const uid = useId()
  const [v, setV] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const close = () => {
    onClose()
    if (status === 'done') {
      setV(EMPTY)
      setStatus('idle')
    }
  }

  const set = (k: Exclude<keyof Values, 'interests'>) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const toggle = (id: string) => {
    setV((p) => ({
      ...p,
      interests: p.interests.includes(id) ? p.interests.filter((x) => x !== id) : [...p.interests, id],
    }))
    if (errors.interests) setErrors((p) => ({ ...p, interests: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found: typeof errors = {}
    if (!v.name.trim()) found.name = 'Add your name.'
    if (!v.company.trim()) found.company = 'Add your company.'
    if (!v.role.trim()) found.role = 'Add your role.'
    if (!isEmail(v.contact) && !isLinkedIn(v.contact)) found.contact = 'Enter a work email or a linkedin.com/in/ profile link.'
    if (!v.interests.length) found.interests = 'Pick at least one way to get involved.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setStatus('sending')
    await submit('partner', v)
    setStatus('done')
  }

  const fid = (k: keyof Values) => `${uid}-${k}`
  const aria = (k: keyof Values) => ({
    id: fid(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${fid(k)}-error` : undefined,
  })

  return (
    <Dialog open={open} onClose={close} labelledBy={`${uid}-t`}>
      {status === 'done' ? (
        <div>
          <span aria-hidden className="grid size-11 place-items-center rounded-full bg-cobalt text-white">
            <Check className="size-5" strokeWidth={2.25} />
          </span>
          <h2 id={`${uid}-t`} className="mt-5 pr-12 font-serif text-[38px] leading-[1.05] tracking-[-0.02em] text-ink">
            Thanks, <em>{v.name.trim().split(' ')[0]}</em>.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-body">
            We&rsquo;ll get in touch at <strong className="font-semibold text-ink">{v.contact.trim()}</strong> to plan{' '}
            {v.company.trim()}&rsquo;s first session with Tether.
          </p>
          <button type="button" onClick={close} className={cx(btn.dark, 'mt-8 w-full')}>
            Done
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <h2 id={`${uid}-t`} className="pr-12 font-serif text-[36px] leading-[1.05] tracking-[-0.02em] text-ink">
            Partner with Tether
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-body">
            Meet university students who already chose your field. Tell us who you are and we&rsquo;ll shape the session
            with you.
          </p>

          <div className="mt-7 space-y-5">
            <Field label="Name" id={fid('name')} error={errors.name}>
              <input {...aria('name')} className={inputClass} autoComplete="name" value={v.name} onChange={set('name')} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Company" id={fid('company')} error={errors.company}>
                <input {...aria('company')} className={inputClass} autoComplete="organization" value={v.company} onChange={set('company')} />
              </Field>
              <Field label="Role" id={fid('role')} error={errors.role}>
                <input {...aria('role')} className={inputClass} autoComplete="organization-title" value={v.role} onChange={set('role')} />
              </Field>
            </div>
            <Field label="Work email or LinkedIn" id={fid('contact')} error={errors.contact}>
              <input
                {...aria('contact')}
                className={inputClass}
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={v.contact}
                onChange={set('contact')}
              />
            </Field>

            <fieldset aria-describedby={errors.interests ? `${fid('interests')}-error` : undefined}>
              <legend className="text-[14px] font-semibold text-ink">
                Interest area <span className="font-normal text-meta">· pick any</span>
              </legend>
              <div className="mt-2 grid gap-2">
                {INTERESTS.map((it, i) => {
                  const on = v.interests.includes(it.id)
                  return (
                    <label
                      key={it.id}
                      className={cx(
                        'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                        on ? 'border-cobalt bg-cobalt-soft/40' : 'border-hairline bg-surface hover:border-[#c4c4c9]',
                      )}
                    >
                      <input
                        type="checkbox"
                        id={i === 0 ? fid('interests') : undefined}
                        checked={on}
                        onChange={() => toggle(it.id)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden
                        className={cx(
                          'mt-0.5 grid size-5 shrink-0 place-items-center rounded border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt',
                          on ? 'border-cobalt bg-cobalt text-white' : 'border-[#a1a1aa] bg-surface',
                        )}
                      >
                        {on && <Check className="size-3.5" strokeWidth={3} />}
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold text-ink">{it.label}</span>
                        <span className="block text-[14px] text-body">{it.note}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
              {errors.interests && (
                <p id={`${fid('interests')}-error`} className="mt-1.5 text-[13px] font-medium text-error">
                  {errors.interests}
                </p>
              )}
            </fieldset>
          </div>

          <button type="submit" disabled={status === 'sending'} className={cx(btn.primary, 'mt-8 w-full')}>
            {status === 'sending' ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
              </>
            ) : (
              'Send partnership request'
            )}
          </button>
        </form>
      )}
    </Dialog>
  )
}
