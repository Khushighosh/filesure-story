import { useMemo, useState } from 'react'
import { Bar, BarChart, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import sample from './data/filings.json?raw'
import { rupees, run } from './lib/pipeline'
import type { Filing, Issue, Year } from './lib/types'

const today = new Date().toISOString().slice(0, 10)
const date = (d: string | null) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date unknown'
const amount = (v: unknown) => (typeof v === 'number' ? rupees(v) : 'an unknown amount')
const text = (v: unknown, fallback = 'unknown') =>
  typeof v === 'string' || typeof v === 'number' ? String(v) : fallback

function sentence({ form, raw, revenue, profit }: Filing) {
  switch (form) {
    case 'Incorporation':
      return `Company started. Directors: ${Array.isArray(raw.directors) ? raw.directors.join(', ') : 'not listed'}. Capital ${amount(raw.capital_inr)}.`
    case 'Accounts':
      if (revenue === null) return 'Accounts filed, figures unreadable.'
      return `Sales of ${rupees(revenue)}${profit === null ? '' : `, ${profit < 0 ? 'loss' : 'profit'} of ${rupees(Math.abs(profit))}`}.`
    case 'Annual return':
      return `Annual return: ${text(raw.shareholders)} shareholders.`
    case 'Share allotment':
      return `Issued ${text(raw.shares)} new shares and raised ${amount(raw.raised_inr)}.`
    case 'Loan registered':
      return `Borrowed ${amount(raw.amount_inr)} from ${text(raw.lender)}.`
    case 'Loan repaid':
      return `Repaid ${amount(raw.amount_inr)} to ${text(raw.lender)}.`
    case 'Director joined':
      return `${text(raw.name)} joined as director.`
    case 'Director left':
      return `${text(raw.name)} stopped being a director.`
    default:
      return `${form} filed.`
  }
}

function Chart({ title, years, field, assumed }: { title: string; years: Year[]; field: 'revenue' | 'profit'; assumed: Set<string> }) {
  const color = (y: Year) =>
    assumed.has(y.fy) ? 'var(--warn)' : (y[field] ?? 0) < 0 ? 'var(--loss)' : 'var(--ink)'
  return (
    <figure>
      <figcaption>{title}</figcaption>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={years}>
          <XAxis dataKey="fy" tickFormatter={(v: string) => v.slice(2)} fontSize={12} />
          <YAxis width={72} fontSize={12} tickFormatter={(v: number) => (v ? rupees(v).replace(' crore', ' Cr').replace(' lakh', ' L') : '0')} />
          <Tooltip
  formatter={(v) => rupees(Number(v))}
  contentStyle={{ background: 'var(--bg)', border: '1px solid var(--line)' }}
  labelStyle={{ color: 'var(--ink)' }}
  itemStyle={{ color: 'var(--ink)' }}
  cursor={{ fill: 'var(--line)', opacity: 0.4 }}
/>
          <ReferenceLine y={0} stroke="var(--line)" />
          <Bar dataKey={field} name={title} isAnimationActive={false}>
            {years.map((y) => <Cell key={y.fy} fill={color(y)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </figure>
  )
}

function Timeline({ years, issues }: { years: Year[]; issues: Issue[] }) {
  return (
    <ol className="timeline">
      {years.map((y) => (
        <li key={y.fy}>
          <h3>{y.fy}</h3>
          {y.events.map((e, i) => (
            <p key={i}><time>{date(e.filed)}</time>{sentence(e)}</p>
          ))}
          {!y.events.length && <p className="muted">Nothing in this data for this year.</p>}
          {issues.filter((x) => y.issueIds.includes(x.id) && !x.what.startsWith('No ')).map((x) => (
            <p key={x.id} className="flag">{x.what}. {x.used ?? x.reason}</p>
          ))}
        </li>
      ))}
    </ol>
  )
}

export default function App() {
  const [input, setInput] = useState(sample)
  const result = useMemo(() => run(input, today), [input])

  const picker = (
    <div className="picker">
      <label>
        Open another filings file
        <input type="file" accept=".json" onChange={async (e) => {
          const file = e.target.files?.[0]
          if (file) setInput(file.size > 2_000_000 ? ' '.repeat(2_000_001) + '.' : await file.text())
          e.target.value = ''
        }} />
      </label>
      {input !== sample && <button onClick={() => setInput(sample)}>Show the sample company</button>}
    </div>
  )

  if (!result.ok)
    return <main><h1>Couldn’t read that file</h1><p role="alert">{result.error}</p>{picker}</main>

  const { company, years, issues, skipped } = result
  const known = years.filter((y) => y.revenue !== null)
  const first = known[0]
  const last = known[known.length - 1]
  const losses = known.filter((y) => (y.profit ?? 0) < 0).map((y) => y.fy)
  const assumed = new Set(issues.filter((x) => x.what === 'Likely wrong unit').map((x) => x.fy!))
  const problems = issues.filter((x) => !x.what.startsWith('No '))
  const gaps = issues.filter((x) => x.what.startsWith('No '))
  const recent = years.slice(-12)
  const older = years.slice(0, -12)

  return (
    <main>
      <header>
        <h1>{company}</h1>
        {!years.length && <p className="lead">There are no filings to show yet.</p>}
        {last && (
          <p className="lead">
            Sales were {rupees(first.revenue!)} in {first.fy} and {rupees(last.revenue!)} in {last.fy}.
            {last.profit !== null && ` The latest year ended with a ${last.profit < 0 ? 'loss' : 'profit'} of ${rupees(Math.abs(last.profit))}.`}
            {losses.length > 0 && ` Loss-making years: ${losses.join(', ')}.`}
          </p>
        )}
        {problems.length > 0 && <a href="#check">{problems.length} things to check before relying on this</a>}
        {skipped > 0 && <p className="flag">{skipped} unreadable records were left out.</p>}
      </header>

      {known.length > 0 && (
        <section>
          <h2>Sales and profit</h2>
          <Chart title="Sales (revenue)" years={recent} field="revenue" assumed={assumed} />
          <Chart title="Profit or loss" years={recent} field="profit" assumed={assumed} />
          <p className="muted">
  {recent.some((y) => y.revenue === null) && `No accounts in this data for ${recent.filter((y) => y.revenue === null).map((y) => y.fy).join(', ')}.`}
  {assumed.size > 0 && ' Amber bars use an assumed correction.'}
</p>
        </section>
      )}

      {years.length > 0 && (
        <section>
          <h2>Year by year</h2>
          {older.length > 0 && <details><summary>Show {older.length} earlier years</summary><Timeline years={older} issues={issues} /></details>}
          <Timeline years={recent} issues={issues} />
        </section>
      )}

      {issues.length > 0 && (
        <section id="check">
          <h2>Things to check</h2>
          {problems.map((x) => (
            <article key={x.id}>
              <h3>{x.what}{x.fy ? `, ${x.fy}` : ''}</h3>
              {x.original && <p>In the filing: {x.original}</p>}
              {x.used && <p>Shown here: {x.used}</p>}
              <p>{x.reason}</p>
              <p className="muted">How sure: {x.confidence}. Filing: {x.filingIds.join(', ') || 'none'}</p>
            </article>
          ))}
          {gaps.length > 0 && (
            <details>
              <summary>{gaps.length} filings not found in this data</summary>
              <ul>{gaps.map((x) => <li key={x.id}>{x.what}</li>)}</ul>
              <p className="muted">They may or may not have been filed.</p>
            </details>
          )}
        </section>
      )}
      {picker}
    </main>
  )
}
