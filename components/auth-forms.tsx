'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { areas, bloodGroups, login, registerUser } from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { Notice, PageHeading, Shell } from '@/components/site-shell'

const roles = [
  ['donor', 'Voluntary Donor'],
  ['patient', 'Patient / Attendant'],
  ['bloodbank', 'Blood Bank Representative'],
  ['hospital', 'Hospital'],
]

type P = {
  label: string
  k: string
  v: any
  set: (k: string, v: any) => void
  type?: string
  opts?: string[]
  min?: number
  max?: number
}

function F({ label, k, v, set, type = 'text', opts, min, max }: P) {
  return (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      {opts ? (
        <select id={k} value={v || ''} onChange={(e) => set(k, e.target.value)} required>
          <option value="">Select</option>
          {opts.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          id={k}
          type={type}
          min={min}
          max={max}
          value={v || ''}
          onChange={(e) => set(k, e.target.value)}
          required={k !== 'last_donation'}
        />
      )}
    </div>
  )
}

const strength = (p: string) =>
  [/.{8,}/, /[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(p)).length

export function LoginForm() {
  const router = useRouter()
  const { t } = useLang()
  const [f, setF] = useState<any>({ role: '' })
  const [err, setErr] = useState('')
  const [show, setShow] = useState(false)
  const set = (k: string, v: any) => setF({ ...f, [k]: v })

  const quickLogin = (email: string, role: string) => {
    try {
      login(email, 'Demo@1234', role)
      router.push('/dashboard')
    } catch (x: any) {
      setErr(x.message)
    }
  }

  return (
    <Shell>
      <main className="container max-w-lg py-12">
        <PageHeading eyebrow="Welcome back" title={t('login')} />
        <Notice>
          Demo accounts (password <b>Demo@1234</b>): Donor <b>ananya@demo.in</b>, Blood Bank (Verified){' '}
          <b>bank@demo.in</b>, Blood Bank (Unverified) <b>hope@demo.in</b>.
        </Notice>

        <div className="mb-5 rounded-xl border border-border bg-[#fbf9f9] p-4">
          <p className="text-xs font-bold text-foreground">Quick demo sign-in</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => quickLogin('hope@demo.in', 'bloodbank')}
              className="btn btn-outline min-h-9 px-3 text-xs"
            >
              Blood Bank: Hope Centre (Unverified)
            </button>
            <button
              type="button"
              onClick={() => quickLogin('bank@demo.in', 'bloodbank')}
              className="btn btn-outline min-h-9 px-3 text-xs"
            >
              Blood Bank: Jayanagar (Verified)
            </button>
            <button
              type="button"
              onClick={() => quickLogin('ananya@demo.in', 'donor')}
              className="btn btn-outline min-h-9 px-3 text-xs"
            >
              Donor: Ananya
            </button>
          </div>
        </div>

        <form
          className="grid gap-4 rounded-xl border border-border p-6"
          onSubmit={(e) => {
            e.preventDefault()
            try {
              login(f.email, f.password, f.role)
              router.push('/dashboard')
            } catch (x: any) {
              setErr(x.message)
            }
          }}
        >
          <div className="field">
            <label htmlFor="r">Log in as</label>
            <select id="r" value={f.role} onChange={(e) => set('role', e.target.value)}>
              <option value="">Any role</option>
              {roles.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <F label="Email" k="email" type="email" v={f.email} set={set} />
          <div className="field">
            <label htmlFor="pw">Password</label>
            <input
              id="pw"
              type={show ? 'text' : 'password'}
              value={f.password || ''}
              onChange={(e) => set('password', e.target.value)}
              required
            />
            <label className="flex items-center gap-2 text-xs font-normal">
              <input
                type="checkbox"
                className="!w-auto !min-h-0"
                onChange={(e) => setShow(e.target.checked)}
              />{' '}
              Show password
            </label>
          </div>
          {err && (
            <p role="alert" className="text-sm font-semibold text-primary">
              {err}
            </p>
          )}
          <button className="btn btn-primary" type="submit">
            {t('login')}
          </button>
          <p className="text-sm text-muted-foreground">
            New here?{' '}
            <Link className="font-semibold text-primary" href="/register">
              Create an account
            </Link>
          </p>
        </form>
      </main>
    </Shell>
  )
}

export function RegisterForm() {
  const router = useRouter()
  const { t } = useLang()
  const [f, setF] = useState<any>({ role: 'donor', available: true, notify_pref: 'In-app' })
  const [err, setErr] = useState('')
  const set = (k: string, v: any) => setF({ ...f, [k]: v })
  const g = (k: string) => f[k]
  const role = f.role
  const s = strength(f.password || '')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    if (s < 4)
      return setErr(
        'Use a stronger password: 8+ characters with upper-case, lower-case and a number.'
      )
    if (role === 'donor') {
      if (f.age < 18 || f.age > 65) return setErr('Donors must be 18-65 years old.')
      if (!f.consent) return setErr('Consent is required to register as a donor.')
    }
    try {
      registerUser({ ...f })
      router.push('/dashboard')
    } catch (x: any) {
      setErr(x.message)
    }
  }

  return (
    <Shell>
      <main className="container max-w-2xl py-12">
        <PageHeading
          eyebrow="Join the community"
          title="Create your account"
          description="Choose your role first. Demo only: details stay in this browser."
        />
        <div className="mb-6 flex flex-wrap gap-2" role="tablist">
          {roles.map(([v, l]) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={role === v}
              className={`btn min-h-10 text-xs ${role === v ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setF({ ...f, role: v })}
            >
              {l}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="grid gap-4 rounded-xl border border-border p-6 sm:grid-cols-2">
          <F label={role === 'hospital' ? 'Hospital name' : 'Full name'} k="name" v={g('name')} set={set} />
          {role === 'bloodbank' && <F label="Blood bank name" k="bank_name" v={g('bank_name')} set={set} />}
          {role === 'bloodbank' && <F label="License number" k="license" v={g('license')} set={set} />}
          {role === 'hospital' && <F label="Registration number" k="reg_no" v={g('reg_no')} set={set} />}
          <F label="Phone" k="phone" type="tel" v={g('phone')} set={set} />
          <F label="Email" k="email" type="email" v={g('email')} set={set} />
          <F label={t('cityArea')} k="city" v={g('city')} set={set} opts={areas} />
          {role === 'donor' && (
            <>
              <F label="Age (18-65)" k="age" type="number" min={18} max={65} v={g('age')} set={set} />
              <F label="Gender" k="gender" v={g('gender')} set={set} opts={['Male', 'Female', 'Other']} />
              <F label="Weight (kg)" k="weight" type="number" min={30} v={g('weight')} set={set} />
              <F label={t('bloodGroup')} k="blood_group" v={g('blood_group')} set={set} opts={bloodGroups} />
              <F
                label="Last donation date (optional)"
                k="last_donation"
                type="date"
                v={g('last_donation')}
                set={set}
              />
              <F
                label="Notification preference"
                k="notify_pref"
                v={g('notify_pref')}
                set={set}
                opts={['In-app', 'Email (future)', 'SMS (future)']}
              />
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input
                  type="checkbox"
                  checked={!!f.available}
                  onChange={(e) => set('available', e.target.checked)}
                />{' '}
                {t('availableToDonate')}
              </label>
            </>
          )}
          <div className="field sm:col-span-2">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={f.password || ''}
              onChange={(e) => set('password', e.target.value)}
              required
            />
            <div className="h-1.5 rounded-full bg-muted">
              <div className="h-1.5 rounded-full bg-primary" style={{ width: s * 20 + '%' }} />
            </div>
            <p className="text-xs text-muted-foreground">
              Strength: {['Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very strong'][s]}
            </p>
          </div>
          {role === 'donor' && (
            <label className="flex items-start gap-2 text-sm sm:col-span-2">
              <input
                type="checkbox"
                className="mt-1"
                checked={!!f.consent}
                onChange={(e) => set('consent', e.target.checked)}
              />{' '}
              I consent to be contacted for blood requests and to have my details stored. Others only see my
              first name, blood group and area; my phone is shared only with a requester after I accept.
            </label>
          )}
          {err && (
            <p role="alert" className="text-sm font-semibold text-primary sm:col-span-2">
              {err}
            </p>
          )}
          <button className="btn btn-primary sm:col-span-2" type="submit">
            {t('register')}
          </button>
        </form>
      </main>
    </Shell>
  )
}
