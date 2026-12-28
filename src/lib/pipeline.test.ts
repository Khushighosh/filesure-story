import { describe, expect, it } from 'vitest'
import { load, run } from './pipeline'

const acc = (id: string, y: number, revenue: number, filed = `${y + 1}-10-30`, unit = 'lakhs') => ({
  id, form: 'Accounts', filed, unit, revenue, profit: 1,
  financial_year: `${y}-${String(y + 1).slice(2)}`,
})
const story = (filings: unknown[], today = '2000-01-01') => {
  const r = run(JSON.stringify({ filings }), today)
  if (!r.ok) throw new Error(r.error)
  return r
}
const has = (r: ReturnType<typeof story>, what: string) => r.issues.some((i) => i.what.includes(what))

describe('pipeline', () => {
  it('rejects empty, broken and wrong-shaped input', () => {
    for (const text of ['', '{', '{"a":1}', 'null']) expect(load(text).ok).toBe(false)
  })
  it('skips bad records', () => {
    expect(story([null, 5, {}]).skipped).toBe(3)
  })
  it('counts a duplicate once, even with another date format', () => {
    const r = story([acc('a', 2018, 10, '29/10/2019'), acc('a', 2018, 10, '2019-10-29')])
    expect(has(r, 'Duplicate')).toBe(true)
    expect(r.years[0].events).toHaveLength(1)
  })
  it('converts units to rupees', () => {
    expect(story([acc('a', 2018, 2, undefined, 'crores')]).years[0].revenue).toBe(20_000_000)
  })
  it('uses revised accounts', () => {
    const r = story([acc('a', 2018, 10, '2019-10-01'), acc('b', 2018, 12, '2019-12-01')])
    expect(r.years[0].revenue).toBe(1_200_000)
  })
  it('marks a likely unit error', () => {
    const r = story([acc('a', 2018, 600), acc('b', 2019, 8), acc('c', 2020, 1100)])
    expect(r.years[1].revenue).toBe(80_000_000)
    expect(has(r, 'wrong unit')).toBe(true)
  })
  it('leaves missing years empty and flags them', () => {
    const r = story([acc('a', 2018, 10), acc('b', 2020, 12)])
    expect(r.years[1].revenue).toBeNull()
    expect(has(r, 'No accounts for 2019-20')).toBe(true)
  })
  it('flags overdue accounts', () => {
    expect(has(story([acc('a', 2018, 10)], '2021-01-01'), 'overdue')).toBe(true)
  })
  it('flags a loan repaid before registration', () => {
    const loan = (id: string, form: string, filed: string) => ({ id, form, filed, lender: 'X', amount_inr: 5 })
    const r = story([loan('a', 'Loan repaid', '2019-06-30'), loan('b', 'Loan registered', '2020-01-20')])
    expect(has(r, 'before it was registered')).toBe(true)
  })
})
