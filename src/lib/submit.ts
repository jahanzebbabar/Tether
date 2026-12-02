// MVP capture: submissions are kept in localStorage until a backend is chosen.
// Swap the body of `submit` for a real endpoint (Formspree, a Google Sheet,
// Supabase…) without touching the components.

// Flip to true once `submit` posts to a real backend; copy that promises follow-up depends on it.
export const BACKEND_CONNECTED = false

export type FormKind = 'rsvp' | 'partner' | 'waitlist'

export async function submit(kind: FormKind, data: Record<string, unknown>) {
  await new Promise((r) => setTimeout(r, 650))
  try {
    const key = `tether:${kind}`
    const prev = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[]
    prev.push({ ...data, at: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(prev))
  } catch {
    // Storage can be unavailable (private mode); the confirmation still shows.
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

// Accepts 03xx xxxxxxx, +92 3xx xxxxxxx and other international numbers.
export const isPhone = (v: string) => {
  const digits = v.replace(/[^\d]/g, '')
  return digits.length >= 10 && digits.length <= 15
}

export const isLinkedIn = (v: string) => /linkedin\.com\/in\/[\w-]+/i.test(v)
