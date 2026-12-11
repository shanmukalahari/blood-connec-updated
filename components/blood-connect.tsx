'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Activity,
  ArrowRight,
  Bell,
  Clock3,
  Droplet,
  Heart,
  HeartHandshake,
  Hospital,
  Info,
  MapPin,
  Menu,
  Navigation,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import {
  areas,
  bloodGroups,
  components,
  getAllBanks,
  getLiveStats,
  getNotifications,
  getSession,
  logout,
  searchBloodBanks,
  searchDonors,
} from '@/lib/api'
import { LanguageSwitcher, useLang } from '@/lib/i18n'
import { BloodBankMap } from '@/components/blood-bank-map'

type View = 'home' | 'search' | 'about' | 'privacy' | 'notifications'
type Filters = { bloodGroup: string; component: string; location: string; verifiedOnly: boolean }
const initialFilters: Filters = { bloodGroup: '', component: '', location: '', verifiedOnly: false }

const COMPATIBILITY: Record<string, { donateTo: string[]; receiveFrom: string[] }> = {
  'O-': { donateTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], receiveFrom: ['O-'] },
  'O+': { donateTo: ['O+', 'A+', 'B+', 'AB+'], receiveFrom: ['O-', 'O+'] },
  'A-': { donateTo: ['A-', 'A+', 'AB-', 'AB+'], receiveFrom: ['O-', 'A-'] },
  'A+': { donateTo: ['A+', 'AB+'], receiveFrom: ['O-', 'O+', 'A-', 'A+'] },
  'B-': { donateTo: ['B-', 'B+', 'AB-', 'AB+'], receiveFrom: ['O-', 'B-'] },
  'B+': { donateTo: ['B+', 'AB+'], receiveFrom: ['O-', 'O+', 'B-', 'B+'] },
  'AB-': { donateTo: ['AB-', 'AB+'], receiveFrom: ['O-', 'A-', 'B-', 'AB-'] },
  'AB+': { donateTo: ['AB+'], receiveFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] },
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 border-0 bg-transparent p-0 text-left whitespace-nowrap shrink-0"
      aria-label="BloodConnect home"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Droplet size={21} fill="currentColor" strokeWidth={1.5} />
      </span>
      <span className="font-display text-[19px] font-bold tracking-tight text-foreground">
        Blood<span className="text-primary">Connect</span>
      </span>
    </button>
  )
}

function Header({
  view,
  setView,
}: {
  view: View
  setView: (view: View) => void
}) {
  const { t } = useLang()
  const [menu, setMenu] = useState(false)
  const [notifications, setNotifications] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    setUser(getSession())
  }, [])

  const go = (next: View) => {
    setView(next)
    setMenu(false)
    if (typeof window !== 'undefined') {
      const url = next === 'search' ? '/?view=search' : '/'
      window.history.replaceState(null, '', url)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const userNotes = getNotifications(user?.id)

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs sm:text-sm font-medium text-primary-foreground">
        {t('banner')}
      </div>
      <header className="border-b border-border bg-background">
        <div className="container flex min-h-20 items-center justify-between gap-4 py-3">
          <Logo onClick={() => go('home')} />

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <button
              type="button"
              className={`nav-link ${view === 'home' ? 'font-semibold text-primary' : ''}`}
              onClick={() => go('home')}
            >
              {t('navHome')}
            </button>
            <button
              type="button"
              className={`nav-link ${view === 'search' ? 'font-semibold text-primary' : ''}`}
              onClick={() => go('search')}
            >
              {t('navFindBlood')}
            </button>
            <Link className="nav-link" href="/prescreening">
              {t('navPreScreening')}
            </Link>
            <Link className="nav-link" href="/requests">
              {t('navRequests')}
            </Link>
            <Link className="nav-link" href="/dashboard">
              {t('navDashboard')}
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />

            <div className="relative">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted"
                aria-label={t('notifications')}
                aria-expanded={notifications}
                onClick={() => setNotifications(!notifications)}
              >
                <Bell size={18} />
              </button>
              {notifications && (
                <div className="soft-shadow absolute right-0 top-12 z-30 w-72 rounded-xl border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm">{t('notifications')}</strong>
                    <span className="text-xs text-muted-foreground">Bengaluru</span>
                  </div>
                  <div className="flex flex-col divide-y divide-border py-2">
                    {userNotes.slice(0, 3).map((item: any) => (
                      <p key={item.id} className="py-2.5 text-sm leading-5 text-muted-foreground">
                        {item.message}
                      </p>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="text-xs font-bold text-primary hover:underline"
                    onClick={() => {
                      go('notifications')
                      setNotifications(false)
                    }}
                  >
                    {t('viewAllNotifications')}
                  </button>
                </div>
              )}
            </div>

            {user ? (
              <div className="hidden sm:flex items-center gap-2.5">
                <Link href="/dashboard" className="text-sm font-semibold text-foreground hover:text-primary whitespace-nowrap">
                  {user.name.split(' ')[0]}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setUser(null)
                  }}
                  className="btn btn-outline min-h-10 px-3.5 text-xs"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link href="/login" className="nav-link font-semibold text-foreground">
                  {t('login')}
                </Link>
                <Link href="/register" className="btn btn-primary min-h-10 px-4 text-xs">
                  {t('register')} <ArrowRight size={14} />
                </Link>
              </div>
            )}

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {menu && (
          <nav
            aria-label="Mobile navigation"
            className="container flex flex-col gap-3 border-t border-border py-4 lg:hidden"
          >
            <button type="button" className="nav-link py-1 text-left" onClick={() => go('home')}>
              {t('navHome')}
            </button>
            <button type="button" className="nav-link py-1 text-left" onClick={() => go('search')}>
              {t('navFindBlood')}
            </button>
            <Link href="/prescreening" className="nav-link py-1">
              {t('navPreScreening')}
            </Link>
            <Link href="/requests" className="nav-link py-1">
              {t('navRequests')}
            </Link>
            <Link href="/dashboard" className="nav-link py-1">
              {t('navDashboard')}
            </Link>
            <button type="button" className="nav-link py-1 text-left" onClick={() => go('about')}>
              {t('navAbout')}
            </button>
            {user ? (
              <button
                type="button"
                className="nav-link py-1 text-left font-semibold text-primary"
                onClick={() => {
                  logout()
                  setUser(null)
                  setMenu(false)
                }}
              >
                {t('logout')} ({user.name.split(' ')[0]})
              </button>
            ) : (
              <div className="flex items-center gap-3 pt-2">
                <Link href="/login" className="btn btn-outline min-h-10 text-xs">
                  {t('login')}
                </Link>
                <Link href="/register" className="btn btn-primary min-h-10 text-xs">
                  {t('register')}
                </Link>
              </div>
            )}
          </nav>
        )}
      </header>
    </>
  )
}

function SelectField({
  label,
  value,
  onChange,
  placeholder,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder: string
  options: string[]
}) {
  const id = 'field-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

function SearchForm({
  filters,
  setFilters,
  submit,
}: {
  filters: Filters
  setFilters: (filters: Filters) => void
  submit: () => void
}) {
  const { t } = useLang()
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      className="soft-shadow rounded-xl border border-border bg-background p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#faedef] text-primary">
            <Search size={16} />
          </span>
          <h2 className="text-base font-bold text-foreground">{t('findBloodTitle')}</h2>
        </div>
        <span className="text-xs font-medium text-muted-foreground">{t('findBloodSub')}</span>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr_1.2fr_auto] md:items-end">
        <SelectField
          label={t('bloodGroup')}
          placeholder={t('selectBloodGroup')}
          value={filters.bloodGroup}
          onChange={(bloodGroup) => setFilters({ ...filters, bloodGroup })}
          options={bloodGroups}
        />
        <SelectField
          label={t('bloodComponent')}
          placeholder={t('selectComponent')}
          value={filters.component}
          onChange={(component) => setFilters({ ...filters, component })}
          options={components}
        />
        <SelectField
          label={t('cityArea')}
          placeholder={t('selectArea')}
          value={filters.location}
          onChange={(location) => setFilters({ ...filters, location })}
          options={areas}
        />
        <button className="btn btn-primary w-full md:min-w-36" type="submit">
          <Search size={16} /> {t('searchBtn')}
        </button>
      </div>
    </form>
  )
}

function Home({
  setView,
  filters,
  setFilters,
}: {
  setView: (view: View) => void
  filters: Filters
  setFilters: (filters: Filters) => void
}) {
  const { t } = useLang()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalUnits: 320,
    verifiedBanks: 5,
    totalBanks: 8,
    activeDonors: 12,
    totalDonors: 15,
    openRequests: 5,
    fulfilledRequests: 1,
  })
  const [homeBanks, setHomeBanks] = useState<any[]>([])
  const [selectedHomeBankId, setSelectedHomeBankId] = useState<number | null>(null)
  const [selectedCompat, setSelectedCompat] = useState<string>('O-')
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const sync = () => {
      setStats(getLiveStats())
      setHomeBanks(getAllBanks())
    }
    sync()
    window.addEventListener('focus', sync)
    return () => window.removeEventListener('focus', sync)
  }, [])

  const compat = COMPATIBILITY[selectedCompat] || COMPATIBILITY['O-']
  const verifiedPct = stats.totalBanks > 0 ? Math.round((stats.verifiedBanks / stats.totalBanks) * 100) : 0

  const goSearch = () => {
    setView('search')
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '/?view=search')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <main>
      {/* Hero + Search */}
      <section className="bg-[radial-gradient(ellipse_at_top_right,rgba(155,28,49,0.065),transparent_58%),linear-gradient(to_bottom,#fcf9f9,#ffffff)]">
        <div className="container grid items-stretch gap-8 pt-10 pb-12 lg:grid-cols-[1.06fr_.94fr] lg:gap-x-12 lg:gap-y-10 lg:pt-14">
          <div className="order-1 flex flex-col justify-center">
            <div className="eyebrow">{t('heroKicker')}</div>
            <h1 className="mt-3 max-w-[590px] text-balance text-[36px] leading-[1.08] font-extrabold tracking-[-0.035em] text-foreground sm:text-[48px] lg:text-[54px]">
              {t('heroTitle1')}{' '}
              <span className="text-primary">{t('heroTitleAccent')}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-[17px]">
              {t('heroSubtitle')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => router.push('/requests')}
              >
                <Activity size={17} /> {t('ctaEmergency')}
              </button>
              <Link className="btn btn-outline" href="/register">
                <Heart size={17} /> {t('ctaDonor')}
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <ShieldCheck size={16} className="shrink-0 text-primary" />
              {t('sdgNote')}
            </p>
          </div>

          <div className="relative order-3 overflow-hidden rounded-2xl border border-border bg-[#f6f3f3] lg:order-2">
            {!imgError ? (
              <img
                src="/donation-community.png"
                alt="Volunteer donating blood with support from healthcare staff in Bengaluru"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-[270px] w-full object-cover sm:h-[340px] lg:h-full lg:min-h-[380px]"
              />
            ) : (
              <div className="flex h-[270px] w-full flex-col items-center justify-center bg-[#faedef] p-6 text-center sm:h-[340px] lg:h-full lg:min-h-[380px]">
                <HeartHandshake size={42} className="text-primary" />
                <p className="mt-3 font-display text-lg font-bold text-foreground">
                  {t('heroCardTitle')}
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 pt-16 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs text-white">
                  <HeartHandshake size={18} />
                </span>
                <div>
                  <div className="text-sm font-bold leading-tight">{t('heroCardTitle')}</div>
                  <div className="mt-0.5 text-xs text-white/85">{t('heroCardSub')}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-3 lg:col-span-2 pt-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground mr-1">
                {t('bloodGroup')}:
              </span>
              <button
                type="button"
                onClick={() => setFilters({ ...filters, bloodGroup: '' })}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  filters.bloodGroup === ''
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground'
                }`}
              >
                {t('selectBloodGroup')}
              </button>
              {bloodGroups.map((bg) => {
                const active = filters.bloodGroup === bg
                return (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => setFilters({ ...filters, bloodGroup: active ? '' : bg })}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-foreground hover:border-primary'
                    }`}
                  >
                    {bg}
                  </button>
                )
              })}
            </div>
            <SearchForm filters={filters} setFilters={setFilters} submit={goSearch} />
          </div>
        </div>
      </section>

      {/* Live Network Stats */}
      <section className="border-y border-border bg-background">
        <div className="container grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          <div className="border-r border-border pr-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>{t('statsUnits')}</span>
              <Droplet size={14} className="text-primary" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-primary tabular-nums sm:text-3xl">
              {stats.totalUnits}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{t('statsRefreshed')}</div>
          </div>

          <div className="md:border-r md:border-border md:pr-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>{t('statsVerified')}</span>
              <ShieldCheck size={14} className="text-[#15803d]" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#15803d] tabular-nums sm:text-3xl">
              {stats.verifiedBanks} / {stats.totalBanks}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-[#15803d] transition-all duration-300"
                style={{ width: `${verifiedPct}%` }}
              />
            </div>
          </div>

          <div className="border-r border-border pr-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>{t('statsDonors')}</span>
              <Users size={14} className="text-foreground" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
              {stats.activeDonors}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {stats.totalDonors} registered
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>{t('statsOpenReq')}</span>
              <Activity size={14} className="text-primary" />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
              {stats.openRequests}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {stats.fulfilledRequests} fulfilled
            </div>
          </div>
        </div>
      </section>

      {/* Bengaluru Live Blood Bank Map + Interactive Quick Directory */}
      <section className="container py-14 sm:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">{t('homeMapEyebrow')}</div>
            <h2 className="section-title mt-2">{t('homeMapTitle')}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {t('homeMapDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={goSearch}
            className="btn btn-outline shrink-0"
          >
            {t('openFullSearch')} <ArrowRight size={15} />
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.45fr_0.55fr] lg:items-stretch">
          <BloodBankMap
            banks={homeBanks}
            selectedBloodGroup={filters.bloodGroup}
            selectedBankId={selectedHomeBankId}
            onSelectBank={setSelectedHomeBankId}
            heightClass="h-[380px] sm:h-[430px]"
          />

          <aside className="flex flex-col rounded-xl border border-border bg-[#fbf9f9]">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-sm font-bold text-foreground">Bengaluru Centres</span>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {filters.bloodGroup || t('totalUnits')}
              </span>
            </div>
            <div className="flex-1 divide-y divide-border overflow-y-auto max-h-[450px]">
              {homeBanks.map((bank) => {
                const active = selectedHomeBankId === bank.id
                const qty = filters.bloodGroup
                  ? Number(bank.stock?.[filters.bloodGroup] ?? 0)
                  : Number(bank.total_units ?? 0)
                return (
                  <button
                    key={bank.id}
                    type="button"
                    onClick={() => setSelectedHomeBankId(bank.id)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      active ? 'bg-[#faedef]' : 'hover:bg-background'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-foreground">
                        {bank.name}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{bank.city}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            bank.is_verified ? 'text-[#15803d]' : 'text-[#b45309]'
                          }`}
                        >
                          {bank.is_verified ? `✓ ${t('verified')}` : `⚠ ${t('unverified')}`}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-sm font-bold text-primary tabular-nums">
                        {qty}
                      </div>
                      <div className="text-[11px] text-muted-foreground">{t('unitsAvailable')}</div>
                    </div>
                  </button>
                )
              })}
            </div>
            <div className="border-t border-border p-3">
              <button
                type="button"
                onClick={goSearch}
                className="btn btn-primary w-full min-h-10 text-xs"
              >
                {t('findNearest')} &amp; Filter <ArrowRight size={14} />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* How It Works — Editorial 3-Step Progression */}
      <section className="border-y border-border bg-[#fbf8f8] py-14 sm:py-16">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="eyebrow">{t('howEyebrow')}</div>
              <h2 className="section-title mt-2">{t('howTitle')}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                {t('howDesc')}
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <Step number="01" title={t('step1Title')} text={t('step1Desc')} />
            <Step number="02" title={t('step2Title')} text={t('step2Desc')} />
            <Step number="03" title={t('step3Title')} text={t('step3Desc')} />
          </div>
        </div>
      </section>

      {/* Awareness & Interactive Compatibility Guide */}
      <section className="container py-14 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div className="flex flex-col justify-between">
            <div>
              <div className="eyebrow">{t('awareEyebrow')}</div>
              <h2 className="section-title mt-2">{t('awareTitle')}</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                {t('awareDesc')}
              </p>

              <div className="mt-7 divide-y divide-border border-y border-border">
                <div className="grid gap-2 py-4 sm:grid-cols-[110px_1fr] sm:items-baseline">
                  <span className="font-mono text-sm font-bold text-primary">15–30 min</span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{t('awareFact1Title')}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{t('awareFact1Desc')}</p>
                  </div>
                </div>
                <div className="grid gap-2 py-4 sm:grid-cols-[110px_1fr] sm:items-baseline">
                  <span className="font-mono text-sm font-bold text-primary">90–120 d</span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{t('awareFact2Title')}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{t('awareFact2Desc')}</p>
                  </div>
                </div>
                <div className="grid gap-2 py-4 sm:grid-cols-[110px_1fr] sm:items-baseline">
                  <span className="font-mono text-sm font-bold text-primary">O- / AB+</span>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{t('awareFact3Title')}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{t('awareFact3Desc')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/prescreening" className="btn btn-primary">
                {t('checkEligibility')} <ArrowRight size={15} />
              </Link>
              <button type="button" className="btn btn-outline" onClick={() => setView('about')}>
                {t('learnMore')}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#1f1417] p-6 sm:p-7 text-white">
            <div>
              <div className="text-xs font-bold tracking-[0.08em] text-[#e8a3af]">
                {t('awareEyebrow')}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                {t('compatTitle')}
              </h3>
              <p className="mt-1 text-xs leading-5 text-white/75">{t('compatHint')}</p>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {bloodGroups.map((bg) => {
                  const active = selectedCompat === bg
                  return (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setSelectedCompat(bg)}
                      aria-pressed={active}
                      className={`rounded-lg border py-2.5 font-mono text-sm font-bold transition-colors ${
                        active
                          ? 'border-white bg-primary text-white'
                          : 'border-white/15 bg-white/5 text-white/85 hover:border-white/40 hover:bg-white/10'
                      }`}
                    >
                      {bg}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-5 border-t border-white/15 pt-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-white/75">{t('canDonateTo')}</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {compat.donateTo.map((g) => (
                    <span
                      key={g}
                      className="rounded-md border border-[#4ade80]/30 bg-[#14532d]/60 px-2.5 py-1 font-mono text-xs font-bold text-[#86efac]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-white/75">{t('canReceiveFrom')}</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {compat.receiveFrom.map((g) => (
                    <span
                      key={g}
                      className="rounded-md border border-[#fda4af]/30 bg-[#9b1c31]/50 px-2.5 py-1 font-mono text-xs font-bold text-[#fecdd3]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Step({
  number,
  title,
  text,
}: {
  number: string
  title: string
  text: string
}) {
  return (
    <div className="border-t-2 border-[#e3d3d6] pt-5 transition-colors hover:border-primary">
      <span className="font-mono text-2xl font-bold text-primary tabular-nums">{number}</span>
      <h3 className="mt-3 text-base font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  )
}

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="mb-7">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="section-title mt-2">{title}</h1>
      <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
        {description}
      </p>
    </div>
  )
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#efdbde] bg-[#fbf8f8] p-4 text-sm leading-6 text-[#6e3e46]">
      <Info size={18} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

function SearchPage({
  filters,
  setFilters,
}: {
  filters: Filters
  setFilters: (filters: Filters) => void
}) {
  const { t } = useLang()
  const [tab, setTab] = useState<'banks' | 'donors'>('banks')
  const [applied, setApplied] = useState(filters)
  const [refreshTick, setRefreshTick] = useState(0)
  const [selectedBankId, setSelectedBankId] = useState<number | null>(null)
  const [nearestData, setNearestData] = useState<{
    nearestId: number
    distances: Record<number, number>
  } | null>(null)

  useEffect(() => {
    const onFocus = () => setRefreshTick((n) => n + 1)
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [])

  const rawBanks = useMemo(
    () => searchBloodBanks(applied),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [applied, refreshTick]
  )

  const banks = useMemo(() => {
    if (!nearestData) return rawBanks
    return [...rawBanks].sort((a, b) => {
      const da = nearestData.distances[a.id] ?? 999
      const db = nearestData.distances[b.id] ?? 999
      return da - db
    })
  }, [rawBanks, nearestData])

  const donors = useMemo(
    () => searchDonors(applied),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [applied, refreshTick]
  )

  const handleNearestResolved = useCallback(
    (info: { userLoc: any; nearestId: number; distances: Record<number, number> } | null) => {
      if (!info) {
        setNearestData(null)
        return
      }
      setNearestData({ nearestId: info.nearestId, distances: info.distances })
    },
    []
  )

  return (
    <main className="container py-10 sm:py-12">
      <PageHeading
        eyebrow={t('searchEyebrow')}
        title={t('searchTitle')}
        description={t('searchDesc')}
      />
      <Notice>{t('searchNotice')}</Notice>

      <SearchForm
        filters={filters}
        setFilters={setFilters}
        submit={() => {
          setSelectedBankId(null)
          setApplied(filters)
        }}
      />

      {/* Interactive Bengaluru Blood Banks Leaflet Map */}
      {tab === 'banks' && (
        <div className="mt-7">
          <BloodBankMap
            banks={banks}
            selectedBloodGroup={applied.bloodGroup}
            selectedBankId={selectedBankId}
            onSelectBank={(id) => setSelectedBankId(id)}
            onNearestResolved={handleNearestResolved}
            heightClass="h-[380px] sm:h-[440px]"
          />
        </div>
      )}

      {/* Result Tabs & Verified Filter */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-border">
        <div className="flex gap-7" role="tablist" aria-label="Search result type">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'banks'}
            onClick={() => setTab('banks')}
            className={`border-b-2 pb-3.5 text-sm font-bold whitespace-nowrap ${
              tab === 'banks'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('tabBanks')} (<span className="tabular-nums">{banks.length}</span>)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'donors'}
            onClick={() => setTab('donors')}
            className={`border-b-2 pb-3.5 text-sm font-bold whitespace-nowrap ${
              tab === 'donors'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('tabDonors')} (<span className="tabular-nums">{donors.length}</span>)
          </button>
        </div>

        {tab === 'banks' && (
          <label className="flex items-center gap-2 pb-3.5 text-sm text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={(e) => {
                const next = { ...filters, verifiedOnly: e.target.checked }
                setFilters(next)
                setApplied(next)
              }}
            />
            {t('showVerifiedOnly')}
          </label>
        )}
      </div>

      {/* Results List */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {tab === 'banks'
          ? banks.map((bank: any) => {
              const dist = nearestData?.distances?.[bank.id]
              const isNearest = nearestData?.nearestId === bank.id
              const isSelected = selectedBankId === bank.id

              return (
                <article
                  key={bank.id}
                  className={`rounded-xl border p-5 transition-colors ${
                    isSelected || isNearest
                      ? 'border-primary bg-[#fdf9fa]'
                      : 'border-border bg-background'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#faedef] text-primary">
                        <Hospital size={20} />
                      </span>
                      <div>
                        <h2 className="font-bold text-foreground">{bank.name}</h2>
                        <p className="mt-1 flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
                          <MapPin size={13} className="shrink-0" />
                          <span>{bank.address}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-bold whitespace-nowrap ${
                        bank.is_verified ? 'text-[#15803d]' : 'text-[#b45309]'
                      }`}
                    >
                      {bank.is_verified ? `✓ ${t('verified')}` : `⚠ ${t('unverified')}`}
                    </span>
                  </div>

                  {/* Highlighted Stock Summary */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="font-semibold text-primary">
                      {bank.blood_group} · {bank.component}
                    </span>
                    <span aria-hidden="true" className="text-muted-foreground">·</span>
                    <span className="font-mono font-bold text-foreground tabular-nums">
                      {bank.units} {t('unitsAvailable')}
                    </span>
                    {typeof dist === 'number' && (
                      <>
                        <span aria-hidden="true" className="text-muted-foreground">·</span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#15803d] tabular-nums">
                          <Navigation size={12} />
                          {dist} {t('kmAway')}
                          {isNearest ? ` (${t('nearestBadge')})` : ''}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Compact 8-group stock strip */}
                  <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                    {bloodGroups.map((bg) => {
                      const qty = bank.stock?.[bg] ?? 0
                      const active = applied.bloodGroup === bg
                      return (
                        <div
                          key={bg}
                          className={`rounded-md border px-1.5 py-1 text-center font-mono text-xs tabular-nums ${
                            active
                              ? 'border-primary bg-[#faedef] font-bold text-primary'
                              : qty === 0
                              ? 'border-border bg-muted text-muted-foreground'
                              : 'border-border bg-background text-foreground'
                          }`}
                        >
                          <div className="text-[10px] font-bold">{bg}</div>
                          <div>{qty}</div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
                    <span>{bank.phone}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Clock3 size={12} />
                        {t('lastUpdated')}: <strong className="text-foreground">{bank.last_updated}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedBankId(bank.id)}
                        className="font-bold text-primary hover:underline whitespace-nowrap"
                      >
                        {t('focusOnMap')}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })
          : donors.map((donor: any) => (
              <article
                key={donor.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-5"
              >
                <div>
                  <h2 className="font-bold text-foreground">{donor.name}</h2>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                    {donor.city} · {t('privateContact')}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-base font-bold text-primary">{donor.blood_group}</span>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      donor.is_available ? 'text-[#15803d]' : 'text-muted-foreground'
                    }`}
                  >
                    {donor.is_available ? t('available') : t('unavailable')}
                  </p>
                </div>
              </article>
            ))}

        {(tab === 'banks' ? banks.length : donors.length) === 0 && (
          <p className="py-8 text-sm text-muted-foreground md:col-span-2">{t('noResults')}</p>
        )}
      </div>
    </main>
  )
}

function InformationalPage({ view, setView }: { view: View; setView: (view: View) => void }) {
  const { t } = useLang()

  if (view === 'notifications') {
    return (
      <main className="container max-w-3xl py-12">
        <PageHeading
          eyebrow="Stay informed"
          title={t('notifications')}
          description="Sample alerts for emergency requests and donor confirmations."
        />
        <Notice>Sample alert feed. Email and SMS alerts are not connected in this prototype.</Notice>
        <div className="grid gap-3">
          {getNotifications(getSession()?.id).map((item: any) => (
            <div key={item.id} className="flex gap-4 rounded-xl border border-border p-5">
              <Bell size={19} className="shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground">{item.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.created_at}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    )
  }

  if (view === 'privacy') {
    return (
      <main className="container max-w-3xl py-12">
        <PageHeading
          eyebrow="Your privacy matters"
          title={t('footerPrivacy')}
          description="A community built on trust starts with respecting your information."
        />
        <Notice>
          This prototype stores demo entries locally in your browser. Do not enter real personal details.
        </Notice>
        <div className="grid gap-6 text-sm leading-7 text-muted-foreground">
          <div>
            <h2 className="mb-2 text-lg font-bold text-foreground">Consent comes first</h2>
            <p>
              Explicit donor consent is required before storing details or sending request notifications.
              Donor phone numbers remain masked until a donor voluntarily accepts an emergency request.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-foreground">Built with care</h2>
            <p>
              Before production launch, server-side authorization, encrypted storage, audit logs, and
              consent withdrawal controls are required.
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="container max-w-3xl py-12">
      <PageHeading
        eyebrow="About BloodConnect"
        title="A Bengaluru community that cares."
        description="BloodConnect is a community project exploring how local mapping, verified stock updates, and voluntary donors can help families in urgent need."
      />
      <div className="grid gap-7 text-sm leading-7 text-muted-foreground">
        <div>
          <h2 className="mb-2 text-lg font-bold text-foreground">Supporting SDG 3</h2>
          <p>
            The project supports UN Sustainable Development Goal 3 (Good Health and Well-being) by
            improving visibility of local blood bank stock and encouraging voluntary donation.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold text-foreground">Voluntary donation matters</h2>
          <p>
            A safe blood supply depends on regular voluntary donations. Eligibility varies; always
            consult a qualified medical officer at an authorized blood bank before donating.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold text-foreground">Trusted resources</h2>
          <div className="flex flex-wrap gap-5">
            <a
              className="font-semibold text-primary underline"
              href="https://www.eraktkosh.mohfw.gov.in/"
              target="_blank"
              rel="noreferrer"
            >
              e-RaktKosh
            </a>
            <a
              className="font-semibold text-primary underline"
              href="https://www.who.int/health-topics/blood-transfusion-safety"
              target="_blank"
              rel="noreferrer"
            >
              WHO: Blood safety
            </a>
            <a
              className="font-semibold text-primary underline"
              href="https://naco.gov.in/"
              target="_blank"
              rel="noreferrer"
            >
              NACO
            </a>
          </div>
        </div>
        <div>
          <button type="button" className="btn btn-outline" onClick={() => setView('search')}>
            {t('openFullSearch')} <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </main>
  )
}

function Footer({ setView }: { setView: (view: View) => void }) {
  const { t } = useLang()
  const go = (v: View) => {
    setView(v)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <footer className="border-t border-border bg-background">
      <div className="container flex flex-col justify-between gap-8 py-10 md:flex-row">
        <div className="max-w-md">
          <Logo onClick={() => go('home')} />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{t('footerTagline')}</p>
        </div>
        <div className="flex flex-wrap gap-12">
          <div>
            <h2 className="mb-3 text-sm font-bold text-foreground">{t('footerExplore')}</h2>
            <div className="flex flex-col items-start gap-2">
              <button type="button" className="nav-link" onClick={() => go('search')}>
                {t('navFindBlood')}
              </button>
              <Link className="nav-link" href="/requests">
                {t('navRequests')}
              </Link>
              <Link className="nav-link" href="/prescreening">
                {t('navPreScreening')}
              </Link>
              <Link className="nav-link" href="/dashboard">
                {t('navDashboard')}
              </Link>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-bold text-foreground">{t('footerInfo')}</h2>
            <div className="flex flex-col items-start gap-2">
              <button type="button" className="nav-link" onClick={() => go('about')}>
                {t('navAbout')}
              </button>
              <button type="button" className="nav-link" onClick={() => go('privacy')}>
                {t('footerPrivacy')}
              </button>
              <button type="button" className="nav-link" onClick={() => go('notifications')}>
                {t('notifications')}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container flex flex-col justify-between gap-2 py-5 text-xs sm:text-sm leading-6 text-muted-foreground sm:flex-row">
          <p>{t('footerCopyright')}</p>
          <p>{t('footerDisclaimer')}</p>
        </div>
      </div>
    </footer>
  )
}

export function BloodConnect() {
  const [view, setView] = useState<View>('home')
  const [filters, setFilters] = useState<Filters>(initialFilters)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    if (params.get('view') === 'search') {
      setView('search')
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Header view={view} setView={setView} />
      <div className="flex-1">
        {view === 'home' ? (
          <Home setView={setView} filters={filters} setFilters={setFilters} />
        ) : view === 'search' ? (
          <SearchPage filters={filters} setFilters={setFilters} />
        ) : (
          <InformationalPage view={view} setView={setView} />
        )}
      </div>
      <Footer setView={setView} />
    </div>
  )
}
