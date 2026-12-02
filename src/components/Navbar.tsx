import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { btn, container, cx, Wordmark } from './ui'

export type Section = 'events' | 'students' | 'companies'

const LINKS: { id: Section; label: string }[] = [
  { id: 'events', label: 'Upcoming Sessions' },
  { id: 'students', label: 'For Students' },
  { id: 'companies', label: 'For Companies' },
]

export function Navbar({ onNavigate, onPartner }: { onNavigate: (s: Section) => void; onPartner: () => void }) {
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
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas">
      <nav aria-label="Main" className={cx(container, 'flex h-16 items-center gap-2')}>
        <a href="#top" className="mr-auto inline-flex min-h-11 items-center" aria-label="Tether, back to top">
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
                className="inline-flex min-h-11 items-center px-3 text-[14px] font-medium text-body transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button type="button" onClick={onPartner} className={cx(btn.dark, 'min-h-10 px-5 text-[14px] md:ml-3')}>
          Partner With Us
        </button>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-surface md:hidden"
        >
          {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-canvas md:hidden">
          <ul className={cx(container, 'py-2')}>
            {LINKS.map((l) => (
              <li key={l.id} className="border-b border-hairline last:border-b-0">
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.id)
                  }}
                  className="flex min-h-14 items-center justify-between font-serif text-[24px] text-ink"
                >
                  {l.label}
                  <ArrowRight className="size-5 text-meta" strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
