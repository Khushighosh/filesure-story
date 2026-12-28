export type RawFiling = Record<string, unknown>

export type Filing = {
  id: string
  form: string
  filed: string | null // YYYY-MM-DD
  fy: string | null // "2023-24"
  revenue: number | null // rupees
  profit: number | null // rupees
  raw: RawFiling // original, never changed
}

export type Issue = {
  id: string
  what: string
  original: string | null
  used: string | null
  reason: string
  confidence: 'certain' | 'likely' | 'unknown'
  filingIds: string[]
  fy: string | null
}

export type Year = {
  fy: string
  revenue: number | null // null = no data, not zero
  profit: number | null
  events: Filing[]
  issueIds: string[]
}
