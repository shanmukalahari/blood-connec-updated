// Demo data layer: everything is stored in the browser (localStorage). Each function below maps 1:1 to a Flask REST endpoint,
// so later you only replace the function bodies with fetch() calls to Flask + SQLite.
export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
export const components = ['Whole Blood', 'Packed RBC', 'Platelets', 'Plasma']
export const areas = ['Jayanagar', 'RR Nagar', 'Koramangala', 'Whitefield', 'Indiranagar', 'Malleshwaram', 'Yelahanka', 'HSR Layout']

export const areaCoords = {
  Jayanagar: { lat: 12.9308, lng: 77.5838 },
  'RR Nagar': { lat: 12.926, lng: 77.519 },
  Koramangala: { lat: 12.9352, lng: 77.6245 },
  Whitefield: { lat: 12.9698, lng: 77.75 },
  Indiranagar: { lat: 12.9784, lng: 77.6408 },
  Malleshwaram: { lat: 13.0035, lng: 77.571 },
  Yelahanka: { lat: 13.1007, lng: 77.5963 },
  'HSR Layout': { lat: 12.9116, lng: 77.6389 },
}

const seedBanks = [
  {
    id: 1,
    name: 'Jayanagar Community Blood Centre',
    city: 'Jayanagar',
    address: '4th Block, Jayanagar, Bengaluru',
    phone: '080-4000-1111',
    lat: 12.9296,
    lng: 77.5825,
    is_verified: true,
    hours: '24×7 Emergency & Walk-in',
    last_updated: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    stock: { 'A+': 14, 'A-': 4, 'B+': 18, 'B-': 5, 'AB+': 7, 'AB-': 2, 'O+': 22, 'O-': 6 },
  },
  {
    id: 2,
    name: 'Lifeline Blood Bank',
    city: 'Koramangala',
    address: '5th Block, Koramangala, Bengaluru',
    phone: '080-4000-1222',
    lat: 12.9344,
    lng: 77.6202,
    is_verified: true,
    hours: '24×7 Component Lab',
    last_updated: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    stock: { 'A+': 11, 'A-': 3, 'B+': 15, 'B-': 4, 'AB+': 6, 'AB-': 3, 'O+': 19, 'O-': 5 },
  },
  {
    id: 3,
    name: 'Hope Blood Centre',
    city: 'Indiranagar',
    address: '100 Feet Road, Indiranagar, Bengaluru',
    phone: '080-4000-1333',
    lat: 12.9789,
    lng: 77.6407,
    is_verified: false,
    hours: '8:00 AM – 10:00 PM',
    last_updated: new Date(Date.now() - 52 * 60 * 60 * 1000).toISOString(),
    stock: { 'A+': 6, 'A-': 1, 'B+': 8, 'B-': 2, 'AB+': 3, 'AB-': 1, 'O+': 9, 'O-': 2 },
  },
  {
    id: 4,
    name: 'RR Nagar Blood Centre',
    city: 'RR Nagar',
    address: 'Ideal Homes, RR Nagar, Bengaluru',
    phone: '080-4000-1444',
    lat: 12.9268,
    lng: 77.5204,
    is_verified: true,
    hours: '24×7 Emergency & Walk-in',
    last_updated: new Date(Date.now() - 95 * 60 * 1000).toISOString(),
    stock: { 'A+': 9, 'A-': 2, 'B+': 12, 'B-': 3, 'AB+': 5, 'AB-': 2, 'O+': 16, 'O-': 4 },
  },
  {
    id: 5,
    name: 'Whitefield Community Blood Bank',
    city: 'Whitefield',
    address: 'Whitefield Main Road, Bengaluru',
    phone: '080-4000-1555',
    lat: 12.9698,
    lng: 77.7499,
    is_verified: false,
    hours: '7:00 AM – 11:00 PM',
    last_updated: new Date(Date.now() - 38 * 60 * 60 * 1000).toISOString(),
    stock: { 'A+': 5, 'A-': 2, 'B+': 7, 'B-': 1, 'AB+': 4, 'AB-': 0, 'O+': 10, 'O-': 3 },
  },
  {
    id: 6,
    name: 'Malleshwaram Blood Centre',
    city: 'Malleshwaram',
    address: '8th Cross, Malleshwaram, Bengaluru',
    phone: '080-4000-1666',
    lat: 13.0038,
    lng: 77.5699,
    is_verified: true,
    hours: '24×7 Regional Hub',
    last_updated: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    stock: { 'A+': 16, 'A-': 5, 'B+': 14, 'B-': 4, 'AB+': 8, 'AB-': 3, 'O+': 21, 'O-': 7 },
  },
  {
    id: 7,
    name: 'Yelahanka Community Blood Bank',
    city: 'Yelahanka',
    address: 'New Town, Yelahanka, Bengaluru',
    phone: '080-4000-1777',
    lat: 13.0998,
    lng: 77.5968,
    is_verified: false,
    hours: '8:00 AM – 9:00 PM',
    last_updated: new Date(Date.now() - 68 * 60 * 60 * 1000).toISOString(),
    stock: { 'A+': 4, 'A-': 1, 'B+': 6, 'B-': 2, 'AB+': 2, 'AB-': 1, 'O+': 8, 'O-': 1 },
  },
  {
    id: 8,
    name: 'HSR Blood Centre',
    city: 'HSR Layout',
    address: 'Sector 2, HSR Layout, Bengaluru',
    phone: '080-4000-1888',
    lat: 12.9121,
    lng: 77.6387,
    is_verified: true,
    hours: '24×7 Emergency & Walk-in',
    last_updated: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    stock: { 'A+': 12, 'A-': 3, 'B+': 11, 'B-': 3, 'AB+': 6, 'AB-': 2, 'O+': 17, 'O-': 5 },
  },
]

const DB_KEY = 'bc_db_v1', SESSION_KEY = 'bc_session_v1', GUEST_KEY = 'bc_guest_v1'
export const requestStages = ['Submitted', 'Donors Notified', 'Donor Responded', 'Blood Bank Confirmed', 'Fulfilled']
const hash = (t) => { let h = 5381; for (const c of t) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return String(h) } // demo only, NOT secure
const now = () => new Date().toISOString()
const donorNames = ['Ananya', 'Rahul', 'Meera', 'Arjun', 'Priya', 'Kiran', 'Divya', 'Rohan', 'Sneha', 'Aditya', 'Asha', 'Vikram', 'Nisha', 'Sanjay', 'Kavya']

function cloneBanks() {
  return seedBanks.map(b => ({ ...b, stock: { ...b.stock } }))
}

function seed() {
  const users = donorNames.map((name, i) => ({
    id: 'D' + (i + 1),
    role: 'donor',
    name,
    email: name.toLowerCase() + '@demo.in',
    pw: hash('Demo@1234'),
    phone: '90000000' + String(10 + i),
    city: areas[i % areas.length],
    blood_group: bloodGroups[i % bloodGroups.length],
    gender: i % 2 ? 'Male' : 'Female',
    age: 22 + i,
    weight: 55 + i,
    last_donation: '',
    available: i % 5 !== 4,
    consent: true,
    notify_pref: 'In-app',
  }))
  users.push({ id: 'B1', role: 'bloodbank', name: 'Jayanagar Blood Bank Rep', email: 'bank@demo.in', pw: hash('Demo@1234'), bank_id: 1, phone: '080-4000-1111' })
  users.push({ id: 'B3', role: 'bloodbank', name: 'Hope Centre Rep', email: 'hope@demo.in', pw: hash('Demo@1234'), bank_id: 3, phone: '080-4000-1333' })
  const base = [
    ['BC-1001', 'A+', 'Packed RBC', 'Jayanagar'],
    ['BC-1002', 'O+', 'Whole Blood', 'Koramangala'],
    ['BC-1003', 'B+', 'Platelets', 'Whitefield'],
    ['BC-1004', 'AB+', 'Plasma', 'HSR Layout'],
    ['BC-1005', 'O-', 'Packed RBC', 'Yelahanka'],
    ['BC-1006', 'A-', 'Whole Blood', 'Indiranagar'],
  ]
  const status = ['Submitted', 'Donors Notified', 'Donor Responded', 'Blood Bank Confirmed', 'Fulfilled', 'Submitted']
  const requests = base.map(([id, bg, comp, city], i) => ({
    id,
    patient_name: 'Sample Patient',
    blood_group: bg,
    component: comp,
    units: 2,
    hospital: 'Sample Hospital',
    city,
    urgency: 'Within 24 hrs',
    required_by: '',
    contact: '9999900000',
    notes: '',
    status: status[i],
    created_at: now(),
    requester_id: 'seed',
    history: [{ status: 'Submitted', at: now() }],
  }))
  return { users, banks: cloneBanks(), requests, responses: [], notes: [] }
}

function load() {
  if (typeof window === 'undefined') return seed()
  try {
    const raw = localStorage.getItem(DB_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed.banks) || parsed.banks.length === 0) {
        parsed.banks = cloneBanks()
        save(parsed)
      }
      if (!parsed.users.some(u => u.email === 'hope@demo.in')) {
        parsed.users.push({ id: 'B3', role: 'bloodbank', name: 'Hope Centre Rep', email: 'hope@demo.in', pw: hash('Demo@1234'), bank_id: 3, phone: '080-4000-1333' })
        save(parsed)
      }
      return parsed
    }
  } catch {}
  const db = seed()
  save(db)
  return db
}
function save(db) { try { localStorage.setItem(DB_KEY, JSON.stringify(db)) } catch {} }
function notify(db, user_id, message) { db.notes.unshift({ id: Date.now() + Math.random(), user_id, message, created_at: now(), is_read: false }) }
const mask = (u) => ({ id: u.id, name: u.name.split(' ')[0], blood_group: u.blood_group, city: u.city, is_available: u.available })
const safeUser = (u) => { if (!u) return null; const { pw, ...rest } = u; return rest }

export function formatLastUpdated(isoString) {
  if (!isoString) return 'Not recorded'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return String(isoString)
  const diffMs = Date.now() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return 'Just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  const diffDays = Math.floor(diffHr / 24)
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  return date.toLocaleDateString()
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (v) => (v * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10
}

// ---------- Auth ----------
export function getSession() {
  if (typeof window === 'undefined') return null
  try { const id = localStorage.getItem(SESSION_KEY); return id ? safeUser(load().users.find(u => u.id === id)) : null } catch { return null }
}
export function registerUser(data) {
  const db = load(), email = data.email.trim().toLowerCase()
  if (db.users.some(u => u.email === email)) throw new Error('An account with this email already exists.')
  const { password, ...rest } = data
  let bankId = data.bank_id
  if (data.role === 'bloodbank' && !bankId) {
    const city = data.city || 'Jayanagar'
    const coords = areaCoords[city] || { lat: 12.9716, lng: 77.5946 }
    bankId = Math.max(8, ...db.banks.map(b => b.id)) + 1
    db.banks.push({
      id: bankId,
      name: data.bank_name || `${data.name}'s Blood Bank`,
      city,
      address: `${city}, Bengaluru`,
      phone: data.phone || '080-4000-1999',
      lat: coords.lat + 0.004,
      lng: coords.lng - 0.004,
      is_verified: false,
      hours: '24×7 Emergency & Walk-in',
      last_updated: now(),
      stock: { 'A+': 5, 'A-': 2, 'B+': 6, 'B-': 2, 'AB+': 3, 'AB-': 1, 'O+': 8, 'O-': 2 },
    })
  }
  const user = { ...rest, bank_id: bankId, email, id: data.role[0].toUpperCase() + Date.now(), pw: hash(password) }
  db.users.push(user); save(db); localStorage.setItem(SESSION_KEY, user.id); return safeUser(user)
}
export function registerDonor(data) { return registerUser({ ...data, role: 'donor' }) }
export function login(email, password, role) {
  const u = load().users.find(x => x.email === email.trim().toLowerCase() && x.pw === hash(password))
  if (!u) throw new Error('Incorrect email or password.')
  if (role && u.role !== role) throw new Error('This account is not registered as that role.')
  localStorage.setItem(SESSION_KEY, u.id); return safeUser(u)
}
export function logout() { try { localStorage.removeItem(SESSION_KEY) } catch {} }
export function updateProfile(id, changes) {
  const db = load(), u = db.users.find(x => x.id === id); if (!u) return null
  Object.assign(u, changes); save(db); return safeUser(u)
}
export function viewerId() { // logged-in user, or an anonymous browser id for guest requesters
  const s = getSession(); if (s) return s.id
  let g = localStorage.getItem(GUEST_KEY); if (!g) { g = 'G' + Date.now(); localStorage.setItem(GUEST_KEY, g) } return g
}

// ---------- Blood Banks & Stock ----------
export function getAllBanks() {
  return load().banks.map(bank => {
    const total_units = Object.values(bank.stock || {}).reduce((sum, n) => sum + Number(n || 0), 0)
    return {
      ...bank,
      stock: { ...(bank.stock || {}) },
      total_units,
      last_updated_label: formatLastUpdated(bank.last_updated),
      verification_status: bank.is_verified ? 'Verified' : 'Unverified',
    }
  })
}

export function getBank(id) {
  const bank = load().banks.find(b => b.id === Number(id))
  if (!bank) return null
  return {
    ...bank,
    stock: { ...(bank.stock || {}) },
    total_units: Object.values(bank.stock || {}).reduce((sum, n) => sum + Number(n || 0), 0),
    last_updated_label: formatLastUpdated(bank.last_updated),
  }
}

export function updateStock(bankId, stockUpdates, markVerified = true) {
  const db = load()
  const bank = db.banks.find(b => b.id === Number(bankId))
  if (!bank) throw new Error('Blood bank not found.')
  const nextStock = { ...(bank.stock || {}) }
  for (const bg of bloodGroups) {
    if (stockUpdates && Object.prototype.hasOwnProperty.call(stockUpdates, bg)) {
      nextStock[bg] = Math.max(0, Math.floor(Number(stockUpdates[bg]) || 0))
    }
  }
  bank.stock = nextStock
  bank.last_updated = now()
  if (typeof markVerified === 'boolean') {
    bank.is_verified = markVerified
  }
  save(db)
  return getBank(bank.id)
}

export function verifyBank(bankId, verified = true) {
  const db = load()
  const bank = db.banks.find(b => b.id === Number(bankId))
  if (!bank) throw new Error('Blood bank not found.')
  bank.is_verified = Boolean(verified)
  bank.last_updated = now()
  save(db)
  return getBank(bank.id)
}

export function searchBloodBanks({ bloodGroup = '', component = '', location = '', verifiedOnly = false } = {}) {
  return getAllBanks()
    .filter(bank => (!location || bank.city.toLowerCase().includes(location.toLowerCase())) && (!verifiedOnly || bank.is_verified))
    .map(bank => {
      const units = bloodGroup ? Number(bank.stock?.[bloodGroup] ?? 0) : bank.total_units
      return {
        ...bank,
        blood_group: bloodGroup || 'All Groups',
        component: component || 'Whole Blood & Components',
        units,
        last_updated: bank.last_updated_label,
        last_updated_iso: bank.last_updated,
        verification_status: bank.is_verified ? 'Verified' : 'Unverified',
      }
    })
}

export function findNearestBank(userLat, userLng, list) {
  const candidates = (Array.isArray(list) ? list : getAllBanks()).map(b => ({
    ...b,
    distanceKm: haversineKm(userLat, userLng, b.lat, b.lng),
  }))
  candidates.sort((a, b) => a.distanceKm - b.distanceKm)
  return { nearest: candidates[0] || null, ranked: candidates }
}

export function searchDonors({ bloodGroup = '', location = '' } = {}) {
  return load().users.filter(u => u.role === 'donor' && u.consent && (!bloodGroup || u.blood_group === bloodGroup) && (!location || u.city.toLowerCase().includes(location.toLowerCase()))).map(mask)
}

export function getLiveStats() {
  const db = load()
  const banks = db.banks || []
  const totalUnits = banks.reduce((sum, b) => sum + Object.values(b.stock || {}).reduce((s, n) => s + Number(n || 0), 0), 0)
  const verifiedBanks = banks.filter(b => b.is_verified).length
  const donors = db.users.filter(u => u.role === 'donor')
  const activeDonors = donors.filter(u => u.available).length
  const openRequests = db.requests.filter(r => !['Fulfilled', 'Cannot Fulfil'].includes(r.status)).length
  const fulfilledRequests = db.requests.filter(r => r.status === 'Fulfilled').length
  return {
    totalUnits,
    verifiedBanks,
    totalBanks: banks.length,
    activeDonors,
    totalDonors: donors.length,
    openRequests,
    fulfilledRequests,
  }
}

// ---------- Emergency requests ----------
export function createRequest(data) {
  const db = load(), id = 'BC-' + (1000 + db.requests.length + 1), t = now()
  const req = { ...data, id, units: Number(data.units), status: 'Submitted', created_at: t, requester_id: viewerId(), history: [{ status: 'Submitted', at: t }] }
  const donors = db.users.filter(u => u.role === 'donor' && u.consent && u.available && u.blood_group === req.blood_group).sort((a, b) => (b.city === req.city) - (a.city === req.city))
  donors.forEach(d => notify(db, d.id, `New ${req.blood_group} ${req.component} request near ${req.city} (${req.id})`))
  if (donors.length) { req.status = 'Donors Notified'; req.history.push({ status: 'Donors Notified', at: now(), note: donors.length + ' matching donors alerted' }) }
  db.requests.unshift(req); save(db)
  const banksFound = searchBloodBanks({ bloodGroup: req.blood_group, component: req.component }).sort((a, b) => (b.city === req.city) - (a.city === req.city))
  return { request: req, donors: donors.map(mask), banks: banksFound }
}
export function getRequestStatus(id) { return load().requests.find(r => r.id.toLowerCase() === String(id).trim().toLowerCase()) || null }
export function getSampleRequests() { return load().requests.map(r => ({ ...r })) }
export function getMyRequests() { const v = viewerId(); return load().requests.filter(r => r.requester_id === v) }
// Full tracking view. Donor phone numbers are only included for the person who raised the request, and only after the donor accepted.
export function getRequestDetail(id) {
  const db = load(), req = getRequestStatus(id); if (!req) return null
  const isOwner = req.requester_id === viewerId()
  const responses = db.responses.filter(r => r.request_id === req.id).map(r => { const d = db.users.find(u => u.id === r.donor_id); return { accept: r.accept, at: r.at, donor: d ? { ...mask(d), phone: r.accept && isOwner ? d.phone : null } : null } })
  return { ...req, isOwner, responses }
}
export function getMatchingRequests(user) { // requests a donor could respond to
  const db = load()
  return db.requests.filter(r => r.blood_group === user.blood_group && !['Fulfilled', 'Cannot Fulfil'].includes(r.status)).map(r => ({ ...r, myResponse: (db.responses.find(x => x.request_id === r.id && x.donor_id === user.id) || {}).accept }))
}
export function getOpenRequests() { return load().requests.filter(r => !['Fulfilled', 'Cannot Fulfil'].includes(r.status)) }
export function respondToRequest(request_id, donor_id, accept) {
  const db = load(), req = db.requests.find(r => r.id === request_id); if (!req) return
  db.responses = db.responses.filter(r => !(r.request_id === request_id && r.donor_id === donor_id))
  db.responses.push({ request_id, donor_id, accept, at: now() })
  if (accept && ['Submitted', 'Donors Notified'].includes(req.status)) { req.status = 'Donor Responded'; req.history.push({ status: 'Donor Responded', at: now(), note: 'A donor accepted' }) }
  if (accept) notify(db, req.requester_id, `A donor accepted your request ${req.id}. Contact details are now visible on the tracking page.`)
  save(db)
}
// Blood bank workflow: action = 'confirm' | 'fulfil' | 'cannot'
export function bankAction(request_id, bank, action, reason = '') {
  const db = load(), req = db.requests.find(r => r.id === request_id); if (!req) return
  const next = { confirm: 'Blood Bank Confirmed', fulfil: 'Fulfilled', cannot: 'Cannot Fulfil' }[action]
  req.status = next; req.bank_name = bank.name; if (reason) req.reason = reason
  req.history.push({ status: next, at: now(), note: bank.name + (reason ? ': ' + reason : '') })
  notify(db, req.requester_id, `Request ${req.id}: ${next} by ${bank.name}`); save(db)
}

// ---------- Notifications ----------
export function getNotifications(user_id) {
  if (!user_id) return [{ id: 1, message: 'Sign in to see your notifications', is_read: true, created_at: 'Now' }]
  return load().notes.filter(n => n.user_id === user_id).slice(0, 20).map(n => ({ ...n, created_at: new Date(n.created_at).toLocaleString() }))
}

// ---------- Pre-screening result ----------
export function saveScreeningResult(user_id, result) { return updateProfile(user_id, { screening: { status: result.status, at: now() } }) }
export function getScreeningResult(user_id) { const u = load().users.find(x => x.id === user_id); return u ? u.screening || null : null }

// ---------- Shipment tracking (map) ----------
// Blood bank dispatches blood to the requesting hospital. Movement is simulated over duration_s seconds (real GPS = future scope).
export function dispatchShipment(request_id, bank) {
  const db = load(), req = db.requests.find(r => r.id === request_id); if (!req) return
  const from = bank.lat && bank.lng ? { lat: bank.lat, lng: bank.lng } : areaCoords[bank.city]
  const to = { ...areaCoords[req.city] }
  if (bank.city === req.city) to.lng += 0.02
  req.shipment = { id: 'SH-' + request_id.slice(3), request_id, from: { name: bank.name, ...from }, to: { name: `${req.hospital}, ${req.city}`, ...to }, blood_group: req.blood_group, component: req.component, units: req.units, dispatched_at: now(), duration_s: 90, driver_name: 'Ravi Kumar', driver_phone: '9000011111' }
  req.bank_name = bank.name
  if (!['Blood Bank Confirmed', 'Fulfilled'].includes(req.status)) req.status = 'Blood Bank Confirmed'
  req.history.push({ status: 'Blood dispatched', at: now(), note: 'From ' + bank.name })
  notify(db, req.requester_id, `Blood for request ${req.id} has been dispatched by ${bank.name}. Track it on the map.`); save(db)
}
