// Sample line-up for the MVP. Every person, company and event below is
// fictional placeholder content. Replace it with the real schedule before launch.

export type Track = 'eng' | 'product' | 'business'

export const TRACKS: Record<Track, { label: string; short: string }> = {
  eng: { label: 'Engineering & AI', short: 'Eng & AI' },
  product: { label: 'Product & Design', short: 'Product & Design' },
  business: { label: 'Business & Growth', short: 'Business & Growth' },
}

export type Insider = {
  name: string
  role: string
  company: string
}

export type TetherEvent = {
  id: string
  track: Track
  title: string
  date: string // display date
  time: string
  format: 'in-person' | 'live'
  venue: string
  seats: number
  taken: number
  takeaway: string
  insiders: Insider[]
}

export const EVENTS: TetherEvent[] = [
  {
    id: 'ai-beyond-resume',
    track: 'eng',
    title: 'Breaking into AI Engineering: Beyond the Resume',
    date: 'Thu 17 Dec',
    time: '6:30 PM',
    format: 'in-person',
    venue: 'Islamabad',
    seats: 30,
    taken: 22,
    takeaway: 'What ML teams in Pakistan actually screen for, which portfolio projects get a second look, and how to talk about models you shipped, not courses you finished.',
    insiders: [
      { name: 'Hamza Qureshi', role: 'ML Engineer', company: 'Neelum Labs' },
      { name: 'Sana Iqbal', role: 'Applied Scientist', company: 'Qalam Pay' },
    ],
  },
  {
    id: 'portfolio-hiring-managers',
    track: 'product',
    title: 'Your First Product Portfolio: What Hiring Managers Actually Read',
    date: 'Sat 19 Dec',
    time: '8:00 PM',
    format: 'live',
    venue: 'Live session',
    seats: 40,
    taken: 21,
    takeaway: 'Bring a case study and leave with a hiring manager’s read on it: what to cut, what to lead with, and how to show your thinking in five minutes.',
    insiders: [
      { name: 'Mahnoor Raza', role: 'Senior Product Designer', company: 'Pinwheel Studio' },
      { name: 'Omer Farooq', role: 'Group Product Manager', company: 'Tarseel' },
    ],
  },
  {
    id: 'growth-rupee-budget',
    track: 'business',
    title: 'Growth Marketing on a Rupee Budget',
    date: 'Tue 22 Dec',
    time: '6:00 PM',
    format: 'in-person',
    venue: 'Islamabad',
    seats: 35,
    taken: 30,
    takeaway: 'How local startups find their first 10,000 users without paid ads: WhatsApp communities, campus ambassadors and referral loops that actually convert.',
    insiders: [
      { name: 'Zainab Malik', role: 'Head of Growth', company: 'Saffron Grid' },
      { name: 'Danish Khan', role: 'Founder', company: 'Kahwa Commerce' },
    ],
  },
  {
    id: 'payment-rails-backend',
    track: 'eng',
    title: 'Backend at Scale: What Payment Rails Teach You',
    date: 'Sun 10 Jan',
    time: '7:00 PM',
    format: 'live',
    venue: 'Live session',
    seats: 40,
    taken: 14,
    takeaway: 'Idempotency, retries and reconciliation explained through real payment failures, and the backend fundamentals interviewers probe in system design rounds.',
    insiders: [{ name: 'Bilal Akhtar', role: 'Staff Engineer', company: 'Qalam Pay' }],
  },
  {
    id: 'ux-research-bilingual',
    track: 'product',
    title: 'UX Research in Urdu and English: Designing for Real Users',
    date: 'Thu 14 Jan',
    time: '6:30 PM',
    format: 'in-person',
    venue: 'Islamabad',
    seats: 25,
    taken: 13,
    takeaway: 'Running interviews in Urdu and English, recruiting real users on a student budget, and turning field notes into decisions a product team will act on.',
    insiders: [
      { name: 'Hira Javed', role: 'UX Researcher', company: 'Barakah Health' },
      { name: 'Aleena Shah', role: 'Design Lead', company: 'Neelum Labs' },
    ],
  },
  {
    id: 'intern-to-associate-vc',
    track: 'business',
    title: 'From Intern to Associate: Breaking into Startups & Venture',
    date: 'Sat 16 Jan',
    time: '5:00 PM',
    format: 'in-person',
    venue: 'Islamabad',
    seats: 30,
    taken: 28,
    takeaway: 'What associates actually do all week, how to write an investment memo as a student, and the internship paths that lead into startups and venture.',
    insiders: [
      { name: 'Usman Tariq', role: 'Associate', company: 'Kohsar Ventures' },
      { name: 'Rabia Anwar', role: 'Operations Lead', company: 'Tarseel' },
    ],
  },
]

export const seatsLeft = (e: TetherEvent) => Math.max(0, e.seats - e.taken)

export const formatLabel = (e: TetherEvent) =>
  e.format === 'in-person' ? `In-Person • ${e.venue}` : 'Live Session • Online'

// Set to Tether's real Instagram profile URL; the footer shows a placeholder until then.
export const INSTAGRAM_URL: string | null = null
