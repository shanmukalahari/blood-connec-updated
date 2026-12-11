'use client'
import { useState } from 'react'
import Link from 'next/link'
import { evaluatePreScreening, SERIOUS } from '@/lib/screening'
import { saveScreeningResult } from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { Notice, PageHeading, Shell, useSession } from '@/components/site-shell'

type Item = { k: string; label: string }
const steps: { title: string; yn?: Item[] }[] = [
  { title: 'Basics' },
  { title: 'Previous donation' },
  {
    title: 'Health today',
    yn: [
      { k: 'fever', label: 'Do you have a fever?' },
      { k: 'cold', label: 'Cold, flu, sore throat or cough?' },
      { k: 'unwell', label: 'Are you feeling unwell in any other way?' },
    ],
  },
  { title: 'Medical conditions' },
  {
    title: 'Medications',
    yn: [
      { k: 'medChange', label: 'Any change in your medication in the last 2 weeks?' },
      { k: 'antibiotics', label: 'Are you taking or just finished antibiotics?' },
      { k: 'thinners', label: 'Do you take blood thinners?' },
    ],
  },
  {
    title: 'Recent events',
    yn: [
      { k: 'surgery', label: 'Surgery in the last 6 months?' },
      { k: 'tattoo', label: 'Tattoo or piercing in the last 6 months?' },
      { k: 'vaccine', label: 'Any vaccination in the last 2 weeks?' },
      { k: 'dental', label: 'Dental work in the last week?' },
      { k: 'pregnancy', label: 'Pregnant, or breastfeeding / delivered in the last year? (women only)' },
    ],
  },
]

const tone = (s: string) =>
  s.startsWith('Further')
    ? ['bg-[#eef7f1] border-[#b9dcc6]', 'text-[#15803d]']
    : s.startsWith('Temporary')
    ? ['bg-[#fff6e5] border-[#ecd29c]', 'text-[#b45309]']
    : ['bg-[#fbe9ec] border-[#e9b8c0]', 'text-[#9b1c31]']

export function PreScreening() {
  const { user } = useSession()
  const { t } = useLang()
  const [i, setI] = useState(0)
  const [a, setA] = useState<any>({ conditions: [] })
  const [res, setRes] = useState<any>(null)
  const [err, setErr] = useState('')
  const set = (k: string, v: any) => setA((x: any) => ({ ...x, [k]: v }))

  const next = () => {
    if (i === 0 && (!a.age || !a.weight || !a.gender))
      return setErr('Please fill in age, weight and gender.')
    setErr('')
    if (i < steps.length - 1) return setI(i + 1)
    const r = evaluatePreScreening(a)
    setRes(r)
    if (user) saveScreeningResult(user.id, r)
  }

  if (res) {
    const [box, txt] = tone(res.status)
    return (
      <Shell>
        <main className="container max-w-3xl py-12">
          <PageHeading eyebrow={t('navPreScreening')} title="Your preliminary result" />
          <div className={`rounded-xl border p-6 ${box}`}>
            <h2 className={`text-xl font-bold ${txt}`}>{res.status}</h2>
            <h3 className="mt-5 font-bold">Why</h3>
            <ul className="mt-2 grid gap-3">
              {res.reasons.map((r: any) => (
                <li key={r.text}>
                  <b>{r.text}.</b>{' '}
                  <span className="text-sm text-muted-foreground">{r.explain}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-5 font-bold">Next steps</h3>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {res.nextSteps.map((n: string) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            This is a preliminary self-check, not a medical diagnosis. Final eligibility is decided by a
            doctor at the blood bank or donation camp.
          </p>
          <p className="mt-3 text-sm">
            {user ? (
              <>
                Saved to your profile.{' '}
                <Link href="/dashboard" className="font-semibold text-primary">
                  Go to dashboard
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="font-semibold text-primary">
                  {t('login')}
                </Link>{' '}
                to save this result to your profile.
              </>
            )}
          </p>
          <button
            className="btn btn-outline mt-5"
            onClick={() => {
              setRes(null)
              setI(0)
              setA({ conditions: [] })
            }}
          >
            Start again
          </button>
        </main>
      </Shell>
    )
  }

  const st = steps[i]
  return (
    <Shell>
      <main className="container max-w-3xl py-12">
        <PageHeading
          eyebrow={t('navPreScreening')}
          title={t('checkEligibility')}
          description="Answer a few health questions for a preliminary guideline-based check."
        />
        <Notice>This is a self-check only. A doctor makes the final decision.</Notice>
        <div className="mb-2 flex justify-between text-sm font-semibold">
          <span>
            Step <span className="tabular-nums">{i + 1}</span> of {steps.length}: {st.title}
          </span>
        </div>
        <div className="mb-6 h-2 rounded-full bg-muted">
          <div
            className="h-2 rounded-full bg-primary transition-all duration-200"
            style={{ width: ((i + 1) / steps.length) * 100 + '%' }}
          />
        </div>
        <div className="grid gap-4 rounded-xl border border-border p-6">
          {i === 0 && (
            <>
              <div className="field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  value={a.age || ''}
                  onChange={(e) => set('age', e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="w">Weight (kg)</label>
                <input
                  id="w"
                  type="number"
                  value={a.weight || ''}
                  onChange={(e) => set('weight', e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="g">Gender</label>
                <select id="g" value={a.gender || ''} onChange={(e) => set('gender', e.target.value)}>
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </>
          )}
          {i === 1 && (
            <>
              <div className="field">
                <label htmlFor="ld">Date of last whole-blood donation (leave empty if never)</label>
                <input
                  id="ld"
                  type="date"
                  value={a.lastDonation || ''}
                  onChange={(e) => set('lastDonation', e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="dn">Donations in the past year</label>
                <input
                  id="dn"
                  type="number"
                  min={0}
                  value={a.donationsYear || ''}
                  onChange={(e) => set('donationsYear', e.target.value)}
                />
              </div>
            </>
          )}
          {i === 3 && (
            <fieldset>
              <legend className="mb-2 text-sm font-bold">Select any that apply (or none)</legend>
              {Object.entries(SERIOUS).map(([k, l]) => (
                <label key={k} className="flex items-center gap-2 py-1.5 text-sm">
                  <input
                    type="checkbox"
                    checked={a.conditions.includes(k)}
                    onChange={(e) =>
                      set(
                        'conditions',
                        e.target.checked
                          ? [...a.conditions, k]
                          : a.conditions.filter((c: string) => c !== k)
                      )
                    }
                  />{' '}
                  {l}
                </label>
              ))}
            </fieldset>
          )}
          {st.yn
            ?.filter((q) => q.k !== 'pregnancy' || a.gender === 'Female')
            .map((q) => (
              <div
                key={q.k}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 last:border-0"
              >
                <span className="text-sm font-medium">{q.label}</span>
                <span className="flex gap-2">
                  {[
                    ['Yes', true],
                    ['No', false],
                  ].map(([l, v]) => (
                    <button
                      key={String(l)}
                      type="button"
                      aria-pressed={!!a[q.k] === v}
                      className={`btn min-h-10 ${!!a[q.k] === v ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => set(q.k, v)}
                    >
                      {l as string}
                    </button>
                  ))}
                </span>
              </div>
            ))}
          {err && (
            <p role="alert" className="text-sm font-semibold text-primary">
              {err}
            </p>
          )}
          <div className="flex justify-between">
            <button
              className="btn btn-outline"
              disabled={i === 0}
              onClick={() => setI(i - 1)}
            >
              Back
            </button>
            <button className="btn btn-primary" onClick={next}>
              {i === steps.length - 1 ? 'See result' : 'Next'}
            </button>
          </div>
        </div>
      </main>
    </Shell>
  )
}
