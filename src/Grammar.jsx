import { useEffect, useState } from 'react'
import {
  size,
  topics,
  units,
  sample,
  variants,
  question,
  kinds,
  levels,
  mix,
  grade,
  day,
  classify,
  schedule,
  types,
} from './grammar'
import { Forms } from './Forms'
import { lex } from './lexicon'
import { Traps } from './Traps'
import { Tools, Gloss, Words } from './GrammarTools'
import './Grammar.css'

const key = 'elat-grammar-v1'
const fresh = { attempts: [], errors: {}, custom: [], time: {}, light: false }
const pct = (a) =>
  a.length ? Math.round((100 * a.filter((x) => x.ok).length) / a.length) : null
const rating = (p) =>
  p === null
    ? ['Henüz başlanmadı', '']
    : p < 60
      ? ['Yeniden öğren', 'bad']
      : p < 75
        ? ['Eksikler var', 'warn']
        : p < 85
          ? ['Pekiştirme gerekli', 'yellow']
          : p < 95
            ? ['Başarılı', 'ok']
            : ['Çok iyi', 'gold']
const labels = {
  home: 'Grammar',
  lessons: 'Konu anlatımları',
  tests: 'Grammar testleri',
  errors: 'Hata defterim',
  due: 'Bugünkü tekrar',
  weak: 'Eksiklerim',
  mixed: 'Karışık sınav',
  stats: 'İstatistikler',
  tools: 'İçerik ekle ve yedekle',
  lesson: 'Ders',
  quiz: 'Test',
}
const date = (t) => new Date(t).toLocaleDateString('tr-TR')
export default function Grammar({ exit, addWord, backRef }) {
  const [db, set] = useState(
    () => JSON.parse(localStorage.getItem(key)) || fresh,
  )
  const [page, go] = useState('home'),
    [filter, filterBy] = useState(''),
    [word, lookup] = useState(''),
    [unit, setUnit] = useState(db.unit || 1)
  const [now, tick] = useState(Date.now),
    [warning, warn] = useState('')
  const all = [...topics, ...db.custom]
  const by = (id) => all.find((t) => t.id === id)
  const lesson = by(db.lesson) || topics[0]
  const session = db.session
  const q = session?.queue[0]
  const errors = Object.values(db.errors).filter((e) => by(e.topic))
  const due = errors
    .filter((e) => e.due <= now)
    .sort((a, b) => b.count - a.count)
  const change = (patch) => set((d) => ({ ...d, ...patch }))
  function open(p) {
    go(p)
    lookup('')
    window.scrollTo(0, 0)
  }
  function back() {
    if (word) lookup('')
    else if (page === 'home') exit()
    else open(page === 'lesson' ? 'lessons' : 'home')
  }
  useEffect(() => {
    backRef.current = back
    return () => {
      backRef.current = null
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(db))
    } catch {
      queueMicrotask(() => warn('Kayıt alanı dolu. Lütfen JSON yedeği al.'))
    }
  }, [db])
  useEffect(() => {
    let last = Date.now()
    const timer = setInterval(() => {
      const t = Date.now()
      tick(t)
      if (t - last >= 5000) {
        const elapsed = Math.min(t - last, 5000)
        last = t
        if (!document.hidden && ['lesson', 'quiz'].includes(page))
          set((d) =>
            d.duration === 25 && d.until < t && t < d.until + 300000
              ? d
              : {
                  ...d,
                  time: { ...d.time, [day()]: (d.time[day()] || 0) + elapsed },
                },
          )
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [page])
  const stats = all.map((t) => {
    const a = db.attempts.filter((x) => x.topic === t.id && !x.retry)
    const done = new Set(a.filter((x) => !x.manual).map((x) => x.i)).size
    return { ...t, p: pct(a), done, total: size(t), count: a.length }
  })
  const ranked = stats.filter((t) => t.count).sort((a, b) => a.p - b.p)
  const weak = ranked.filter((t) => t.p < 85)
  const finished = stats.filter((t) => t.done >= t.total)
  function read(t) {
    change({ lesson: t.id, unit: t.unit })
    setUnit(t.unit)
    open('lesson')
  }
  function start(queue) {
    if (!queue.length) return
    if (
      session?.queue.length &&
      !window.confirm(
        'Devam eden tur yerine yeni tur başlatılsın mı? Verdiğin cevaplar korunur.',
      )
    )
      return
    change({ session: { queue, score: 0, n: 0, retries: 0 } })
    open('quiz')
  }
  function run(t) {
    start(Array.from({ length: t.total }, (_, i) => question(t, i)))
  }
  function answer(value) {
    if (session.feedback) return
    const ok = grade(q, value),
      at = Date.now(),
      id = q.manual || q.topic + '-' + q.i,
      old = db.errors[id]
    const patch = {
      attempts: [
        ...db.attempts,
        {
          at,
          topic: q.topic,
          i: q.i,
          ok,
          manual: q.manual,
          retry: !!q.retry,
          ...(!ok ? { value, expected: q.key, type: classify(q, value) } : {}),
        },
      ],
    }
    if (!ok || old)
      patch.errors = {
        ...db.errors,
        [id]: {
          ...old,
          id,
          topic: q.topic,
          q,
          at: ok ? old.at : at,
          value: ok ? old.value : value,
          type: ok ? old.type : classify(q, value),
          count: (old?.count || 0) + Number(!ok),
          reviews: (old?.reviews || 0) + Number(!!old),
          ...schedule(old, ok, at),
        },
      }
    const queue = [...session.queue]
    if (!ok && !q.retry) {
      const t = by(q.topic)
      const related = [
        5, 6, 3, 7, 0, 10, 12, 10, 6, 10, 9, 12, 11, 14, 13, 16, 15, 18, 17, 20,
        19, 20, 23, 22,
      ]
      const alt = question(
        t,
        t.id === 'g0' ? related[q.i] : (q.i + (t.custom ? 1 : 4)) % size(t),
      )
      if (alt.en !== q.en) queue.splice(1, 0, { ...alt, retry: true })
    }
    change({
      ...patch,
      session: {
        ...session,
        queue,
        feedback: { ok, value },
        score: session.score + Number(ok && !q.retry),
        n: session.n + Number(!q.retry),
        retries: session.retries + Number(!!q.retry),
      },
    })
  }
  function advance() {
    change({
      session: { ...session, queue: session.queue.slice(1), feedback: null },
    })
    lookup('')
    window.scrollTo(0, 0)
  }
  function card(t, test = false) {
    const [label, color] = rating(t.p)
    return (
      <button
        className="topic"
        key={t.id}
        onClick={() => (test ? run(t) : read(t))}
      >
        <strong>{t.title}</strong>
        <span className={color}>
          {t.p !== null ? '%' + t.p + ' · ' : ''}
          {label}
        </span>
        <progress max={t.total} value={t.done} />
        <small>
          {t.done}/{t.total} soru ·{' '}
          {t.done >= t.total
            ? 'Tamamlandı'
            : t.done
              ? 'Devam ediyor'
              : 'Başlanmadı'}
        </small>
      </button>
    )
  }
  const visible = errors.filter((e) => !filter || e.topic === filter)
  const timeout = db.until - now
  const rest = db.duration === 25 && timeout <= 0 && timeout > -300000
  const left = Math.ceil((timeout + (rest ? 300000 : 0)) / 1000)
  return (
    <main className={'grammar ' + (db.light ? 'light' : '')}>
      <header>
        <button onClick={back} aria-label="Geri">
          ←
        </button>
        <strong>ELAT 100/100</strong>
        <button onClick={() => change({ light: !db.light })}>
          {db.light ? 'Koyu' : 'Açık'}
        </button>
      </header>
      {warning && <p role="alert">{warning}</p>}
      <div className="timer">
        {db.until ? (
          <>
            <b>
              {left > 0
                ? (rest ? 'Mola ' : 'Odak ') +
                  Math.floor(left / 60) +
                  ':' +
                  String(left % 60).padStart(2, '0')
                : 'Süre doldu'}
            </b>
            <button onClick={() => change({ until: null })}>Kapat</button>
          </>
        ) : (
          <>
            Odak{' '}
            {[15, 25].map((duration) => (
              <button
                key={duration}
                onClick={() =>
                  change({ duration, until: Date.now() + duration * 60000 })
                }
              >
                {duration === 15 ? '15 dk' : '25 + 5 dk'}
              </button>
            ))}
          </>
        )}
      </div>
      {page !== 'quiz' && <h1>{labels[page]}</h1>}
      {page === 'home' && (
        <>
          <button className="hero" onClick={() => open('due')}>
            Bugün · {due.length} soru / {new Set(due.map((e) => e.topic)).size}{' '}
            konu <b>→</b>
          </button>
          {(q || db.lesson) && (
            <button
              className="resume"
              onClick={() => open(q ? 'quiz' : 'lesson')}
            >
              Kaldığım yerden devam et · {q ? by(q.topic).title : lesson.title}{' '}
              →
            </button>
          )}
          <div className="tiles">
            {Object.keys(labels)
              .slice(1, 9)
              .map((p, i) => (
                <button
                  key={p}
                  onClick={() =>
                    p === 'mixed'
                      ? start(
                          mix(
                            [
                              ...weak.slice(0, 5),
                              ...mix(
                                topics.filter(
                                  (t) =>
                                    !weak
                                      .slice(0, 5)
                                      .some((w) => w.id === t.id),
                                ),
                              ),
                            ].slice(0, 15),
                          ).map((t) =>
                            question(t, Math.floor(Math.random() * size(t))),
                          ),
                        )
                      : open(p)
                  }
                >
                  <small>0{i + 1}</small>
                  {labels[p]}
                </button>
              ))}
          </div>
          <p>
            {finished.length} / {all.length} konu tamamlandı
          </p>
        </>
      )}
      {['lessons', 'tests'].includes(page) && (
        <>
          <select
            aria-label="Ünite"
            value={unit}
            onChange={(e) => setUnit(+e.target.value)}
          >
            {[...units, ...(db.custom.length ? ['Kendi derslerim'] : [])].map(
              (u, i) => (
                <option key={u} value={i + 1}>
                  {u}
                </option>
              ),
            )}
          </select>
          {stats
            .filter((t) => t.unit === unit)
            .map((t) => card(t, page === 'tests'))}
        </>
      )}
      {page === 'lesson' && (
        <Lesson
          key={lesson.id}
          t={lesson}
          run={() => run(stats.find((t) => t.id === lesson.id))}
        />
      )}
      {page === 'quiz' &&
        (q ? (
          <Exercise
            key={session.n + session.retries - (session.feedback ? 1 : 0)}
            {...{ session, q, answer, advance, lookup }}
            t={by(q.topic)}
          />
        ) : (
          <section>
            <h2>Tur tamamlandı</h2>
            {session.score} / {session.n} doğru · {session.retries} telafi
            <button className="hero" onClick={() => open('errors')}>
              Hata defterim →
            </button>
          </section>
        ))}
      {page === 'weak' && (
        <>
          <p>Başarısı %85’in altında olan {weak.length} konu var.</p>
          {weak.map((t) => card(t))}
        </>
      )}
      {page === 'due' && (
        <>
          <p>
            {due.length} soru hazır. Tekrar aralıkları 1, 3, 7, 14 ve 30 gün.
          </p>
          {!!due.length && (
            <button
              className="hero"
              onClick={() => start(due.map((e) => ({ ...e.q, retry: false })))}
            >
              Tekrara başla →
            </button>
          )}
          {[...new Set(due.map((e) => e.topic))].map((id) =>
            card(stats.find((t) => t.id === id)),
          )}
        </>
      )}
      {page === 'errors' && (
        <>
          <select
            aria-label="Konu"
            value={filter}
            onChange={(e) => filterBy(e.target.value)}
          >
            <option value="">Tüm konular</option>
            {all.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
          <Manual
            all={all}
            save={(e) => change({ errors: { ...db.errors, [e.id]: e } })}
          />
          {visible.length ? (
            <button
              className="hero"
              onClick={() =>
                start(visible.map((e) => ({ ...e.q, retry: false })))
              }
            >
              Yanlışları çöz · {visible.length}
            </button>
          ) : (
            <p>Henüz hata yok.</p>
          )}
          {visible
            .sort((a, b) => b.at - a.at)
            .map((e) => (
              <details key={e.id}>
                <summary>
                  {by(e.topic).title} · {date(e.at)}
                </summary>
                <p>{e.q.prompt}</p>
                <p className="bad">{e.value}</p>
                <p className="ok">{e.q.key}</p>
                {e.note || e.q.note || by(e.topic).rule}
                <p>
                  {e.type} · {e.count} hata · {e.reviews} tekrar
                </p>
                Sonraki tekrar · {date(e.due)}
                {e.count > 1 && (
                  <details>
                    <summary>Geçmiş yanıtlar</summary>
                    {db.attempts
                      .filter(
                        (a) =>
                          !a.ok &&
                          a.topic === e.topic &&
                          a.i === e.q.i &&
                          a.manual === e.q.manual,
                      )
                      .map((a) => (
                        <p key={a.at}>
                          {date(a.at)} · {a.value} → {a.expected} · {a.type}
                        </p>
                      ))}
                  </details>
                )}
              </details>
            ))}
        </>
      )}
      {page === 'stats' && <Stats {...{ db, ranked, stats, finished }} />}
      {page === 'tools' && (
        <Tools
          {...{ db, change }}
          reset={() => {
            setUnit(1)
            filterBy('')
          }}
        />
      )}
      {word && q && (
        <Gloss
          word={word}
          q={{ ...q, reveal: !!session.feedback }}
          close={() => lookup('')}
          addWord={addWord}
        />
      )}
    </main>
  )
}
function Lesson({ t, run }) {
  const s = sample(t.examples[0])
  return (
    <>
      <h2>{t.title}</h2>
      <p>{t.rule}</p>
      <section className="blue">{t.formula}</section>
      {t.id === 'g0' && (
        <section>
          <h3>Önce özneyi bul</h3>
          <p>
            Türkçede “Ben öğrenciyim” derken -yim yeter. İngilizcede I ile a
            student arasına am gelir. Meslek, sıfat ve yer için aynı bağlantıyı
            kur.
          </p>
          {[
            'I am a student. / I am not a student. / Am I a student?',
            'She is here. / She is not here. / Is she here?',
            'They are tired. / They are not tired. / Are they tired?',
          ].map((x, i) => (
            <p key={x}>
              <b className="blue">{x}</b>
              <br />
              {
                [
                  'Öğrenciyim / değilim / öğrenci miyim?',
                  'Burada / burada değil / burada mı?',
                  'Yorgunlar / yorgun değiller / yorgunlar mı?',
                ][i]
              }
            </p>
          ))}
          <p>
            Özne + be + bilgi. Olumsuzda be sonrasına not ekle. Soruda be başa
            geçer.
          </p>
          <p>
            Are you ready? → Hazır mısın? Yes, I am. / No, I’m not. → Evet,
            hazırım. / Hayır, değilim.
          </p>
          <p className="warn">
            I’m, she’s, they’re olumlu kısaltmalardır. I am not → I’m not. Dün
            için was / were kullan. Now şu an, today bugün demek.
          </p>
        </section>
      )}
      <Forms id={t.id} />
      <details open>
        <summary>Çevirili örnekler</summary>
        {t.examples.map((row, i) => {
          const x = sample(row, i)
          return (
            <p key={row}>
              <b>{x.en}</b>
              <br />
              {x.tr}
            </p>
          )
        })}
      </details>
      <details>
        <summary>Hata ve istisnalar</summary>
        <p className="warn">{t.tip}</p>
        {variants(s.answer).length > 0 && (
          <p className="bad">✕ {s.gap.replace('___', variants(s.answer)[0])}</p>
        )}
        <p className="ok">
          ✓ {s.en} · {s.tr}
        </p>
      </details>
      <p className="purple">Sınav ipucu · {t.tip}</p>
      <small>Akılda tut · {t.formula}</small>
      {t.id === 'g0' && <Traps />}
      <button className="hero" onClick={run}>
        Teste başla →
      </button>
    </>
  )
}
function Exercise({ q, t, session, answer, advance, lookup }) {
  const [tokens] = useState(() => {
    const a = mix(q.en.split(' '))
    return a.join(' ') === q.en ? a.reverse() : a
  })
  const [order, arrange] = useState([]),
    [value, type] = useState('')
  const fb = session.feedback
  const total =
    session.n +
    session.queue.filter((x) => !x.retry).length -
    Number(!!fb && !q.retry)

  return (
    <>
      <small>
        {q.retry ? 'Telafi' : levels[Math.min(3, Math.floor(q.i / 5))]} ·{' '}
        {kinds[q.kind] || 'Kişisel soru'} · {session.n}/{total}
      </small>
      <progress value={session.n} max={total || 1} />
      <section>
        {q.kind === 7 && <p>Metindeki eksik kısmı tamamla.</p>}
        <h2>
          {q.kind === 6 || q.order ? (
            q.prompt
          ) : (
            <Words text={q.prompt} lookup={lookup} />
          )}
        </h2>
        {q.hint && <p>{q.hint}</p>}
        {!fb ? (
          q.options.length ? (
            q.options.map((o) => (
              <button key={o} className="opt" onClick={() => answer(o)}>
                {o}
              </button>
            ))
          ) : q.order ? (
            <>
              <p>
                İngilizce sözcükleri sırala. Geri almak için seçtiğin sözcüğe
                dokun.
              </p>
              <div className="line">
                {order.map((i) => (
                  <button
                    key={i}
                    onClick={() => arrange(order.filter((x) => x !== i))}
                  >
                    {tokens[i]}
                  </button>
                ))}
              </div>
              {tokens.map((x, i) => (
                <button
                  disabled={order.includes(i)}
                  key={i}
                  onClick={() => arrange([...order, i])}
                >
                  {x}
                </button>
              ))}
              <button
                className="hero"
                disabled={tokens.length !== order.length}
                onClick={() => answer(order.map((i) => tokens[i]).join(' '))}
              >
                Kontrol et
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (value.trim()) answer(value)
              }}
            >
              <input
                value={value}
                onChange={(e) => type(e.target.value)}
                placeholder={
                  q.kind === 2
                    ? 'Sadece düzeltilen kısmı yaz'
                    : 'Eksik kısmı yaz'
                }
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
              />
              <button className="hero" disabled={!value.trim()}>
                Kontrol et
              </button>
            </form>
          )
        ) : (
          <div role="status">
            <h2 className={fb.ok ? 'ok' : 'bad'}>
              {fb.ok ? 'Doğru' : 'Tekrar bakalım'}
            </h2>
            <p>Cevabın · {fb.value}</p>
            <p className="ok">Doğru cevap · {q.key}</p>
            <Words text={q.en} lookup={lookup} />
            <p>{q.tr}</p>
            <p>{q.note || t.rule}</p>
            {!q.note && (
              <>
                <p className="blue">{t.formula}</p>
                <p className="purple">{t.tip}</p>
              </>
            )}
            <p>
              {[...new Set(q.en.toLowerCase().match(/[a-z']+/g))]
                .filter((w) => lex[w] && w.length > 2)
                .slice(-3)
                .map((w) => w + ' → ' + lex[w].turkish)
                .join(' · ')}
            </p>
            <small>Kelime bilgisi için İngilizce sözcüğe dokun.</small>
            <button className="hero" onClick={advance}>
              {session.queue.length === 1
                ? 'Sonucu gör'
                : session.queue[1].retry
                  ? 'Telafi sorusu →'
                  : 'Devam →'}
            </button>
          </div>
        )}
      </section>
    </>
  )
}
function Manual({ all, save }) {
  const [msg, show] = useState('')
  return (
    <details>
      <summary>+ Kişisel hata ve not</summary>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const form = e.currentTarget
          const f = Object.fromEntries(new FormData(form))
          if (!f.prompt.trim() || !f.key.trim()) return
          const id = crypto.randomUUID()
          save({
            ...f,
            id,
            at: Date.now(),
            count: 1,
            reviews: 0,
            ...schedule(null, false),
            q: {
              ...f,
              manual: id,
              i: 0,
              kind: 8,
              options: [],
              en: f.key,
              tr: f.note,
            },
          })
          form.reset()
          show('Kaydedildi.')
        }}
      >
        {['prompt', 'value', 'key', 'note'].map((name, i) => (
          <input
            key={name}
            required
            name={name}
            placeholder={
              ['Soru', 'Yanlış cevabım', 'Doğru cevap', 'Açıklama ve not'][i]
            }
          />
        ))}
        <select name="topic">
          {all.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select name="type">
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <button>Kaydet</button>
        {msg}
      </form>
    </details>
  )
}
function Stats({ db, stats, ranked, finished }) {
  const first = new Map()
  for (const x of db.attempts)
    if (!x.retry && !first.has(x.topic + '-' + x.i))
      first.set(x.topic + '-' + x.i, x)
  const dates = new Set(db.attempts.map((x) => day(x.at)))
  function ago(i) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    return day(+d)
  }
  let streak = 0
  const offset = dates.has(ago(0)) ? 0 : 1
  while (dates.has(ago(streak + offset))) streak++
  const complete = units.filter((_, i) =>
    stats.filter((t) => t.unit === i + 1).every((t) => finished.includes(t)),
  )
  const solved = stats.filter((t) => !t.custom).reduce((a, t) => a + t.done, 0)
  return (
    <>
      <section>
        Bugün {Math.floor((db.time[day()] || 0) / 1000)} sn · {streak} günlük
        seri
        <h2>{db.attempts.length} cevap</h2>
        <p>
          İlk denemeler · {first.size} soru ·{' '}
          {first.size ? '%' + pct([...first.values()]) : 'Henüz başlanmadı'}
        </p>
        {[false, true].map((r) => {
          const a = db.attempts.filter((x) => x.retry === r)
          const ok = a.filter((x) => x.ok).length
          return (
            <p key={String(r)}>
              {r ? 'Telafi' : 'Ana testler ve tekrarlar'} · {ok} doğru /{' '}
              {a.length - ok} yanlış
            </p>
          )
        })}
        <progress
          max={topics.reduce((n, t) => n + size(t), 0)}
          value={solved}
        />
        {solved} / {topics.reduce((n, t) => n + size(t), 0)} soru ·{' '}
        {complete.length}/16 ünite
        {complete.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </section>
      <section>
        <h3>7 günlük başarı</h3>
        {Array.from({ length: 7 }, (_, i) => {
          const d = ago(6 - i),
            p = pct(db.attempts.filter((x) => day(x.at) === d && !x.retry))
          return (
            <div className="graph" key={d}>
              {d.slice(5)}
              <progress value={p || 0} max="100" />
              {p === null ? '—' : '%' + p}
            </div>
          )
        })}
      </section>
      {['En zayıf', 'En başarılı'].map((label, i) => (
        <section key={label}>
          <h3>{label} 5 konu</h3>
          {!ranked.length && 'Henüz başlanmadı'}
          {(i ? [...ranked].reverse() : ranked).slice(0, 5).map((t) => (
            <p key={t.id}>
              {t.title} · %{t.p}
            </p>
          ))}
        </section>
      ))}
    </>
  )
}
