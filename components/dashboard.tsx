'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock3, Minus, Plus, ShieldCheck } from 'lucide-react'
import {
  areas,
  bankAction,
  bloodGroups,
  dispatchShipment,
  getAllBanks,
  getBank,
  getMatchingRequests,
  getMyRequests,
  getNotifications,
  getOpenRequests,
  getScreeningResult,
  respondToRequest,
  updateProfile,
  updateStock,
} from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { PageHeading, Shell, StatusPill, useSession } from '@/components/site-shell'

const Card = ({ title, subtitle, right, children }: { title: string; subtitle?: string; right?: React.ReactNode; children: React.ReactNode }) => (
  <section className="rounded-xl border border-border bg-background">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
      <div>
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {right}
    </div>
    <div className="p-5">{children}</div>
  </section>
)

const nextEligible = (d: string) => {
  if (!d) return 'Not recorded'
  const x = new Date(d)
  x.setDate(x.getDate() + 90)
  return x.toDateString()
}

function DonorView({ user, refresh }: { user: any; refresh: () => void }) {
  const { t } = useLang()
  const [reqs, setReqs] = useState<any[]>([])
  const [msg, setMsg] = useState('')
  const load = useCallback(() => setReqs(getMatchingRequests(user)), [user])
  useEffect(load, [load])
  const sc = getScreeningResult(user.id)
  const save = (c: any) => {
    updateProfile(user.id, c)
    refresh()
    setMsg(t('saved'))
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="grid gap-5">
        <Card title={t('matchingRequests')}>
          {reqs.length === 0 && (
            <p className="text-sm text-muted-foreground">{t('noMatchingRequests')}</p>
          )}
          {reqs.map((r) => (
            <article
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3.5 last:border-0"
            >
              <div>
                <div className="font-semibold text-foreground">
                  {r.blood_group} {r.component} · <span className="tabular-nums">{r.units}</span> {t('unitsAvailable')}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {r.hospital}, {r.city} · {r.urgency} · <span className="font-mono text-xs">{r.id}</span>
                </p>
              </div>
              {r.myResponse === undefined ? (
                <div className="flex gap-2">
                  <button
                    className="btn btn-outline min-h-10 px-3.5 text-xs"
                    onClick={() => {
                      respondToRequest(r.id, user.id, false)
                      load()
                    }}
                  >
                    {t('decline')}
                  </button>
                  <button
                    className="btn btn-primary min-h-10 px-3.5 text-xs"
                    onClick={() => {
                      respondToRequest(r.id, user.id, true)
                      load()
                    }}
                  >
                    {t('accept')}
                  </button>
                </div>
              ) : (
                <StatusPill tone={r.myResponse ? 'green' : 'muted'}>
                  {r.myResponse ? `✓ ${t('youAccepted')}` : t('youDeclined')}
                </StatusPill>
              )}
            </article>
          ))}
        </Card>

        <Card title={t('notifications')}>
          {getNotifications(user.id).map((n: any) => (
            <p key={n.id} className="border-b border-border py-2.5 text-sm text-foreground last:border-0">
              {n.message}
            </p>
          ))}
        </Card>
      </div>

      <div className="grid gap-5 self-start">
        <Card title={t('myProfile')}>
          <p className="text-sm">
            {user.name} · <b>{user.blood_group}</b> · {user.city}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {user.phone} · {user.email}
          </p>
          <label className="mt-4 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={!!user.available}
              onChange={(e) => save({ available: e.target.checked })}
            />
            {t('availableToDonate')}
          </label>
          <div className="field mt-3">
            <label htmlFor="c">{t('cityArea')}</label>
            <select id="c" value={user.city} onChange={(e) => save({ city: e.target.value })}>
              {areas.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="field mt-3">
            <label htmlFor="n">Notification preference</label>
            <select
              id="n"
              value={user.notify_pref}
              onChange={(e) => save({ notify_pref: e.target.value })}
            >
              {['In-app', 'Email (future)', 'SMS (future)'].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="field mt-3">
            <label htmlFor="l">{t('lastDonationDate')}</label>
            <input
              id="l"
              type="date"
              value={user.last_donation || ''}
              onChange={(e) => save({ last_donation: e.target.value })}
            />
          </div>
          <p className="mt-3 text-sm">
            {t('nextDonationAfter')}: <b>{nextEligible(user.last_donation)}</b>
          </p>
          {msg && <p className="mt-1 text-xs font-semibold text-[#15803d]">{msg}</p>}
        </Card>

        <Card title={t('preScreeningCard')}>
          {sc ? (
            <>
              <StatusPill
                tone={
                  sc.status.startsWith('Further')
                    ? 'green'
                    : sc.status.startsWith('Temporary')
                    ? 'amber'
                    : 'red'
                }
              >
                {sc.status}
              </StatusPill>
              <p className="mt-2 text-xs text-muted-foreground">
                Checked {new Date(sc.at).toLocaleDateString()}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Not done yet.</p>
          )}
          <Link className="btn btn-outline mt-4 min-h-10 text-xs" href="/prescreening">
            {sc ? t('retake') : t('takePreScreening')}
          </Link>
        </Card>
      </div>
    </div>
  )
}

function BankView({ user }: { user: any }) {
  const { t } = useLang()
  const [allBanks, setAllBanks] = useState<any[]>([])
  const [activeBankId, setActiveBankId] = useState<number>(Number(user.bank_id || 1))
  const [bank, setBank] = useState<any>(null)
  const [stockDraft, setStockDraft] = useState<Record<string, number>>({})
  const [saveFeedback, setSaveFeedback] = useState<{ text: string; verified: boolean } | null>(null)
  const [reqs, setReqs] = useState<any[]>([])
  const [reason, setReason] = useState<Record<string, string>>({})

  const loadBankData = useCallback((idToLoad: number) => {
    const list = getAllBanks()
    setAllBanks(list)
    const target = getBank(idToLoad) || list[0]
    if (target) {
      setBank(target)
      setStockDraft({ ...(target.stock || {}) })
    }
  }, [])

  const loadRequests = useCallback(() => setReqs(getOpenRequests()), [])

  useEffect(() => {
    loadBankData(activeBankId)
    loadRequests()
  }, [activeBankId, loadBankData, loadRequests])

  const adjustUnit = (bg: string, delta: number) => {
    setSaveFeedback(null)
    setStockDraft((prev) => ({
      ...prev,
      [bg]: Math.max(0, Number(prev[bg] ?? 0) + delta),
    }))
  }

  const setUnitValue = (bg: string, raw: string) => {
    setSaveFeedback(null)
    const num = Math.max(0, Math.floor(Number(raw) || 0))
    setStockDraft((prev) => ({ ...prev, [bg]: num }))
  }

  const handleSaveStock = (markVerified: boolean) => {
    if (!bank) return
    const updated = updateStock(bank.id, stockDraft, markVerified)
    setBank(updated)
    setStockDraft({ ...(updated.stock || {}) })
    setAllBanks(getAllBanks())
    setSaveFeedback({
      text: markVerified ? t('stockSavedMsg') : t('stockSavedUnverifiedMsg'),
      verified: markVerified,
    })
  }

  const act = (id: string, a: string) => {
    if (!bank) return
    bankAction(id, bank, a, reason[id] || '')
    loadRequests()
  }

  const totalDraftUnits = bloodGroups.reduce((s, bg) => s + Number(stockDraft[bg] ?? 0), 0)

  return (
    <div className="grid gap-6">
      {/* Blood Bank Stock & Verification Screen */}
      <Card
        title={t('stockPanelTitle')}
        subtitle={t('stockPanelDesc')}
        right={
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{t('switchBranch')}:</span>
              <select
                aria-label={t('switchBranch')}
                value={activeBankId}
                onChange={(e) => {
                  setSaveFeedback(null)
                  setActiveBankId(Number(e.target.value))
                }}
                className="min-h-9 rounded-lg border border-border bg-background px-2.5 text-xs font-semibold text-foreground"
              >
                {allBanks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.is_verified ? t('verified') : t('unverified')})
                  </option>
                ))}
              </select>
            </label>
          </div>
        }
      >
        {bank && (
          <div className="space-y-6">
            {/* Active bank summary row */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-[#fbf9f9] px-4 py-3.5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base font-bold text-foreground">{bank.name}</h3>
                  <span aria-hidden="true" className="text-muted-foreground">·</span>
                  <StatusPill tone={bank.is_verified ? 'green' : 'amber'}>
                    {bank.is_verified ? `✓ ${t('verified')}` : `⚠ ${t('unverified')}`}
                  </StatusPill>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {bank.address} · {bank.phone}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 size={14} />
                  {t('lastUpdated')}:{' '}
                  <strong className="text-foreground tabular-nums">{bank.last_updated_label}</strong>
                </span>
                <span>
                  {t('totalUnits')}:{' '}
                  <strong className="text-foreground tabular-nums">{totalDraftUnits}</strong>
                </span>
              </div>
            </div>

            {/* 8 Blood Groups Editable Inventory Grid */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {bloodGroups.map((bg) => {
                const count = Number(stockDraft[bg] ?? 0)
                const levelTone =
                  count === 0
                    ? 'text-[#9b1c31]'
                    : count <= 3
                    ? 'text-[#b45309]'
                    : 'text-[#15803d]'
                const levelText =
                  count === 0 ? 'Out of stock' : count <= 3 ? 'Low stock' : 'In stock'

                return (
                  <div
                    key={bg}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-lg font-bold text-foreground">{bg}</span>
                      <span className={`text-xs font-semibold ${levelTone}`}>{levelText}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease ${bg} units`}
                        onClick={() => adjustUnit(bg, -1)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground hover:border-primary hover:text-primary"
                      >
                        <Minus size={15} />
                      </button>

                      <input
                        type="number"
                        min={0}
                        aria-label={`${bg} units`}
                        value={count}
                        onChange={(e) => setUnitValue(bg, e.target.value)}
                        className="h-10 w-full rounded-lg border border-border bg-background px-2 text-center font-mono text-base font-bold text-foreground tabular-nums"
                      />

                      <button
                        type="button"
                        aria-label={`Increase ${bg} units`}
                        onClick={() => adjustUnit(bg, 1)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground hover:border-primary hover:text-primary"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Action bar + confirmation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSaveStock(true)}
                  className="btn btn-primary"
                >
                  <ShieldCheck size={17} />
                  {t('markVerifiedSave')}
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveStock(Boolean(bank.is_verified))}
                  className="btn btn-outline"
                >
                  {t('saveStockOnly')}
                </button>
              </div>

              <Link
                href="/?view=search"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                {t('viewOnSearchMap')}
                <ArrowRight size={15} />
              </Link>
            </div>

            {saveFeedback && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#b9dcc6] bg-[#eef7f1] px-4 py-3 text-sm text-[#15803d]"
              >
                <span className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={17} />
                  {saveFeedback.text} ({t('lastUpdated')}: {bank.last_updated_label})
                </span>
                <Link href="/?view=search" className="font-bold underline">
                  {t('viewOnSearchMap')}
                </Link>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Incoming Requests */}
      <Card title={`${t('incomingRequests')} · ${bank?.name || 'Blood bank'}`}>
        {reqs.length === 0 && (
          <p className="text-sm text-muted-foreground">{t('noOpenRequests')}</p>
        )}
        {reqs.map((r) => (
          <article key={r.id} className="border-b border-border py-4 last:border-0">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <b>
                  {r.blood_group} {r.component}
                </b>{' '}
                · <span className="tabular-nums">{r.units}</span> {t('unitsAvailable')}
                <p className="text-sm text-muted-foreground">
                  {r.hospital}, {r.city} · {r.urgency} · <span className="font-mono text-xs">{r.id}</span>
                </p>
              </div>
              <StatusPill tone="amber">{r.status}</StatusPill>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                className="btn btn-primary min-h-10 text-xs"
                disabled={r.status === 'Blood Bank Confirmed'}
                onClick={() => act(r.id, 'confirm')}
              >
                {t('confirmAvailability')}
              </button>
              <button
                className="btn btn-outline min-h-10 text-xs"
                disabled={!!r.shipment}
                onClick={() => {
                  dispatchShipment(r.id, bank)
                  loadRequests()
                }}
              >
                {r.shipment ? t('dispatched') : t('dispatchBlood')}
              </button>
              <button className="btn btn-outline min-h-10 text-xs" onClick={() => act(r.id, 'fulfil')}>
                {t('markFulfilled')}
              </button>
              <input
                aria-label="Reason"
                className="min-h-10 rounded-lg border border-border px-3 text-sm"
                placeholder={t('reasonPlaceholder')}
                value={reason[r.id] || ''}
                onChange={(e) => setReason({ ...reason, [r.id]: e.target.value })}
              />
              <button className="btn btn-outline min-h-10 text-xs" onClick={() => act(r.id, 'cannot')}>
                {t('cannotFulfil')}
              </button>
            </div>
          </article>
        ))}
      </Card>
    </div>
  )
}

export function Dashboard() {
  const { user, ready, setUser } = useSession()
  const { t } = useLang()
  const refresh = () => import('@/lib/api').then((m) => setUser(m.getSession()))

  if (!ready)
    return (
      <Shell>
        <main className="container py-12">Loading…</main>
      </Shell>
    )

  if (!user)
    return (
      <Shell>
        <main className="container max-w-xl py-12">
          <PageHeading
            eyebrow={t('navDashboard')}
            title={t('pleaseLogin')}
            description={t('pleaseLoginDesc')}
          />
          <Link href="/login" className="btn btn-primary">
            {t('login')}
          </Link>
        </main>
      </Shell>
    )

  const mine = user.role === 'patient' || user.role === 'hospital' ? getMyRequests() : []

  return (
    <Shell>
      <main className="container py-12">
        <PageHeading
          eyebrow={user.role.toUpperCase() + ' · ' + t('navDashboard')}
          title={`${t('dashTitle')}, ${user.name.split(' ')[0]}`}
        />
        {user.role === 'donor' && <DonorView user={user} refresh={refresh} />}
        {user.role === 'bloodbank' && <BankView user={user} />}
        {mine.length >= 0 && (user.role === 'patient' || user.role === 'hospital') && (
          <Card title="My requests">
            {mine.length === 0 && (
              <p className="text-sm text-muted-foreground">No requests yet.</p>
            )}
            {mine.map((r: any) => (
              <p
                key={r.id}
                className="flex flex-wrap justify-between gap-2 border-b border-border py-2.5 text-sm last:border-0"
              >
                <span>
                  <b>{r.id}</b> · {r.blood_group} {r.component} · {r.city}
                </span>
                <StatusPill tone="amber">{r.status}</StatusPill>
              </p>
            ))}
            <Link href="/requests" className="btn btn-primary mt-4 min-h-10 text-xs">
              New / track request
            </Link>
          </Card>
        )}
      </main>
    </Shell>
  )
}
