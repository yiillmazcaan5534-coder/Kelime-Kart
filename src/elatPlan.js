import { cards } from './elatWords.js'
export const modes = [
  'İngilizce → Türkçe',
  'Türkçe → İngilizce',
  'Boşluk doldur',
  'Kalıbı seç',
  'Yazarak hatırla',
  'Cümle kur',
  'Dinle ve yaz',
]
export const ratings = ['Bilmiyorum', 'Zorlandım', 'Biliyorum', 'Çok kolay']
export const empty = { words: {}, days: {}, scores: {}, session: null }
export function dateKey(d = new Date()) {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
}
export const normal = (s) =>
  s
    .trim()
    .toLowerCase()
    .replaceAll('i̇', 'i')
    .replace(/[.!?,;:“”"]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
export const learned = (r) =>
  !!r && r.rating >= 2 && r.successDays.length >= 3 && r.kinds.length >= 2
export const due = (db, today) =>
  cards
    .filter((w) => db.words[w.english]?.next <= today)
    .sort((a, b) => db.words[b.english].wrong - db.words[a.english].wrong)
export function mark(db, id, mode, ok, rating, today) {
  const name = cards[id].english
  const prev = db.words[name] || {
    first: today,
    successDays: [],
    kinds: [],
    wrong: 0,
    count: 0,
  }
  const unique = (values, v) => [...new Set([...values, v])]
  const success = ok && rating >= 2
  const next =
    [1, 3, 7, 14, 30].map((n) => prev.first + n).find((d) => d > today) ??
    today + 30
  const record = {
    ...prev,
    last: today,
    rating: ok ? rating : 0,
    wrong: prev.wrong + Number(!ok),
    count: prev.count + 1,
    next: success
      ? prev.last === today && prev.rating < 2
        ? prev.next
        : next
      : today + 1,
    successDays: success ? unique(prev.successDays, today) : [],
    kinds: success ? unique(prev.kinds, mode) : [],
  }
  const [correct, total] = db.scores[mode] || [0, 0]
  return {
    ...db,
    start: db.start ?? today,
    words: { ...db.words, [name]: record },
    days: { ...db.days, [today]: unique(db.days[today] || [], id) },
    scores: { ...db.scores, [mode]: [correct + Number(ok), total + 1] },
  }
}
export function options(w, mode, seed) {
  const pool = cards.filter(
    (c) => c.id !== w.id && Math.floor(c.id / 10) === Math.floor(w.id / 10),
  )
  const picks = [
    w,
    ...[0, 3, 6].map((i) => pool[(i + seed + w.id) % pool.length]),
  ]
  const label = (c) =>
    mode === 0
      ? c.turkish
      : mode === 3
        ? c.patterns[seed % 3].split(' · ')[0]
        : c.english
  const pos = seed % 4
  const answers = picks.slice(1)
  answers.splice(pos, 0, w)
  return answers.map((c) => ({ ...c, label: label(c) }))
}
