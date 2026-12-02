import { useCallback, useState } from 'react'
import { EVENTS, seatsLeft, type TetherEvent } from './data/events'
import { Navbar, type Section } from './components/Navbar'
import { Hero } from './components/Hero'
import { Events } from './components/Events'
import { ValueSplit, type Side } from './components/ValueSplit'
import { RsvpModal } from './components/RsvpModal'
import { PartnerModal } from './components/PartnerModal'
import { Footer } from './components/Footer'

export default function App() {
  const [events, setEvents] = useState(EVENTS)
  const [rsvpId, setRsvpId] = useState<string | null>(null)
  const [partnerOpen, setPartnerOpen] = useState(false)
  const [side, setSide] = useState<Side>('students')

  const next = events.find((e) => seatsLeft(e) > 0) ?? events[0]
  const rsvpEvent = events.find((e) => e.id === rsvpId) ?? null

  const navigate = useCallback((s: Section) => {
    if (s !== 'events') setSide(s)
    requestAnimationFrame(() => {
      document.getElementById(s)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', `#${s}`)
    })
  }, [])

  const reserved = (e: TetherEvent) =>
    setEvents((list) => list.map((x) => (x.id === e.id ? { ...x, taken: Math.min(x.seats, x.taken + 1) } : x)))

  const openPartner = () => setPartnerOpen(true)
  const reserve = (e: TetherEvent) => setRsvpId(e.id)

  return (
    <>
      <a
        href="#events"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold"
      >
        Skip to events
      </a>
      <Navbar onNavigate={navigate} onPartner={openPartner} />
      <main>
        <Hero next={next} onReserve={reserve} onExplore={() => navigate('events')} onPartner={openPartner} />
        <Events events={events} onReserve={reserve} />
        <ValueSplit active={side} onActive={setSide} onStudents={() => navigate('events')} onPartner={openPartner} />
      </main>
      <Footer onNavigate={navigate} onPartner={openPartner} />

      <RsvpModal key={rsvpId ?? 'closed'} event={rsvpEvent} onClose={() => setRsvpId(null)} onReserved={reserved} />
      <PartnerModal open={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </>
  )
}
