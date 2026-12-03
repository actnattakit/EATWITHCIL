import { CATS } from './data.js'

export const catById = Object.fromEntries(CATS.map((c) => [c.id, c]))

export function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
}

// pick: { [catId]: 'like' | 'veto' }
const likedOf = (pick) => Object.keys(pick).filter((k) => pick[k] === 'like')
const vetoOf = (pick) => Object.keys(pick).filter((k) => pick[k] === 'veto')

export function catScore(r, pick) {
  const liked = likedOf(pick)
  if (!liked.length) return 0.5
  const hits = r.tags.filter((t) => liked.includes(t)).length
  return Math.min(1, hits / Math.min(liked.length, 2))
}

export function isVetoed(r, pick) {
  return vetoOf(pick).some((v) => r.tags.includes(v))
}

export function buildDeck(all, picks, opts, history) {
  return all
    .filter((r) => (opts.includeOutside ? true : r.area === 'in'))
    .filter((r) => !isVetoed(r, picks[0]) && !isVetoed(r, picks[1]))
    .filter((r) => !(opts.hideVisited && history.visited?.[r.id] && Date.now() - history.visited[r.id] < 7 * 864e5))
    .map((r) => ({ r, s: catScore(r, picks[0]) + catScore(r, picks[1]) }))
    .sort((a, b) => b.s - a.s || Math.random() - 0.5)
    .slice(0, 20)
    .map((x) => x.r)
}

// swipes: [{id: 'like'|'ok'|'nope'}, {…}]
export function rank(deck, picks, swipes, favs = {}) {
  const sw = { like: 1, ok: 0.5, nope: 0 }
  return deck
    .filter((r) => swipes[0][r.id] !== 'nope' && swipes[1][r.id] !== 'nope')
    .map((r) => {
      const p = [0, 1].map((i) => 0.5 * catScore(r, picks[i]) + 0.5 * sw[swipes[i][r.id] ?? 'ok'])
      const avg = (p[0] + p[1]) / 2
      const harmony = Math.min(p[0], p[1])
      let score = 100 * (0.5 * avg + 0.5 * harmony) + (favs[r.id] || r.mine ? 5 : 0)
      score = Math.min(100, Math.round(score))
      const both = swipes[0][r.id] === 'like' && swipes[1][r.id] === 'like'
      return { r, score, both }
    })
    .sort((a, b) => b.score - a.score)
}

export const mapsUrl = (r) =>
  r.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + ' ภูเก็ต')}`

// Google Places API (New) text search. Needs the user's own key (stored in this browser only).
const PHUKET_TOWN = { latitude: 7.8804, longitude: 98.3923 }
export async function searchPlaces(query, key, nearTown = true) {
  const body = { textQuery: query, languageCode: 'th', maxResultCount: 15 }
  if (nearTown) body.locationBias = { circle: { center: PHUKET_TOWN, radius: 6000 } }
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask':
        'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.priceLevel,places.googleMapsUri,places.location,places.regularOpeningHours.weekdayDescriptions',
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error?.message || `HTTP ${res.status}`)
  const data = await res.json()
  return (data.places || []).map((p) => {
    const lat = p.location?.latitude, lng = p.location?.longitude
    const dist = lat ? Math.hypot((lat - PHUKET_TOWN.latitude) * 111, (lng - PHUKET_TOWN.longitude) * 109) : 0
    const lvl = { PRICE_LEVEL_INEXPENSIVE: 'b1', PRICE_LEVEL_MODERATE: 'b2', PRICE_LEVEL_EXPENSIVE: 'b3', PRICE_LEVEL_VERY_EXPENSIVE: 'b3' }[p.priceLevel]
    return {
      id: 'g_' + p.id,
      name: p.displayName?.text || '',
      area: dist <= 6 ? 'in' : 'out',
      tags: lvl ? [lvl] : [],
      note: p.formattedAddress || '',
      rating: p.rating, ratings: p.userRatingCount,
      hours: p.regularOpeningHours?.weekdayDescriptions?.[0] || '',
      mapsUrl: p.googleMapsUri,
      source: 'google',
    }
  })
}
