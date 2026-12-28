import type { Filing, Issue, RawFiling, Year } from './types'

const MAX_CHARS = 2_000_000
const UNITS: Record<string, number> = { rupees: 1, lakhs: 1e5, crores: 1e7 }

type NewIssue = Omit<Issue, 'id' | 'original' | 'used' | 'filingIds' | 'fy'> & Partial<Issue>
const addIssue = (list: Issue[], i: NewIssue) =>
  list.push({ original: null, used: null, filingIds: [], fy: null, ...i, id: `issue-${list.length + 1}` })

const isObject = (v: unknown): v is RawFiling => typeof v === 'object' && v !== null && !Array.isArray(v)

export function load(text: string) {
  if (!text.trim()) return { ok: false as const, error: 'The file is empty.' }
  if (text.length > MAX_CHARS) return { ok: false as const, error: 'The file is larger than 2 MB.' }
  try {
    const data: unknown = JSON.parse(text)
    if (!isObject(data) || !Array.isArray(data.filings))
      return { ok: false as const, error: 'The file needs a "filings" list.' }
    const company = typeof data.company === 'string' ? data.company : 'Unnamed company'
    return { ok: true as const, company, filings: data.filings as unknown[] }
  } catch {
    return { ok: false as const, error: 'This is not valid JSON.' }
  }
}

export function validate(items: unknown[]) {
  const good = items.filter(
    (f): f is RawFiling => isObject(f) && typeof f.id === 'string' && typeof f.form === 'string',
  )
  return { good, skipped: items.length - good.length }
}

function toIsoDate(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const dmy = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  const iso = dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : v
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null
  const d = new Date(`${iso}T00:00:00Z`)
  return !isNaN(d.getTime()) && d.toISOString().startsWith(iso) ? iso : null
}

export function normalise(raws: RawFiling[]) {
  const issues: Issue[] = []
  const filings: Filing[] = raws.map((raw) => {
    const id = raw.id as string
    const factor = UNITS[String(raw.unit)]
    const money = (v: unknown) => (typeof v === 'number' && factor ? Math.round(v * factor) : null)
    const filed = toIsoDate(raw.filed)
    const fy = typeof raw.financial_year === 'string' && /^\d{4}-\d{2}$/.test(raw.financial_year)
      ? raw.financial_year : null
    if (!filed)
      addIssue(issues, { what: 'Unreadable filing date', original: String(raw.filed), reason: 'Date not recognised.', confidence: 'unknown', filingIds: [id] })
    if (raw.form === 'Accounts' && (!factor || !fy))
      addIssue(issues, { what: 'Incomplete accounts', reason: 'The unit or financial year is missing or unknown.', confidence: 'unknown', filingIds: [id] })
    return { id, form: raw.form as string, filed, fy, revenue: money(raw.revenue), profit: money(raw.profit), raw }
  })
  return { filings, issues }
}

const startYear = (fy: string) => Number(fy.slice(0, 4))
const fyName = (y: number) => `${y}-${String((y + 1) % 100).padStart(2, '0')}`
const fyOfDate = (iso: string) => fyName(Number(iso.slice(0, 4)) - (Number(iso.slice(5, 7)) < 4 ? 1 : 0))
export const rupees = (n: number) => {
  const sign = n < 0 ? '−' : ''
  const a = Math.abs(n)
  return a >= 1e7 ? `${sign}₹${+(a / 1e7).toFixed(2)} crore` : `${sign}₹${+(a / 1e5).toFixed(2)} lakh`
}
export function detectIssues(input: Filing[], today: string) {
  const issues: Issue[] = []

  // exact duplicates (after dates and units are normalised)
  const seen = new Set<string>()
  const unique = input.filter((f) => {
    const { raw, ...clean } = f
    const key = JSON.stringify([clean, { ...raw, filed: f.filed }])
    if (!seen.has(key)) return seen.add(key)
    addIssue(issues, { what: 'Duplicate filing', original: 'Listed more than once', used: 'Counted once', reason: 'Same ID and same content.', confidence: 'certain', filingIds: [f.id], fy: f.fy })
    return false
  })

  // one set of accounts per year: the latest filed wins
  const accounts = new Map<string, Filing>()
  const sorted = unique.filter((f) => f.form === 'Accounts' && f.fy)
    .sort((a, b) => (a.filed ?? '').localeCompare(b.filed ?? ''))
  for (const f of sorted) {
    const old = accounts.get(f.fy!)
    if (old)
      addIssue(issues, { what: 'Accounts filed twice', original: old.revenue === null ? null : `Revenue ${rupees(old.revenue)}`, used: f.revenue === null ? null : `Revenue ${rupees(f.revenue)}`, reason: 'The later filing replaces the earlier one.', confidence: 'likely', filingIds: [old.id, f.id], fy: f.fy })
    accounts.set(f.fy!, f)
  }

  // values about 100 times smaller than both neighbouring years
  const rows = [...accounts.values()].sort((a, b) => a.fy!.localeCompare(b.fy!))
  const fixed = rows.map((f, i) => {
    const prev = rows[i - 1]?.revenue
    const next = rows[i + 1]?.revenue
    const v = f.revenue
    if (!v || !prev || !next) return f
    const low = Math.min(prev, next)
    const high = Math.max(prev, next)
    if (v >= low / 20 || v * 100 < low / 2 || v * 100 > high * 2) return f
    addIssue(issues, { what: 'Likely wrong unit', original: `Revenue ${rupees(v)}`, used: `Revenue ${rupees(v * 100)} (assumed)`, reason: 'About 100 times smaller than the years around it. Profit is scaled the same way.', confidence: 'likely', filingIds: [f.id], fy: f.fy })
    return { ...f, revenue: v * 100, profit: f.profit === null ? null : f.profit * 100 }
  })

  // gaps in accounts and annual returns
  if (fixed.length) {
    const first = startYear(fixed[0].fy!)
    const last = startYear(fixed[fixed.length - 1].fy!)
    for (let y = first; y <= last; y++) {
      const fy = fyName(y)
      for (const form of ['Accounts', 'Annual return'])
        if (!unique.some((f) => f.form === form && f.fy === fy))
          addIssue(issues, { what: `No ${form.toLowerCase()} for ${fy}`, reason: 'Not in this data. It may or may not have been filed.', confidence: 'unknown', fy })
    }
    // rough due date: 31 October after the year ends (extensions are possible)
    for (let y = last + 1; `${y + 1}-10-31` < today && y < last + 6; y++)
      addIssue(issues, { what: `Accounts for ${fyName(y)} may be overdue`, reason: 'Not in this data, and the usual due date has passed.', confidence: 'unknown', fy: fyName(y) })
  }

  // a loan repaid before it was registered
  for (const r of unique.filter((f) => f.form === 'Loan repaid' && f.filed)) {
    const match = unique.filter((f) => f.form === 'Loan registered' && f.filed &&
      f.raw.lender === r.raw.lender && f.raw.amount_inr === r.raw.amount_inr)
    if (match.length && match.every((l) => l.filed! > r.filed!))
      addIssue(issues, { what: 'Loan repaid before it was registered', original: `Repaid ${r.filed}, registered ${match[0].filed}`, reason: 'One of the dates is probably wrong. Nothing was changed.', confidence: 'unknown', filingIds: [r.id, match[0].id], fy: fyOfDate(r.filed!) })
  }

  const filings = unique
    .filter((f) => f.form !== 'Accounts' || !f.fy || accounts.get(f.fy) === f)
    .map((f) => fixed.find((x) => x.raw === f.raw) ?? f)
  return { filings, issues }
}

export function buildStory(filings: Filing[], issues: Issue[]): Year[] {
  const yearOf = (f: Filing) => f.fy ?? (f.filed ? fyOfDate(f.filed) : null)
  const starts = filings.map(yearOf).filter((y): y is string => y !== null).map(startYear)
  if (!starts.length) return []
  const first = Math.min(...starts)
  const length = Math.min(Math.max(...starts) - first + 1, 200)
  return Array.from({ length }, (_, i) => {
    const fy = fyName(first + i)
    const events = filings.filter((f) => yearOf(f) === fy)
      .sort((a, b) => (a.filed ?? '').localeCompare(b.filed ?? ''))
    const accounts = events.find((f) => f.form === 'Accounts')
    return {
      fy, events,
      revenue: accounts?.revenue ?? null,
      profit: accounts?.profit ?? null,
      issueIds: issues.filter((x) => x.fy === fy).map((x) => x.id),
    }
  })
}

export function run(text: string, today: string) {
  const loaded = load(text)
  if (!loaded.ok) return loaded
  const { good, skipped } = validate(loaded.filings)
  const n = normalise(good)
  const d = detectIssues(n.filings, today)
  const issues = [...n.issues, ...d.issues].map((x, i) => ({ ...x, id: `issue-${i + 1}` }))
  return { ok: true as const, company: loaded.company, skipped, issues, years: buildStory(d.filings, issues) }
}
