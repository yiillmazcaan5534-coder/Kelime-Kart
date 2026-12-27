import { useState } from 'react'
import { accepts, clean } from './focus'
import { canSpeak, speakEnglish } from './speech'
import { getWordKey } from './progress'
import './Focus.css'

const modes = {tr:'İngilizce → Türkçe', en:'Türkçe → İngilizce', gap:'Boşluk doldur', build:'Cümle kur'}
function shuffled(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function Focus({list, mode, start, back, progress, record, toggle, favorites}) {
  const [index, choose] = useState(0)
  const [error, setError] = useState(false)
  const word = list.words[index]
  const starred = favorites[getWordKey(list.id,word)]
  const next = progress[getWordKey(list.id, word)]?.nextReviewAt
  return <main className="app-shell focus">
    <header className="topbar"><button className="icon-button" aria-label="Geri" onClick={back}>←</button>{modes[mode] || list.title}</header>
    {mode ? <Test list={list} mode={mode} record={record} back={back}/> : <>
      <div className="choices">{Object.entries(modes).map(([id,label]) => <button key={id} onClick={()=>start(id)}>{label}</button>)}</div>
      <nav>{list.words.map((w,i)=><button key={w.english} aria-pressed={index===i} onClick={()=>{choose(i);setError(false)}}>{w.english}</button>)}</nav>
      <article>
        <div className="tools"><span>{index+1} / 10 · {word.type}</span>
          {canSpeak() && <button onClick={()=>{setError(false);speakEnglish(word.english).catch(()=>setError(true))}}>Dinle ♫</button>}
          <button aria-label="Zor kelime" aria-pressed={!!starred} onClick={()=>toggle(word)}>{starred?'★':'☆'}</button>
        </div>
        {error && <p role="alert">İngilizce ses açılamadı. Cihazın ses ayarlarını kontrol et.</p>}
        <h1>{word.english}</h1><p>UK /{word.ipa}/ · Yaklaşık {word.pronunciation}</p>
        <strong>{word.turkish}</strong>
        {word.v2 && <><h3>V1 · V2 · V3</h3>{word.english} → {word.v2} → {word.v3}</>}
        <h3>Örnekler</h3>{word.examples.map(([en,tr])=><p key={en}><b>{en}</b><br/>{tr}</p>)}
        <h3>Kalıplar</h3>{word.patterns.map(([en,tr])=><div key={en}><b>{en}</b> · {tr}</div>)}
        <p>{word.related}</p><aside>{word.note}</aside>
        <h3>Kendini dene</h3>{word.gap}<details key={index}><summary>Cevabı göster</summary>{word.english}</details>
      </article>
      <p>{next ? 'Sonraki tekrar · '+new Date(next).toLocaleDateString('tr-TR') : 'İlk test cevabınla tekrar planı başlar.'}</p>
      <button className="study-button" onClick={()=>start('flashcards')}>Flashcards →</button>
    </>}
  </main>
}

function Test({list, mode, record, back}) {
  const [round] = useState(()=>shuffled(list.words))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const word = round[index]
  if (!word) return <article><h1>{score} / {round.length}</h1><p>Tur tamamlandı.</p><button onClick={back}>Kartlara dön</button></article>
  return <Question key={index} word={word} mode={mode} number={index+1} submit={ok=>{
    record(word,ok?'known':'again')
    if(ok) setScore(s=>s+1)
  }} next={()=>setIndex(index+1)}/>
}

function Question({word, mode, number, submit, next}) {
  const [example] = useState(()=>word.examples[Math.floor(Math.random()*2)])
  const [tokens] = useState(()=>{
    const parts = example[0].split(' ')
    const mixed = shuffled(parts)
    return mixed.join(' ') === example[0] ? parts.reverse() : mixed
  })
  const [order,setOrder] = useState([])
  const [text,setText] = useState('')
  const [result,setResult] = useState(null)
  const building = mode==='build'
  const prompt = {tr:word.english,en:word.turkish,gap:word.gap,build:example[1]}[mode]
  const answer = building ? order.map(i=>tokens[i]).join(' ') : text
  const expected = building ? example[0] : mode==='tr' ? word.turkish : word.english
  function check(event) {
    event.preventDefault()
    if(result!==null || !answer.trim()) return
    const ok = building ? clean(answer)===clean(expected) : accepts(word,mode,answer)
    setResult(ok)
    submit(ok)
  }
  return <article><small>SORU {number} / 10</small><h2>{prompt}</h2>
    {result===null ? <form onSubmit={check}>
      {building ? <>
        <p>Sözcükleri sırayla seç. Geri almak için seçtiğin sözcüğe dokun.</p>
        <div className="line">{order.map(i=><button type="button" key={i} onClick={()=>setOrder(order.filter(k=>k!==i))}>{tokens[i]}</button>)}</div>
        {tokens.map((token,i)=><button type="button" key={i} disabled={order.includes(i)} onClick={()=>setOrder([...order,i])}>{token}</button>)}
      </> : <input autoFocus autoComplete="off" spellCheck={false} autoCapitalize="none" placeholder={mode==='tr'?'Bir Türkçe anlam yaz':'İngilizce yaz'} value={text} onChange={e=>setText(e.target.value)}/>}
      <button className="check" disabled={!answer.trim() || (building && order.length!==tokens.length)}>Kontrol et</button>
    </form> : <div role="status"><p>{result?'✓ Doğru!':'Cevabın · '+answer}</p><strong>{mode==='gap'?word.gap.replace('____',expected):expected}</strong>
      <button className="check" onClick={next}>{number===10?'Sonucu gör':'Sıradaki →'}</button></div>}
  </article>
}
