'use client'
import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'

// Live-style shipment tracker: Leaflet + OpenStreetMap (no API key). The vehicle position is simulated from the dispatch time.
export function ShipmentMap({ s }: { s: any }) {
  const ref = useRef<HTMLDivElement>(null), [, tick] = useState(0)
  const progress = () => Math.min(1, Math.max(0, (Date.now() - new Date(s.dispatched_at).getTime()) / (s.duration_s * 1000)))
  const pos = (p: number): [number, number] => [s.from.lat + (s.to.lat - s.from.lat) * p, s.from.lng + (s.to.lng - s.from.lng) * p]
  useEffect(() => {
    let map: any, timer: any, dead = false
    import('leaflet').then((mod: any) => {
      if (dead || !ref.current) return
      const L = mod.default || mod, dot = (c: string) => ({ radius: 10, color: '#fff', weight: 2, fillColor: c, fillOpacity: 1 })
      map = L.map(ref.current)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 18 }).addTo(map)
      L.circleMarker([s.from.lat, s.from.lng], dot('#9B1C31')).addTo(map).bindPopup(`<b>Blood bank</b><br/>${s.from.name}`)
      L.circleMarker([s.to.lat, s.to.lng], dot('#277546')).addTo(map).bindPopup(`<b>Hospital</b><br/>${s.to.name}`)
      L.polyline([[s.from.lat, s.from.lng], [s.to.lat, s.to.lng]], { color: '#9B1C31', dashArray: '8 8', weight: 3 }).addTo(map)
      const vehicle = L.marker(pos(progress()), { icon: L.divIcon({ html: '<div style="font-size:26px;line-height:26px">🚑</div>', className: '', iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(map).bindPopup(`Driver: ${s.driver_name}<br/>${s.driver_phone}`)
      map.fitBounds([[s.from.lat, s.from.lng], [s.to.lat, s.to.lng]], { padding: [40, 40] })
      timer = setInterval(() => { vehicle.setLatLng(pos(progress())); tick(n => n + 1) }, 1000)
    })
    return () => { dead = true; clearInterval(timer); if (map) map.remove() }
  }, [s.dispatched_at, s.from.lat, s.to.lat]) // eslint-disable-line react-hooks/exhaustive-deps
  const p = progress(), status = p >= 1 ? 'Delivered' : p < 0.05 ? 'Dispatched' : 'In Transit', eta = Math.ceil(s.duration_s * (1 - p))
  const steps = ['Dispatched', 'In Transit', 'Delivered']
  return <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
    <div ref={ref} className="h-[340px] overflow-hidden rounded-xl border border-border" aria-label="Shipment map" />
    <div className="rounded-xl border border-border p-5 text-sm"><h3 className="font-bold">Shipment {s.id}</h3>
      <p className="mt-2">{s.blood_group} · {s.component} · {s.units} unit(s)</p>
      <p className="mt-1 text-muted-foreground">From: {s.from.name}<br />To: {s.to.name}</p>
      <ol className="mt-4 grid gap-2">{steps.map((x, i) => <li key={x} className={i <= steps.indexOf(status) ? 'font-bold text-primary' : 'text-muted-foreground'}>{i <= steps.indexOf(status) ? '● ' : '○ '}{x}</li>)}</ol>
      <p className="mt-4">{p >= 1 ? 'Arrived at the hospital.' : <>ETA: <b>{Math.floor(eta / 60)}m {eta % 60}s</b></>}</p>
      <p className="mt-1 text-muted-foreground">Driver: {s.driver_name}</p>
      <p className="mt-3 text-xs text-muted-foreground">Demo: vehicle movement is simulated (straight line). Real tracking would use GPS from the vehicle.</p></div></div>
}
