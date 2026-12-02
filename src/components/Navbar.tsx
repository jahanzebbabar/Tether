import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { btn, cx, Wordmark } from './ui'

export type Section = 'events' | 'students' | 'companies'

const LINKS: { id: Section; label: string }[] = [
  { id: 'events', label: 'Events' },
  { id: 'students', label: 'For Students' },
  { id: 'companies', label: 'For Companies' },
]

export function Navbar({
  onNavigate,
  onPartner,
}: {
  onNavigate: (s: Section) => void
  onPartner: () => void
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (s: Section) => {
    setOpen(false)
    onNavigate(s)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[78rem] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="mr-auto inline-flex min-h-11 items-center rounded-[2px]" aria-label="Tether, back to top">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.id)
                }}
                className="rounded-[3px] px-3 py-2 text-[15px] font-medium hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button type="button" onClick={onPartner} className={cx(btn.secondary, 'max-lg:hidden ml-3 min-h-11')}>
          Partner With Us
        </button>
        <a
          href="#events"
          onClick={(e) => {
            e.preventDefault()
            go('events')
          }}
          className={cx(btn.primary, 'min-h-11 px-4 max-[359px]:hidden')}
        >
          Join Next Event
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="grid size-11 cursor-pointer place-items-center rounded-[3px] border border-line-strong lg:hidden"
        >
          {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper lg:hidden">
          <ul className="mx-auto max-w-[78rem] px-4 sm:px-6">
            {LINKS.map((l) => (
              <li key={l.id} className="border-b border-line md:hidden">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                  className="flex min-h-14 items-center justify-between text-[19px] font-semibold"
                >
                  {l.label}
                  <ArrowRight className="size-5" strokeWidth={1.75} />
                </a>
              </li>
            ))}
            <li className="py-4">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onPartner()
                }}
                className={cx(btn.secondary, 'w-full')}
              >
                Partner With Us
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
