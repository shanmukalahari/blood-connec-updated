'use client'
import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { areas, bloodGroups, components, createRequest, getMyRequests, getRequestDetail, requestStages } from '@/lib/api'
import { useLang } from '@/lib/i18n'
import { ShipmentMap } from '@/components/shipment-map'
import { Notice, PageHeading, Shell, StatusPill } from '@/components/site-shell'

const empty = {
  patient_name: '',
  blood_group: '',
  component: '',
  units: '',
  hospital: '',
  city: '',
  urgency: '',
  required_by: '',
  contact: '',
  notes: '',
}
const tone = (s: string): 'green' | 'amber' | 'red' | 'muted' =>
  s === 'Fulfilled' ? 'green' : s === 'Cannot Fulfil' ? 'red' : 'amber'

export function Timeline({ d }: { d: any }) {
  const { t } = useLang()
  const at = requestStages.indexOf(d.status)
  return (
    <div className="rounded-xl border border-border p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold">
            {d.id} · {d.blood_group} {d.component} · {d.units} {t('unitsAvailable')}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {d.hospital}, {d.city} · {d.urgency}
          </p>
        </div>
        <StatusPill tone={tone(d.status)}>{d.status}</StatusPill>
      </div>
      {d.status === 'Cannot Fulfil' ? (
        <p className="mt-6 text-sm font-semibold text-primary">
          The blood bank could not fulfil this request{d.reason ? `: ${d.reason}` : ''}. Please try another
          blood bank.
        </p>
      ) : (
        <ol className="mt-6 grid gap-4 sm:grid-cols-5">
          {requestStages.map((s, i) => (
            <li key={s} className="flex items-center gap-2 text-sm sm:flex-col sm:items-start">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  i <= at ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
              >
                {i <= at ? <Check size={16} /> : i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      )}
      {d.shipment && <ShipmentMap s={d.shipment} />}
      {d.bank_name && (
        <p className="mt-5 text-sm">
          Blood bank: <b>{d.bank_name}</b>
        </p>
      )}
      <h3 className="mt-6 font-bold">
        Donor responses ({d.responses.filter((r: any) => r.accept).length} accepted)
      </h3>
      {d.responses.length === 0 && <p className="mt-1 text-sm text-muted-foreground">No responses yet.</p>}
      {d.responses.map((r: any, i: number) => (
        <p key={i} className="mt-2 text-sm">
          {r.donor?.name} ({r.donor?.blood_group}, {r.donor?.city}) · {r.accept ? 'Accepted' : 'Declined'}
          {r.donor?.phone && (
            <>
              {' '}
              · Phone: <b>{r.donor.phone}</b>
            </>
          )}
        </p>
      ))}
      {!d.isOwner && (
        <p className="mt-2 text-xs text-muted-foreground">
          Donor contact details are visible only to the person who raised this request.
        </p>
      )}
      <h3 className="mt-6 font-bold">History</h3>
      {d.history.map((h: any, i: number) => (
        <p key={i} className="mt-1 text-sm text-muted-foreground">
          {new Date(h.at).toLocaleString()} · {h.status}
          {h.note ? ` (${h.note})` : ''}
        </p>
      ))}
    </div>
  )
}

export function Requests() {
  const { t } = useLang()
  const [f, setF] = useState<any>(empty)
  const [out, setOut] = useState<any>(null)
  const [id, setId] = useState('')
  const [detail, setDetail] = useState<any>(undefined)
  const [mine, setMine] = useState<any[]>([])
  const [err, setErr] = useState('')
  const set = (k: string, v: string) => setF({ ...f, [k]: v })
  const track = (x: string) => {
    setId(x)
    setDetail(getRequestDetail(x))
  }
  useEffect(() => {
    setMine(getMyRequests())
  }, [out])

  const fld = (label: string, k: string, type = 'text', opts?: string[]) => (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      {opts ? (
        <select id={k} required value={f[k]} onChange={(e) => set(k, e.target.value)}>
          <option value="">Select</option>
          {opts.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          id={k}
          type={type}
          min={type === 'number' ? 1 : undefined}
          required={k !== 'notes' && k !== 'required_by'}
          value={f[k]}
          onChange={(e) => set(k, e.target.value)}
        />
      )}
    </div>
  )

  return (
    <Shell>
      <main className="container max-w-4xl py-12">
        <PageHeading
          eyebrow={t('navRequests')}
          title={t('ctaEmergency')}
          description="Submit a request, see matching donors and blood banks, and track its progress."
        />
        <Notice>{t('banner')}</Notice>
        {out ? (
          <div className="grid gap-5">
            <div className="rounded-xl border border-[#b9dcc6] bg-[#eef7f1] p-5">
              <b>Request submitted.</b> Your Request ID is <b className="text-lg">{out.request.id}</b>. Save it
              to track progress. {out.donors.length} matching donor(s) were notified.
            </div>
            <div className="rounded-xl border border-border p-5">
              <h2 className="font-bold">Matching donors (masked)</h2>
              {out.donors.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">No registered donors match yet.</p>
              ) : (
                out.donors.map((d: any) => (
                  <p key={d.id} className="mt-2 text-sm">
                    {d.name} · {d.blood_group} · {d.city}
                  </p>
                ))
              )}
            </div>
            <div className="rounded-xl border border-border p-5">
              <h2 className="font-bold">Participating blood banks</h2>
              {out.banks.map((b: any) => (
                <p key={b.id} className="mt-2 text-sm">
                  <b>{b.name}</b> ({b.city}) · {b.units} {t('unitsAvailable')} · {b.phone} ·{' '}
                  {b.is_verified ? `✓ ${t('verified')}` : `⚠ ${t('unverified')}`}
                </p>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                className="btn btn-primary"
                onClick={() => {
                  track(out.request.id)
                  setOut(null)
                }}
              >
                Track this request
              </button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setOut(null)
                  setF(empty)
                }}
              >
                New request
              </button>
            </div>
          </div>
        ) : (
          <form
            className="grid gap-5 rounded-xl border border-border p-6 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault()
              try {
                setOut(createRequest(f))
                setErr('')
              } catch (x: any) {
                setErr(x.message)
              }
            }}
          >
            {fld('Patient name', 'patient_name')}
            {fld('Hospital name', 'hospital')}
            {fld(t('bloodGroup'), 'blood_group', 'text', bloodGroups)}
            {fld(t('bloodComponent'), 'component', 'text', components)}
            {fld('Units needed', 'units', 'number')}
            {fld(t('cityArea'), 'city', 'text', areas)}
            {fld('Urgency', 'urgency', 'text', ['Critical', 'Within 24 hrs', 'Planned'])}
            {fld('Required by', 'required_by', 'datetime-local')}
            {fld('Attendant contact number', 'contact', 'tel')}
            {fld('Notes', 'notes')}
            {err && (
              <p role="alert" className="text-sm font-semibold text-primary sm:col-span-2">
                {err}
              </p>
            )}
            <button className="btn btn-primary sm:col-span-2" type="submit">
              {t('ctaEmergency')}
            </button>
          </form>
        )}

        <h2 className="mt-12 text-xl font-bold">{t('navTrack')}</h2>
        <form
          className="mt-4 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            track(id)
          }}
        >
          <div className="field flex-1">
            <label htmlFor="tid">Request ID</label>
            <input
              id="tid"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="e.g. BC-1003"
              required
            />
          </div>
          <button className="btn btn-primary self-end" type="submit">
            {t('navTrack')}
          </button>
        </form>
        {mine.length > 0 && (
          <p className="mt-3 text-sm text-muted-foreground">
            Your requests:{' '}
            {mine.map((r) => (
              <button
                key={r.id}
                className="mr-3 font-semibold text-primary underline"
                onClick={() => track(r.id)}
              >
                {r.id}
              </button>
            ))}
          </p>
        )}
        {detail === null && <p className="mt-6 text-sm text-primary">No request found with that ID.</p>}
        {detail && (
          <div className="mt-6">
            <Timeline d={detail} />
          </div>
        )}
      </main>
    </Shell>
  )
}
