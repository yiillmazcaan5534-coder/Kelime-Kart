import { useState } from 'react'
import { Capacitor, registerPlugin } from '@capacitor/core'
const backupPlugin = registerPlugin('ElatBackup')
import { lex, phrases } from './lexicon'
import { topics, norm } from './grammar'
import { speakEnglish, canSpeak } from './speech'
export function Words({ text, lookup }) {
  return text.split(/([A-Za-z]+(?:'[A-Za-z]+)?)/).map((w, i) =>
    lex[w.toLowerCase()] ? (
      <button key={i} className="term" onClick={() => lookup(w)}>
        {w}
      </button>
    ) : (
      w
    ),
  )
}
export function Gloss({ word, q, addWord, close }) {
  const [msg, show] = useState('')
  const info = lex[word.toLowerCase()]
  const parts = q.en.split(' '),
    i = parts.findIndex((x) => norm(x) === norm(word))
  return (
    <div className="veil" onClick={close}>
      <section onClick={(e) => e.stopPropagation()}>
        <button onClick={close}>Kapat</button>
        <h2>{word}</h2>
        <p>
          {info?.type} · {info?.turkish}
        </p>
        {canSpeak() && (
          <button
            onClick={() =>
              speakEnglish(word).catch(() => show('Ses açılamadı'))
            }
          >
            Telaffuzu dinle
          </button>
        )}
        {q.reveal ? (
          <>
            <p>
              {q.en}
              <br />
              {q.tr}
            </p>
            <p>
              Kullanım ·{' '}
              {phrases[word.toLowerCase()] ||
                parts.slice(Math.max(0, i - 1), i + 2).join(' ')}
            </p>
          </>
        ) : (
          <p>Örnek ve kullanım cevaptan sonra açılır.</p>
        )}
        <button
          className="hero"
          onClick={() =>
            show(
              addWord({
                english: word,
                turkish: info.turkish,
                pronunciation: '',
              }),
            )
          }
        >
          Kelime listeme ekle
        </button>
        {msg}
      </section>
    </div>
  )
}
const template = {
  title: 'Amaç bildirme',
  rule: 'Bir işi neden yaptığını anlatır.',
  formula: 'to + V1',
  tip: 'To ardından fiili yalın tut.',
  examples: [
    'I run [to] stay fit.=Formda kalmak için koşarım.',
    'I read [to] learn.=Öğrenmek için okurum.',
  ],
}
const fields = Object.keys(template)
const clean = (t) => {
  if (
    !t ||
    fields.slice(0, 4).some((f) => typeof t[f] !== 'string' || !t[f].trim()) ||
    !Array.isArray(t.examples) ||
    !t.examples.length ||
    t.examples.some(
      (x) =>
        typeof x !== 'string' ||
        !/^([^@=[\]]*)\[[^@=[\]]+\][^@=[\]]*=[^@=[\]]+$/.test(x),
    )
  )
    throw Error(
      'Şablonu kontrol et. Her örnek bir [cevap] ve =çeviri içermeli.',
    )
  return {
    ...Object.fromEntries(fields.map((f) => [f, t[f]])),
    custom: true,
    unit: 17,
  }
}
const keys = [
  'kelimekart-lists',
  'kelimekart-progress-v1',
  'kelimekart-favorites-v1',
  'elat-grammar-v1',
]
export function Tools({ db, change, reset }) {
  const [text, write] = useState(''),
    [preview, view] = useState(null),
    [editing, edit] = useState(''),
    [msg, show] = useState('')
  function update(s, id = '') {
    write(s)
    edit(id)
    view(null)
    show('')
  }
  function parse() {
    try {
      const data = /^\s*[[{]/.test(text)
        ? JSON.parse(text)
        : text
            .trim()
            .split(/\n\s*\n/)
            .map((line) => {
              const [title, rule, formula, tip, ...examples] = line
                .split('|')
                .map((x) => x.trim())
              return { title, rule, formula, tip, examples }
            })
      if (data.version === 1 && data.data) {
        const [lists, progress, stars, g] = keys.map((k) => data.data[k])
        if (
          !Array.isArray(lists) ||
          !lists.every(
            (l) =>
              typeof l.id === 'string' &&
              typeof l.title === 'string' &&
              Array.isArray(l.words) &&
              l.words.every(
                (w) =>
                  typeof w.english === 'string' &&
                  typeof w.turkish === 'string',
              ),
          ) ||
          ![progress, stars, g, g.errors, g.time].every(
            (o) => o && typeof o === 'object' && !Array.isArray(o),
          ) ||
          !Array.isArray(g.attempts) ||
          !Array.isArray(g.custom)
        )
          throw Error('Eksik yedek')
        g.custom.forEach(clean)
        const ids = new Set([...topics, ...g.custom].map((t) => t.id))
        const validQ = (q) =>
          q &&
          ids.has(q.topic) &&
          ['prompt', 'key', 'tr', 'en'].every(
            (k) => typeof q[k] === 'string',
          ) &&
          Array.isArray(q.options) &&
          q.options.every((o) => typeof o === 'string') &&
          Number.isInteger(q.i)
        if (
          g.custom.some(
            (t) => !t.custom || t.unit !== 17 || typeof t.id !== 'string',
          ) ||
          ids.size !== topics.length + g.custom.length ||
          g.attempts.some(
            (a) => !a || !Number.isFinite(a.at) || typeof a.ok !== 'boolean',
          ) ||
          Object.values(g.errors).some(
            (e) => !e || !validQ(e.q) || typeof e.value !== 'string',
          ) ||
          (g.session &&
            (!Array.isArray(g.session.queue) ||
              !g.session.queue.every(validQ))) ||
          Object.values(progress).some((p) => !p || typeof p !== 'object')
        )
          throw Error('Yedekte geçersiz soru veya ilerleme kaydı var.')
        view({ data: data.data })
        show(
          lists.length +
            ' liste · ' +
            g.attempts.length +
            ' cevap. Mevcut kayıtların üzerine yazılacak.',
        )
        return
      }
      const rows = (Array.isArray(data) ? data : [data]).map(clean)
      if (!rows.length || (editing && rows.length !== 1))
        throw Error('Konu sayısını kontrol et.')
      const titles = new Set(
        [...topics, ...db.custom]
          .filter((t) => t.id !== editing)
          .map((t) => norm(t.title)),
      )
      for (const t of rows) {
        if (
          titles.has(norm(t.title)) ||
          new Set(t.examples.map((x) => norm(x.split('=')[0]))).size <
            t.examples.length
        )
          throw Error('Tekrarlanan başlık veya örnek var.')
        titles.add(norm(t.title))
      }
      view({ rows })
      show('')
    } catch (e) {
      view(null)
      show(e.message)
    }
  }
  function apply() {
    if (preview.data) {
      if (
        !confirm(
          'Yedeği geri yükleyip mevcut verilerin üzerine yazmak istiyor musun?',
        )
      )
        return
      const before = keys.map((k) => localStorage.getItem(k))
      try {
        keys.forEach((k) =>
          localStorage.setItem(k, JSON.stringify(preview.data[k])),
        )
        location.reload()
      } catch {
        keys.forEach((k) => localStorage.removeItem(k))
        keys.forEach((k, i) => {
          if (before[i]) localStorage.setItem(k, before[i])
        })
        show('Yeterli alan yok.')
      }
      return
    }
    change({
      custom: [
        ...db.custom.filter((t) => t.id !== editing),
        ...preview.rows.map((t) => ({
          ...t,
          id: editing || crypto.randomUUID(),
        })),
      ],
      session:
        editing && db.session?.queue.some((q) => q.topic === editing)
          ? null
          : db.session,
    })
    update('')
    show('Kendi derslerim bölümüne kaydedildi.')
  }
  async function backup() {
    const json = JSON.stringify({
      version: 1,
      data: Object.fromEntries(
        keys.map((k) => [k, JSON.parse(localStorage.getItem(k))]),
      ),
    })
    if (Capacitor.getPlatform() === 'android') {
      try {
        await backupPlugin.save({ json })
        show('Yedek kaydedildi.')
      } catch {
        show('Yedek kaydedilmedi.')
      }
      return
    }
    const url = URL.createObjectURL(
      new Blob([json], { type: 'application/json' }),
    )
    const a = document.createElement('a')
    a.href = url
    a.download = 'ELAT-' + Date.now() + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
    update(json)
    show('İndirme açılmazsa metnin tamamını kopyalayıp sakla.')
  }
  return (
    <>
      <section>
        <h3>Yeni ders</h3>
        <p>
          Başlık | Kural | Formül | İpucu | İngilizce [cevap] = Türkçe çeviri
        </p>
        <p>Ek örnekleri | ile ayır. Konular arasında boş satır bırak.</p>
        <button
          onClick={() => update(Object.values(template).flat().join(' | '))}
        >
          Metin örneği
        </button>
        <button onClick={() => update(JSON.stringify(template, null, 2))}>
          JSON şablonu
        </button>
        <textarea
          aria-label="İçerik"
          rows="8"
          value={text}
          onChange={(e) => update(e.target.value, editing)}
        />
        <input
          aria-label="Dosyadan aç"
          type="file"
          accept=".json,.txt"
          onChange={async (e) => {
            const f = e.target.files[0]
            if (f) update(await f.text())
          }}
        />
        <button onClick={parse}>Önizle</button>
        <p role="status">{msg}</p>
        {preview?.rows?.map((t) => (
          <section key={t.title}>
            <b>{t.title}</b>
            <p>
              {t.rule} · {t.formula} · {t.tip}
            </p>
            {t.examples.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </section>
        ))}
        {preview && (
          <button className="hero" onClick={apply}>
            {preview.data ? 'Yedeği geri yükle' : 'Kaydet'}
          </button>
        )}
      </section>
      {db.custom.map((t) => (
        <section key={t.id}>
          {t.title}
          <button onClick={() => update(JSON.stringify(t, null, 2), t.id)}>
            Düzenle
          </button>
          <button
            onClick={() => {
              if (confirm('Bu ders ve ona bağlı hata kayıtları silinsin mi?')) {
                change({
                  custom: db.custom.filter((c) => c.id !== t.id),
                  errors: Object.fromEntries(
                    Object.entries(db.errors).filter(
                      ([, e]) => e.topic !== t.id,
                    ),
                  ),
                  lesson: null,
                  unit: 1,
                  session: db.session?.queue.some((q) => q.topic === t.id)
                    ? null
                    : db.session,
                })
                reset()
                update('')
              }
            }}
          >
            Sil
          </button>
        </section>
      ))}
      <section>
        <button onClick={backup}>Tüm verileri JSON olarak indir</button>
        <p>Geri yüklemek için dosyayı yukarıdan seçip önizle.</p>
      </section>
    </>
  )
}
