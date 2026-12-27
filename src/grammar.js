import { raw, contexts } from './syllabus.js'
import { personal } from './personal.js'
export const levels = ['Kolay', 'Orta', 'Zor', 'Sınav']
export const kinds = [
  'Seçim',
  'Boşluk doldur',
  'Hatalı bölümü düzelt',
  'Sırala',
  'Cümleyi tamamla',
  'Türkçeye çevir',
  'İngilizceye çevir',
  'Paragraf • Cloze',
]
export const types = [
  'Grammar',
  'Vocabulary',
  'Word order',
  'Spelling',
  'Missing word',
  'Preposition',
  'Article',
  'Singular / Plural',
]
const banks = {
  n: 'Maya Ada Elif Lisa Nina',
  adj: 'tired/yorgun happy/mutlu ready/hazır sad/üzgün hungry/aç',
  job: 'doctor/doktor teacher/öğretmen nurse/hemşire driver/sürücü lawyer/avukat',
  pl: 'books/kitaplar pens/kalemler bags/çantalar keys/anahtarlar cups/fincanlar',
  obj: 'book/kitap pen/kalem bag/çanta key/anahtar cup/fincan',
  jobs: 'teachers/öğretmenler coaches/antrenörler tutors/eğitmenler instructors/eğitmenler trainers/eğitmenler',
  mass: 'rice/pirinç sugar/şeker flour/un salt/tuz coffee/kahve',
  day: 'Monday/pazartesi Tuesday/salı Friday/cuma Sunday/pazar Saturday/cumartesi',
  time: 'on_Mondays/pazartesileri every_day/her_gün on_Fridays/cumaları at_night/geceleri on_Sundays/pazarları',
}
const groups =
  `am is are|aren't isn't wasn't|she her hers|it its it's|we us our|they them their|France French France's|Japanese Japan Japan's|Turkish Turkey Turkey's|Canada Canadian Canada's|kind kindness kinder|new newly newer|a an the|don't doesn't didn't|do does did|where when why who|always sometimes rarely|often rarely never|never rarely usually|have has had|hasn't haven't hadn't|at on in under|eggs egg egg's|some any many|many much most|of for to|my mine me|our ours us|their theirs them|yours your you|sister's sisters sisters'|brothers' brother's brothers|children's childrens' children|father's fathers fathers'|was were are|can't can isn't|can does is|couldn't didn't wasn't|than then that|more most much|the a an|better best good|worse worst bad|shouldn't doesn't isn't|careful carefully care|well good better|happy happily happiness|and but because although|already yet still|ever never always|just since for|won't isn't doesn't|shall are do`
    .split('|')
    .map((g) => g.split(' '))
const verbs =
  `work works worked working|study studies studied studying|watch watches watched watching|play plays played playing|go goes went going gone|buy buys bought buying|see sees saw seeing seen|stop stops stopped stopping|take takes took taking taken|come comes came coming|leave leaves left leaving|read reads reading|swim swims swimming swam|wait waits waited waiting|help helps helped helping|run runs ran running|make makes made making|walk walks walked walking|wear wears wore wearing|know knows knew knowing|want wants wanted wanting|believe believes believed believing|think thinks thought thinking|tall taller tallest|big bigger biggest|finish finishes finished finishing|eat eats ate eating eaten|write writes wrote written|be been being|stay stays stayed staying|rest rests rested resting|call calls called calling|drive drives drove driving driven|arrive arrives arrived arriving|cook cooks cooked cooking|visit visits visited visiting|fly flies flew flying flown|do does doing done|change changes changed changing|bring brings brought bringing|travel travels travelled travelling|meet meets met meeting`
    .split('|')
    .map((g) => g.split(' '))
export const norm = (s) =>
  s
    .trim()
    .toLowerCase()
    .replaceAll('i̇', 'i')
    .replaceAll('ı', 'i')
    .replace(/[’‘]/g, "'")
    .replace(/[.!?,:;"]/g, '')
    .replace(/\s+/g, ' ')
export function variants(key) {
  const k = key.toLowerCase()
  const g = [...groups, ...verbs].find((a) => a.includes(k)) || []
  return g
    .filter((a) => a !== k)
    .map((a) =>
      key[0] === key[0].toUpperCase() ? a[0].toUpperCase() + a.slice(1) : a,
    )
}
let unit = 0
export const topics = raw
  .split('\n')
  .flatMap((line) => {
    if (line.startsWith('#')) {
      unit++
      return []
    }
    const [title, rule, formula, tip, ...examples] = line.split('|')
    return [
      {
        id: 'g' + raw.indexOf(line),
        unit,
        title,
        rule,
        formula,
        tip,
        examples,
      },
    ]
  })
  .map((t, i) => ({ ...t, id: 'g' + i }))
export const units = raw
  .split('\n')
  .filter((l) => l.startsWith('#'))
  .map(
    (l, i) =>
      (i < 12 ? 'A2 · ' + (i + 1) : 'B1 · ' + (i - 11)) +
      ' / ' +
      l.slice(1).replace('B1 · ', ''),
  )
export function sample(row, i = 0) {
  const [en, tr] = row.split('=').map((s, j) =>
    s.replace(/@(\w+)/g, (_, k) => {
      const pair = banks[k].split(' ')[i % 5].split('/')
      return (pair[j] || pair[0]).replaceAll('_', ' ')
    }),
  )
  const answer = en.match(/\[(.+?)\]/)[1]
  return {
    en: en.replace(/[[\]]/g, ''),
    gap: en.replace(/\[.+?\]/, '___'),
    answer,
    tr: (tr[0].toLocaleUpperCase('tr') + tr.slice(1))
      .replace(/(Yorgun|Mutlu) misin/g, '$1 musun')
      .replace(/(Aç|Hazır) misin/g, '$1 mısın')
      .replace('Üzgün misin', 'Üzgün müsün')
      .replace(
        /(defterler|kalemler|fincanlar|kitaplar|çantalar|anahtarlar) burada mıydı/i,
        (_, a) => a + ' burada ' + (/kalemler/i.test(a) ? 'miydi' : 'mıydı'),
      ),
  }
}
export function mix(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const size = (t) =>
  t.custom ? t.examples.length : t.id === 'g0' ? personal.length : 20
export function question(t, i) {
  const ix = i % t.examples.length,
    n = Math.floor(i / 4)
  const special = t.id === 'g0' ? personal[i] : null
  const s = sample(special?.example || t.examples[ix], n)
  const others = t.examples.filter((_, j) => j !== ix).map((x) => sample(x, n))
  let kind = [0, 1, 5, 3, 4, 0, 2, 6, 3, 5, 0, 2, 2, 6, 3, 4, 6, 2, 4, 7][
    i % 20
  ]
  if (special)
    kind = [
      0, 1, 0, 3, 0, 1, 2, 0, 1, 0, 4, 0, 0, 4, 1, 7, 1, 2, 0, 7, 0, 1, 0, 0,
    ][i]
  const wrong = special?.wrong || variants(s.answer)
  if (t.id === 'g29' && kind === 1) s.alt = ['to swim']
  if (t.id === 'g52' && i === 1) s.alt = ['yet']
  if (t.id === 'g23' && kind === 1) s.alt = ['on top of']
  if (t.id === 'g55' && kind === 1) s.alt = ['not', 'not ever']
  if (t.id === 'g5' && kind === 1) s.alt = ['nice']
  if (t.id === 'g11' && kind === 1) s.alt = ['what days', 'on which days']
  if (t.id === 'g12' && kind === 1) s.alt = ['frequently']
  if (t.id === 'g52' && ix === 1) s.alt = ['yet']
  if (t.id === 'g29' && ix === 2 && kind === 2) s.alt = ['to wait']
  if (t.id === 'g10' && ix === 1) s.alt = ['regularly watches']
  if (t.id === 'g7' && ix === 1) s.alt = ['learns', 'practises', 'practices']
  if (t.id === 'g45' && ix === 1) s.alt = ['ought not to']
  if (t.id === 'g60' && ix === 1) s.alt = ['will not']
  if (t.id === 'g1' && ix === 1) s.alt = ['are not']
  if (t.id === 'g5' && ix === 2)
    wrong.splice(0, wrong.length, 'newly', 'newness')
  if (t.custom) kind = 1
  if (!special && t.id === 'g5' && ix === 1)
    wrong.splice(0, 2, 'kindness', 'kindest')
  if (!special && t.id === 'g12' && ix === 3) wrong.splice(0, 2, 'many', 'much')
  if (!special && t.id === 'g16' && ix === 2) wrong.splice(0, 2, 'many', 'a')
  if (!special && t.id === 'g11' && ix === 1)
    s.alt = ['what days', 'on which days']
  if (!special && t.id === 'g12' && ix === 1) s.alt = ['frequently']
  if (!special && t.id === 'g29' && ix !== 3)
    s.alt = [['to read', 'to swim', 'to wait'][ix]]

  if (t.id === 'g35' && ix === 2) s.alt = ['puts on']

  if (t.id === 'g44' && ix === 3) s.alt = ['remain']
  if (t.id === 'g55' && ix === 1) s.alt = ['not', 'not ever']
  if (t.id === 'g53' && ix === 3) s.alt = ['travelled by air']
  if (t.id === 'g58' && ix === 3) s.alt = ['is not']
  if (t.id === 'g0' && i === 17) s.alt = ['making an effort']
  if ([3, 5, 6].includes(kind)) delete s.alt
  if (
    !special &&
    kind === 2 &&
    [
      'a',
      'the',
      'an',
      'is',
      'are',
      'was',
      'were',
      'have',
      'has',
      'many',
      'much',
      'some',
      'ever',
      'never',
      'new',
      'always',
      'on',
      'in',
      'under',
      'at',
      'of',
    ].includes(s.answer.toLowerCase())
  )
    kind = 1
  if (!wrong.length && [0, 2, 4, 7].includes(kind)) kind = 1
  if (!others.length && [5, 6].includes(kind)) kind = 3
  const order = kind === 3
  const key = kind === 5 ? s.tr : kind === 6 || order ? s.en : s.answer
  let prompt =
    kind === 5
      ? s.en
      : kind === 6 || order
        ? s.tr
        : kind === 2
          ? s.gap.replace('___', '【' + wrong[0] + '】')
          : s.gap
  const distractors =
    kind === 5
      ? others.map((o) => o.tr)
      : kind === 6
        ? others.map((o) => o.en)
        : wrong
  const options = [0, 4, 5, 6, 7].includes(kind)
    ? [...new Set(distractors)].filter((x) => norm(x) !== norm(key)).slice(0, 2)
    : []
  if (options.length)
    options.splice(
      (i + Number(t.id.slice(1)) || 0) % (options.length + 1),
      0,
      key,
    )
  if (kind === 7 && !special) {
    const [en, tr] = contexts[Number(t.id.slice(1))].split('=')
    prompt = en + ' ' + prompt
    s.tr = tr + ' ' + s.tr
    s.en = en + ' ' + s.en
  }
  const hint = [5, 6, 3].includes(kind) ? '' : s.tr
  return {
    ...s,
    topic: t.id,
    i,
    key,
    prompt,
    hint,
    kind,
    options,
    order,
    note: special?.note,
  }
}
export const days = [1, 3, 7, 14, 30]
export function grade(q, value) {
  const expand = (s) =>
    norm(s)
      .replace(
        /\b(is|are|was|were|has|have|do|does|did|could|should)n'?t\b/g,
        '$1 not',
      )
      .replace(/\b(can't|cant|can not)\b/g, 'cannot')
      .replace(/\bwon't\b/g, 'will not')
  return [q.key, ...(q.alt || [])].some((a) => expand(a) === expand(value))
}
export function classify(q, a) {
  if (q.order) return types[2]
  if ([5, 6].includes(q.kind)) return types[1]
  if (['a', 'an', 'the'].includes(norm(q.key))) return types[6]
  if (['in', 'at', 'on', 'to', 'of', 'under', 'for'].includes(norm(q.key)))
    return types[5]
  if (norm(a).split(' ').length < norm(q.key).split(' ').length) return types[4]
  if (
    ['am', 'is', 'are', 'was', 'were', 'has', 'have', 'eggs'].includes(
      norm(q.key),
    )
  )
    return types[7]
  return !q.options.length && !variants(q.key).map(norm).includes(norm(a))
    ? types[3]
    : types[0]
}
export const day = (ms = Date.now()) => new Date(ms).toLocaleDateString('sv-SE')
export function schedule(old, ok, now = Date.now()) {
  if (ok && old?.due > now) return old
  const step = ok ? Math.min(4, (old?.step ?? -1) + 1) : 0
  const d = new Date(now)
  d.setDate(d.getDate() + days[step])
  return { step, due: +d }
}
