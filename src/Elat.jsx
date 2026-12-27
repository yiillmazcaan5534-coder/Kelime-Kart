import { useState, useEffect } from 'react'
import { cards, days } from './elatWords'
import {
  modes,
  ratings,
  empty,
  dateKey,
  normal,
  learned,
  due,
  mark,
  options,
} from './elatPlan'
import { canSpeak, speakEnglish } from './speech'
import './Elat.css'

function Listen({ text }) {
  const [error, set] = useState(false)
  return canSpeak() ? (
    <button onClick={() => speakEnglish(text).catch(() => set(true))}>
      {error ? 'Ses açılamadı · Yeniden dene' : '▷ Dinle'}
    </button>
  ) : (
    <small>Bu cihazda ses yok.</small>
  )
}
const pageCards = (n) => cards.slice(n * 10, n * 10 + 10)

const rate = ([c, t] = [0, 0]) => (t ? '%' + Math.round((100 * c) / t) : '—')
export default function Elat({ lists, progress, setProgress, exit, backRef }) {
  const db = progress.elat || empty
  const [now, tick] = useState(dateKey)
  const [view, go] = useState('home')
  const [index, select] = useState(0)
  const [id, open] = useState(0)
  const [message, msg] = useState('')
  const save = (next) => setProgress((old) => ({ ...old, elat: next }))
  const review = due(db, now)
  const records = Object.values(db.words)
  const mastered = records.filter(learned).length
  const total = Object.values(db.scores).reduce(
    ([a, b], [x, y]) => [a + x, b + y],
    [0, 0],
  )
  const available = Math.min(6, Math.max(0, now - (db.start ?? now)))
  const current = days.findIndex(
    (_, i) => i <= available && pageCards(i).some((w) => !db.words[w.english]),
  )
  const focus = current < 0 ? available : current
  const existing = new Set(
    lists.flatMap((l) => l.words.map((w) => normal(w.english))),
  )
  let streak = 0
  for (let d = db.days[now] ? now : now - 1; db.days[d]; d--) streak++
  const session = db.session
  const activeId = session?.queue[0]
  const home = () => go('home')
  const back = () =>
    view === 'home' ? exit() : view === 'card' ? go('day') : home()
  useEffect(() => {
    backRef.current = back
    return () => {
      backRef.current = null
    }
  })
  useEffect(() => {
    const timer = setInterval(() => tick(dateKey()), 30000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, id, activeId, session?.answer])
  function start(mode) {
    if (
      session &&
      !confirm('Yarım kalan tur değişsin mi? Kaydedilen sonuçların korunur.')
    )
      return
    const ids = review.map((w) => w.id)
    const queue = [
      ...new Set([
        ...ids,
        ...(index === -1 ? [] : pageCards(index).map((w) => w.id)),
      ]),
    ]
    if (!queue.length) return home()
    save({
      ...db,
      start: db.start ?? now,
      session: {
        mode,
        queue,
        length: queue.length,
        reviews: ids.length,
        seed: Math.floor(Math.random() * 900),
        hits: 0,
      },
    })
    go('quiz')
  }
  function record(answer) {
    const result = mark(db, activeId, session.mode, answer.ok, 2, now)
    save({ ...result, session: { ...session, answer } })
  }
  function next(rating) {
    const { queue, mode, answer, hits, length, reviews, seed } = session
    const name = cards[queue[0]].english
    const previous = db.words[name]
    const updated =
      rating >= 2
        ? { ...previous, rating }
        : {
            ...previous,
            rating,
            next: previous.last + 1,
            successDays: [],
            kinds: [],
          }
    const score = hits + Number(answer.ok)
    save({
      ...db,
      words: { ...db.words, [name]: updated },
      session:
        queue.length === 1
          ? null
          : {
              mode,
              queue: queue.slice(1),
              length,
              reviews,
              seed: seed + 7,
              hits: score,
            },
    })
    if (queue.length === 1) {
      msg(score + ' / ' + length + ' doğru · Tur tamamlandı')
      home()
    }
  }
  const w = cards[id]
  return (
    <main className="app-shell elat">
      <header>
        <button onClick={back}>‹ {view === 'home' ? 'Kartlar' : 'Geri'}</button>
        <strong>
          ELAT <em>100/100</em>
        </strong>
        <button onClick={() => (view === 'stats' ? home() : go('stats'))}>
          Özet
        </button>
      </header>
      {view === 'home' && (
        <>
          <section className="elHero">
            <small>1. ETAP · 7 GÜN</small>
            <h1>Bugünün kelimeleri</h1>
            <p>
              {db.days[now]?.length || 0} / 10 farklı kelime · {streak} günlük
              seri
            </p>
            <progress
              value={Math.min(10, db.days[now]?.length || 0)}
              max="10"
            />
            {message && <h3>{message}</h3>}
            {session && (
              <button className="prime" onClick={() => go('quiz')}>
                Tura dön · {session.queue.length} soru kaldı →
              </button>
            )}
            {review.length > 0 && (
              <button
                className="prime"
                onClick={() => {
                  select(-1)
                  go('day')
                }}
              >
                Önce tekrar · {review.length} kelime →
              </button>
            )}
            <button
              className={review.length || session ? '' : 'prime'}
              onClick={() => {
                select(focus)
                go('day')
              }}
            >
              {focus + 1}. gün · {days[focus]} →
            </button>
          </section>
          <h2>7 günlük plan</h2>
          <p>
            Her gün yeni bir test paketi açılır. Kartlara istediğin zaman
            bakabilirsin.
          </p>
          {days.map((d, i) => (
            <button
              className="elRow"
              key={d}
              onClick={() => {
                select(i)
                go('day')
              }}
            >
              <b>0{i + 1}</b>
              {d}
              <span>
                {i > available
                  ? 'Ön izle'
                  : pageCards(i).filter((c) => db.words[c.english]).length +
                    '/10'}{' '}
                ›
              </span>
            </button>
          ))}
          <p>
            70 kelime · {cards.filter((c) => existing.has(c.english)).length}{' '}
            tanesi listelerinde de var. ELAT ilerlemen ayrı tutulur.
          </p>
        </>
      )}
      {view === 'day' && (
        <>
          <small>{index < 0 ? 'TEKRAR' : index + 1 + '. GÜN'}</small>
          <h1>{days[index] || 'Bugünün tekrarları'}</h1>
          {index <= available ? (
            <>
              <p>
                {review.length
                  ? 'Önce ' + review.length + ' tekrar sorusu. '
                  : ''}
                Bir çalışma şekli seç.
              </p>
              <div className="elGrid">
                {modes.map((m, i) =>
                  i === 6 && !canSpeak() ? null : (
                    <button key={m} onClick={() => start(i)}>
                      {m}
                    </button>
                  ),
                )}
              </div>
            </>
          ) : (
            <p>
              Bu test planın {index + 1}. gününde açılacak. Şimdilik kartları
              inceleyebilirsin.
            </p>
          )}
          <h2>Kartları incele</h2>
          {(index < 0 ? review : pageCards(index)).map((c) => (
            <button
              className="elRow"
              key={c.id}
              onClick={() => {
                open(c.id)
                go('card')
              }}
            >
              {c.english}
              <span>
                {learned(db.words[c.english]) ? 'Öğrenildi' : c.type} ›
              </span>
            </button>
          ))}
        </>
      )}
      {view === 'card' && (
        <>
          <Detail w={w} />
          <button
            className="prime"
            onClick={() => {
              const cardSet = index < 0 ? review : pageCards(index)
              const following = cardSet[cardSet.indexOf(w) + 1]
              if (following) open(following.id)
              else go('day')
            }}
          >
            Devam →
          </button>
        </>
      )}
      {view === 'quiz' && session && (
        <Quiz key={session.seed} s={session} next={next} answer={record} />
      )}
      {view === 'stats' && (
        <>
          <h1>Çalışma özeti</h1>
          <section>
            <h2>{mastered} / 70 öğrenildi</h2>
            <progress value={mastered} max="70" />
            <p>
              Üç farklı gün ve en az iki soru türünde başarılı ol. Yanlış veya
              zorlanma sonrası yeniden pekiştir.
            </p>
            <p>
              {records.filter((r) => r.rating > 0 && !learned(r)).length}{' '}
              öğreniliyor · {records.filter((r) => r.rating === 0).length}{' '}
              bilinmiyor · {70 - records.length} başlanmadı
            </p>
            <p>
              {streak} günlük seri · {review.length} tekrar · {total[1]} cevap
            </p>
          </section>
          <h2>Genel başarı · {rate(total)}</h2>
          {modes.map((m, i) => (
            <p className="elRow" key={m}>
              {m}
              <span>{rate(db.scores[i])}</span>
            </p>
          ))}
          <h2>En çok hata yaptıkların · İlk 20</h2>
          {!records.some((r) => r.wrong) && <p>Henüz yanlış cevap yok.</p>}
          {Object.entries(db.words)
            .filter(([, r]) => r.wrong)
            .sort((a, b) => b[1].wrong - a[1].wrong)
            .slice(0, 20)
            .map(([name, r]) => (
              <p key={name} className="elRow">
                {name}
                <span>{r.wrong} yanlış</span>
              </p>
            ))}
        </>
      )}
    </main>
  )
}

function Detail({ w }) {
  return (
    <section>
      <small>
        {w.type} · yaklaşık {w.level}
      </small>
      <h1>{w.english}</h1>
      <h3>{w.turkish}</h3>
      <p>
        /{w.ipa}/ · {w.pronunciation}
      </p>
      <Listen text={w.english} />
      {w.v2 && <p>{[w.english, w.v2, w.v3].join(' → ')}</p>}
      <h3>Kalıplar</h3>
      {w.patterns.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <h3>Örnekler</h3>
      {w.examples.map(([en, tr]) => (
        <p key={en}>
          <strong>{en}</strong>
          <br />
          {tr}
        </p>
      ))}
      <h3>Bağlantılar</h3>
      <p>{w.related}</p>
      <h3>Dikkat</h3>
      <p>{w.note}</p>
      <details>
        <summary>Kendini dene · {w.gap}</summary>
        <p>
          {w.english} · {w.gapTr}
        </p>
      </details>
    </section>
  )
}
function Quiz({ s, next, answer }) {
  const { mode, seed, answer: a, queue, length, reviews } = s
  const w = cards[queue[0]],
    done = length - queue.length
  const [typed, type] = useState('')
  const choices = options(w, mode, seed)
  const multi = [0, 1, 3].includes(mode)
  const correct = multi
    ? choices.find((c) => c.id === w.id).label
    : mode === 5
      ? w.examples[0][0]
      : w.english
  const prompt = [
    w.english,
    w.turkish,
    w.gap,
    w.turkish,
    w.turkish,
    w.examples[0][1],
    'Duyduğunu yaz',
  ][mode]
  const tokens = correct
    .split(' ')
    .map((t, i) => [t, i])
    .sort((a, b) => Math.sin(seed + a[1] * 197) - Math.sin(seed + b[1] * 197))
  const [used, pick] = useState([])
  function submit(value) {
    if (value.trim()) answer({ value, ok: normal(value) === normal(correct) })
  }
  return (
    <>
      <small>
        {done < reviews ? 'TEKRAR' : modes[mode]} · {done + 1} / {length}
      </small>
      <progress value={done + Number(!!a)} max={length} />
      <section>
        <small>{mode === 3 ? 'BU ANLAMA UYGUN KALIBI SEÇ' : modes[mode]}</small>
        <h2>{prompt}</h2>
        {mode === 6 && <Listen text={w.english} />}
        {!a &&
          (multi ? (
            choices.map((c) => (
              <button
                className="elRow"
                key={c.id}
                onClick={() => submit(c.label)}
              >
                {c.label}
              </button>
            ))
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                submit(typed)
              }}
            >
              {mode === 2 && <p>{w.gapTr}</p>}
              {mode === 5 && (
                <>
                  <p>
                    Örnek cümleyi kur. Kelimelere sırayla dokun veya kendin yaz.
                  </p>
                  {tokens.map(([t, i]) => (
                    <button
                      type="button"
                      key={i}
                      disabled={used.includes(i)}
                      onClick={() => {
                        type((typed + ' ' + t).trim())
                        pick([...used, i])
                      }}
                    >
                      {t}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      type('')
                      pick([])
                    }}
                  >
                    Temizle
                  </button>
                </>
              )}
              <input
                value={typed}
                aria-label="İngilizce cevap"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="İngilizce yaz…"
                onChange={(e) => type(e.target.value)}
              />
              <button className="prime" disabled={!typed.trim()}>
                Kontrol et
              </button>
              <button type="button" onClick={() => submit('Bilmiyorum')}>
                Bilmiyorum
              </button>
            </form>
          ))}
        {a && (
          <>
            <h3 style={{ color: a.ok ? '#7bf0b4' : '#ffaaaa' }}>
              {a.ok ? 'Doğru!' : 'Cevabın: ' + a.value}
            </h3>
            <strong>{correct}</strong>
            <p>
              {w.english} · {w.turkish}
            </p>
            <p>
              {mode === 2
                ? w.gapTr
                : w.examples[0][0] + ' · ' + w.examples[0][1]}
            </p>
            <p>{w.patterns[seed % 3]}</p>
            <p>{w.note}</p>
            {multi && (
              <details>
                <summary>Diğer seçenekler neden değil?</summary>
                {choices
                  .filter((c) => c.id !== w.id)
                  .map((c) => (
                    <p key={c.id}>
                      {c.label} → {mode === 0 ? c.english : c.turkish} ·{' '}
                      {c.note}
                    </p>
                  ))}
              </details>
            )}
          </>
        )}
      </section>
      {a && (
        <>
          <h3>{a.ok ? 'Nasıl geçti?' : 'Yarın tekrar edeceğiz'}</h3>
          <div className="elGrid">
            {(a.ok ? ratings : ratings.slice(0, 1)).map((r, i) => (
              <button key={r} disabled={!a.ok && i > 0} onClick={() => next(i)}>
                {a.ok ? r : 'Devam →'}
              </button>
            ))}
          </div>
          <details>
            <summary>Kartı incele</summary>
            <Detail w={w} />
          </details>
        </>
      )}
    </>
  )
}
