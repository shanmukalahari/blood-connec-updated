// Smart Donor Pre-Screening. Edit RULES to match NACO / NBTC guidelines. This is a preliminary self-check, never a final eligibility decision.
export const RULES = {
  minAge: 18, maxAge: 65, minWeight: 45,
  gapDays: { Male: 90, Female: 120 }, // minimum gap since last whole-blood donation
  deferDays: { fever: 14, cold: 14, unwell: 14, antibiotics: 14, medChange: 14, vaccine: 14, dental: 7, tattoo: 180, surgery: 180, pregnancy: 365 },
}
export const SERIOUS = { heart: 'Heart disease', diabetes: 'Diabetes (on insulin or poorly controlled)', epilepsy: 'Epilepsy', hepatitis: 'Hepatitis / jaundice', hiv: 'HIV/AIDS', cancer: 'Cancer', tb: 'Tuberculosis', malaria: 'Malaria', bleeding: 'Bleeding disorder', anemia: 'Severe anaemia' }
const TEXT = {
  fever: ['Fever today', 'Donating while you have a fever is unsafe for you and can pass infection on.'],
  cold: ['Cold, flu, sore throat or cough', 'Respiratory infections need to clear completely before donating.'],
  unwell: ['Feeling unwell today', 'You should feel fully healthy on the day of donation.'],
  antibiotics: ['Recent antibiotics', 'An infection is being treated; wait until the course is finished and you feel well.'],
  medChange: ['Recent medication change', 'A new or changed medicine can affect donor safety; a doctor should confirm.'],
  vaccine: ['Recent vaccination', 'Some vaccines require a short waiting period.'],
  dental: ['Recent dental work', 'Wait a few days after dental procedures.'],
  tattoo: ['Recent tattoo or piercing', 'Tattoos and piercings carry an infection risk, so a waiting period applies.'],
  surgery: ['Recent surgery', 'Your body needs time to recover and the blood bank must check the procedure.'],
  pregnancy: ['Pregnancy or breastfeeding', 'Donation is deferred during pregnancy and while breastfeeding.'],
}
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }

export function evaluatePreScreening(a) {
  const review = [], defer = []; let eligibleOn = null
  const age = Number(a.age), weight = Number(a.weight)
  if (!age || age < RULES.minAge || age > RULES.maxAge) review.push({ text: `Age ${a.age || '(missing)'}`, explain: `Donors are usually ${RULES.minAge}-${RULES.maxAge} years old. A doctor must decide for anyone outside this range.` })
  if (!weight || weight < RULES.minWeight) review.push({ text: `Weight ${a.weight || '(missing)'} kg`, explain: `A minimum weight of ${RULES.minWeight} kg is usually required to donate safely.` })
  Object.entries(SERIOUS).forEach(([k, label]) => { if ((a.conditions || []).includes(k)) review.push({ text: label, explain: 'This condition needs a medical opinion before any donation is considered.' }) })
  if (a.thinners) review.push({ text: 'Blood-thinning medicine', explain: 'Blood thinners affect bleeding and the quality of the donation, so a doctor must review this.' })
  const wait = (key, days) => { defer.push({ text: TEXT[key][0], explain: TEXT[key][1] + ` A typical wait is ${days} days.` }); const d = addDays(new Date(), days); if (!eligibleOn || d > eligibleOn) eligibleOn = d }
  Object.keys(RULES.deferDays).forEach(k => { if (a[k]) wait(k, RULES.deferDays[k]) })
  if (a.lastDonation) {
    const gap = RULES.gapDays[a.gender] || RULES.gapDays.Female, next = addDays(a.lastDonation, gap)
    if (next > new Date()) { defer.push({ text: 'Recent whole-blood donation', explain: `At least ${Math.round(gap / 30)} months are needed between whole-blood donations.` }); if (!eligibleOn || next > eligibleOn) eligibleOn = next }
  }
  const status = review.length ? 'Medical review required' : defer.length ? 'Temporary deferral may apply' : 'Further assessment may be possible'
  const reasons = [...review, ...defer]
  const nextSteps = status === 'Medical review required' ? ['Speak to a doctor or the blood bank medical officer before donating.', 'Carry any prescriptions or reports to the donation centre.']
    : status === 'Temporary deferral may apply' ? [eligibleOn ? `You may be able to check again after ${eligibleOn.toDateString()}.` : 'Check again once the reasons above no longer apply.', 'Take this pre-screening again then.']
    : ['Visit an authorised blood bank or donation camp for the full medical check.', 'Eat well, drink water and sleep before donating.']
  if (!reasons.length) reasons.push({ text: 'No concerns found in your answers', explain: 'Your answers did not trigger any rule. The doctor at the centre still checks haemoglobin, blood pressure and pulse.' })
  return { status, reasons, nextSteps, eligibleOn: eligibleOn ? eligibleOn.toISOString() : null }
}
