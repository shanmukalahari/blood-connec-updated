'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Crosshair, MapPin, Navigation } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { areaCoords, areas, bloodGroups, findNearestBank, formatLastUpdated } from '@/lib/api'
import { useLang } from '@/lib/i18n'

export type BankRecord = {
  id: number
  name: string
  city: string
  address: string
  phone: string
  lat: number
  lng: number
  is_verified: boolean
  hours?: string
  last_updated: string
  last_updated_label?: string
  stock: Record<string, number>
  total_units?: number
  units?: number
}

type UserLoc = { lat: number; lng: number; label: string }

function escapeHtml(str: string) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function BloodBankMap({
  banks,
  selectedBloodGroup = '',
  selectedBankId = null,
  onSelectBank,
  onNearestResolved,
  heightClass = 'h-[400px] lg:h-[460px]',
  showControls = true,
}: {
  banks: BankRecord[]
  selectedBloodGroup?: string
  selectedBankId?: number | null
  onSelectBank?: (bankId: number) => void
  onNearestResolved?: (info: { userLoc: UserLoc; nearestId: number; distances: Record<number, number> } | null) => void
  heightClass?: string
  showControls?: boolean
}) {
  const { t } = useLang()
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markersRef = useRef<Record<number, any>>({})
  const layerGroupRef = useRef<any>(null)
  const [mapReady, setMapReady] = useState(false)

  const [userLoc, setUserLoc] = useState<UserLoc | null>(null)
  const [locating, setLocating] = useState(false)
  const [locHint, setLocHint] = useState('')
  const [fallbackArea, setFallbackArea] = useState('')

  const nearestInfo = useMemo(() => {
    if (!userLoc || banks.length === 0) return null
    const { nearest, ranked } = findNearestBank(userLoc.lat, userLoc.lng, banks)
    const distances: Record<number, number> = {}
    ranked.forEach((b: any) => {
      distances[b.id] = b.distanceKm
    })
    return { nearest, distances }
  }, [userLoc, banks])

  useEffect(() => {
    if (!onNearestResolved) return
    if (userLoc && nearestInfo?.nearest) {
      onNearestResolved({
        userLoc,
        nearestId: nearestInfo.nearest.id,
        distances: nearestInfo.distances,
      })
    } else {
      onNearestResolved(null)
    }
  }, [userLoc, nearestInfo, onNearestResolved])

  const applyAreaLocation = (areaName: string) => {
    const coords = (areaCoords as Record<string, { lat: number; lng: number }>)[areaName]
    if (!coords) return
    setFallbackArea(areaName)
    setLocHint('')
    setUserLoc({ lat: coords.lat + 0.003, lng: coords.lng - 0.002, label: areaName })
  }

  const handleFindNearest = () => {
    setLocHint('')
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      applyAreaLocation('Jayanagar')
      setLocHint('Using Bengaluru central point (Jayanagar). Pick another area if needed.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false)
        const { latitude, longitude } = pos.coords
        // Check if coordinates are reasonably near Bengaluru (~120km bounding box)
        const nearBengaluru =
          latitude >= 12.4 && latitude <= 13.6 && longitude >= 77.0 && longitude <= 78.2
        if (nearBengaluru) {
          setFallbackArea('')
          setUserLoc({ lat: latitude, lng: longitude, label: t('yourLocation') })
        } else {
          // If testing outside Bengaluru, map cleanly to Bengaluru city centre so the demo remains useful
          setFallbackArea('Indiranagar')
          setUserLoc({ lat: 12.9716, lng: 77.5946, label: 'Bengaluru Centre (MG Road)' })
          setLocHint('Outside Bengaluru GPS range — anchored to Bengaluru Centre. You can also choose an area.')
        }
      },
      () => {
        setLocating(false)
        const defaultArea = fallbackArea || 'Koramangala'
        applyAreaLocation(defaultArea)
        setLocHint('Location permission unavailable — anchored to ' + defaultArea + '. Choose any area below.')
      },
      { enableHighAccuracy: false, timeout: 6000 }
    )
  }

  // Initialize Leaflet map once
  useEffect(() => {
    let dead = false
    import('leaflet').then((mod: any) => {
      if (dead || !mapContainerRef.current || mapRef.current) return
      const L = mod.default || mod
      const map = L.map(mapContainerRef.current, {
        center: [12.9716, 77.5946],
        zoom: 11,
        scrollWheelZoom: false,
      })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map)
      layerGroupRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
      setMapReady(true)
    })
    return () => {
      dead = true
      setMapReady(false)
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        layerGroupRef.current = null
      }
    }
  }, [])

  // Render markers & popups whenever mapReady, banks, filters, selection, or user location changes
  useEffect(() => {
    if (!mapReady) return
    let cancelled = false
    import('leaflet').then((mod: any) => {
      if (cancelled || !mapRef.current || !layerGroupRef.current) return
      const L = mod.default || mod
      const map = mapRef.current
      const group = layerGroupRef.current
      group.clearLayers()
      markersRef.current = {}

      const bounds: [number, number][] = []

      banks.forEach((bank) => {
        const isNearest = nearestInfo?.nearest?.id === bank.id
        const isSelected = selectedBankId === bank.id
        const color = bank.is_verified ? '#15803d' : '#d97706'
        const ring = isSelected || isNearest ? 'box-shadow:0 0 0 5px rgba(155,28,49,0.22), 0 4px 12px rgba(0,0,0,0.25);transform:scale(1.14);' : 'box-shadow:0 3px 10px rgba(0,0,0,0.24);'

        const icon = L.divIcon({
          className: 'bc-map-pin',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14],
          html: `<div style="width:26px;height:26px;border-radius:9999px;background:${color};border:2.5px solid #ffffff;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;${ring}">${bank.is_verified ? '✓' : '!'}</div>`,
        })

        const distKm = nearestInfo?.distances?.[bank.id]
        const lastUpdatedText = bank.last_updated_label || formatLastUpdated(bank.last_updated)
        const stockEntries = bloodGroups
          .map((bg) => {
            const qty = bank.stock?.[bg] ?? 0
            const activeBg = selectedBloodGroup === bg
            const cellStyle = activeBg
              ? 'background:#fbe9ec;border:1px solid #9b1c31;color:#9b1c31;font-weight:700;'
              : qty === 0
              ? 'background:#f6f3f3;border:1px solid #e7e1e2;color:#8c8587;'
              : 'background:#ffffff;border:1px solid #e7e1e2;color:#1e1b1d;'
            return `<div style="padding:3px 5px;border-radius:6px;text-align:center;font-size:11px;font-variant-numeric:tabular-nums;${cellStyle}"><div style="font-weight:700;line-height:1.2;">${bg}</div><div style="font-size:11px;line-height:1.2;">${qty}</div></div>`
          })
          .join('')

        const statusColor = bank.is_verified ? '#15803d' : '#b45309'
        const statusLabel = bank.is_verified ? `✓ ${t('verified')}` : `⚠ ${t('unverified')}`
        const distHtml =
          typeof distKm === 'number'
            ? `<span style="color:#9b1c31;font-weight:700;"> · ${distKm} ${t('kmAway')}</span>`
            : ''

        const popupHtml = `
          <div style="min-width:236px;max-width:270px;font-family:inherit;color:#1e1b1d;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <strong style="font-size:14px;line-height:1.25;">${escapeHtml(bank.name)}</strong>
              <span style="white-space:nowrap;font-size:11px;font-weight:700;color:${statusColor};">${escapeHtml(statusLabel)}</span>
            </div>
            <div style="margin-top:4px;font-size:12px;color:#686264;">${escapeHtml(bank.address)}${distHtml}</div>
            <div style="margin-top:2px;font-size:12px;color:#686264;">${escapeHtml(bank.phone)} · ${escapeHtml(bank.hours || '24×7')}</div>
            <div style="margin-top:8px;font-size:11px;font-weight:700;color:#363033;">${escapeHtml(t('stockByGroup'))} (${escapeHtml(t('unitsAvailable'))})</div>
            <div style="margin-top:5px;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
              ${stockEntries}
            </div>
            <div style="margin-top:8px;padding-top:6px;border-top:1px solid #e7e1e2;font-size:11px;color:#686264;">
              ${escapeHtml(t('lastUpdated'))}: <strong style="color:#1e1b1d;">${escapeHtml(lastUpdatedText)}</strong>
            </div>
          </div>
        `

        const marker = L.marker([bank.lat, bank.lng], { icon })
          .addTo(group)
          .bindPopup(popupHtml)

        marker.on('click', () => {
          onSelectBank?.(bank.id)
        })

        markersRef.current[bank.id] = marker
        bounds.push([bank.lat, bank.lng])
      })

      if (userLoc) {
        const userIcon = L.divIcon({
          className: 'bc-user-pin',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: `<div style="width:20px;height:20px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 0 6px rgba(37,99,235,0.22);"></div>`,
        })
        L.marker([userLoc.lat, userLoc.lng], { icon: userIcon })
          .addTo(group)
          .bindPopup(`<strong>${escapeHtml(userLoc.label)}</strong>`)
        bounds.push([userLoc.lat, userLoc.lng])

        if (nearestInfo?.nearest) {
          const nb = nearestInfo.nearest
          L.polyline(
            [
              [userLoc.lat, userLoc.lng],
              [nb.lat, nb.lng],
            ],
            { color: '#9b1c31', dashArray: '6 6', weight: 2.5, opacity: 0.8 }
          ).addTo(group)
        }
      }

      if (selectedBankId && markersRef.current[selectedBankId]) {
        const target = banks.find((b) => b.id === selectedBankId)
        if (target) {
          map.setView([target.lat, target.lng], 13, { animate: true })
          markersRef.current[selectedBankId].openPopup()
        }
      } else if (userLoc && nearestInfo?.nearest) {
        const nb = nearestInfo.nearest
        map.fitBounds(
          [
            [userLoc.lat, userLoc.lng],
            [nb.lat, nb.lng],
          ],
          { padding: [60, 60], maxZoom: 13.5 }
        )
        if (markersRef.current[nb.id]) {
          markersRef.current[nb.id].openPopup()
        }
      } else if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 })
      }
    })

    return () => {
      cancelled = true
    }
  }, [mapReady, banks, selectedBloodGroup, selectedBankId, userLoc, nearestInfo, onSelectBank, t])

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#fbf9f9] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <MapPin size={18} className="shrink-0 text-primary" />
            <span className="text-sm font-bold text-foreground">{t('mapTitle')}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleFindNearest}
              disabled={locating}
              className="btn btn-primary min-h-9 px-3.5 text-xs"
            >
              <Crosshair size={15} />
              {locating ? t('locating') : t('findNearest')}
            </button>

            <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="hidden sm:inline">{t('chooseAreaFallback')}</span>
              <select
                aria-label={t('chooseAreaFallback')}
                value={fallbackArea}
                onChange={(e) => {
                  if (e.target.value) applyAreaLocation(e.target.value)
                  else setUserLoc(null)
                }}
                className="min-h-9 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground"
              >
                <option value="">{t('selectArea')}</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}

      {locHint && (
        <div className="border-b border-border bg-[#fbf8f8] px-4 py-2 text-xs text-muted-foreground">
          {locHint}
        </div>
      )}

      {userLoc && nearestInfo?.nearest && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#f6fbf8] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-foreground">
            <Navigation size={14} className="shrink-0 text-[#15803d]" />
            <span>
              <strong>{t('nearestBadge')}:</strong> {nearestInfo.nearest.name} ({nearestInfo.nearest.city}) ·{' '}
              <strong className="tabular-nums text-primary">
                {nearestInfo.distances[nearestInfo.nearest.id]} {t('kmAway')}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setUserLoc(null)
              setFallbackArea('')
              setLocHint('')
            }}
            className="text-xs font-semibold text-muted-foreground underline hover:text-foreground"
          >
            Reset
          </button>
        </div>
      )}

      <div ref={mapContainerRef} className={`w-full bg-[#eef2f6] ${heightClass}`} aria-label={t('mapTitle')} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border bg-background px-4 py-2.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[#15803d]" aria-hidden="true" />
          {t('legendVerified')}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[#d97706]" aria-hidden="true" />
          {t('legendUnverified')}
        </span>
        {userLoc && (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-[#2563eb]" aria-hidden="true" />
            {t('legendUser')}
          </span>
        )}
      </div>
    </div>
  )
}
