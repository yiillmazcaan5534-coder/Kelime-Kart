const traps = [
  [
    'Birden fazla özne',
    'Son kelime I olsa da özne grubunun tamamı we (biz) demektir. İki kişiyi and ile bağladığın için are seç.',
    'I am tired.|Ben yorgunum.',
    'My brother and I are tired.|Erkek kardeşim ve ben yorgunuz.',
    'My brother and I = We|Erkek kardeşim ve ben = Biz',
  ],
  [
    'One of + çoğul isim',
    'Of sonrasındaki çoğul isim grubu tanımlar. Fiili belirleyen, o gruptan kaç kişiyi seçtiğindir. One tek kişi, two iki kişidir.',
    'One of my friends is a doctor.|Arkadaşlarımdan biri doktor.',
    'Two of my friends are doctors.|Arkadaşlarımdan ikisi doktor.',
  ],
  [
    'Sıfattan önce be',
    'Very sadece honest sıfatını güçlendirir. Türkçede ‘dürüst’ yüklem olabilir. İngilizcede burada özneyi sıfata is bağlar.',
    '!My friend very honest.|Eksik fiil',
    'My friend is very honest.|Arkadaşım çok dürüst.',
  ],
  [
    'Meslek ve sayı',
    'İki kişiden bahsederken meslek de çoğul olur. Tekil mesleğe a veya an ekle.',
    '!My sister and I are doctor.|İki kişi için tekil meslek',
    'My sister and I are doctors.|Kız kardeşim ve ben doktoruz.',
    'My sister is a doctor.|Kız kardeşim doktor.',
  ],
  [
    'Olumsuz soru',
    'Why neden demektir. Not anlamı tersine çevirir. Aren’t = are not, isn’t = is not. Son örnekte one tekildir.',
    'Why are you tired?|Neden yorgunsun?',
    "Why aren't you tired?|Neden yorgun değilsin?",
    "Why isn't one of your brothers at school?|Erkek kardeşlerinden biri neden okulda değil?",
  ],
  [
    'İyelik',
    'My ve our bir ismin önüne gelir. Mine ismin yerini alır, sonrasında car tekrar edilmez.',
    'My friends|Arkadaşlarım',
    'Our friends|Arkadaşlarımız',
    'My car|Benim arabam',
    'Mine|Benimki',
  ],
  [
    'İkinci fiilin biçimi',
    "İlk fiil ikinci fiilin biçimini belirler. V1 yalın fiil demek. Give up ve don't mind sonrasında eyleme -ing ekle.",
    'Decide to + V1 · I decide to stay.|Kalmaya karar veririm.',
    'Want to + V1 · I want to stay.|Kalmak istiyorum.',
    'Give up + V-ing · I give up trying.|Denemekten vazgeçerim.',
    "Don't mind + V-ing · I don't mind waiting.|Beklemek benim için sorun değil.",
  ],
  [
    'Kalıplar',
    'Alırken kaynak from, verirken veya açıklarken hedef to ile gösterilir. Try on ayrılır, it ve them araya girer.',
    'Borrow something from someone|Birinden bir şeyi ödünç almak',
    'Lend something to someone|Birine bir şeyi ödünç vermek',
    'Explain something to someone|Bir şeyi birine açıklamak',
    'Try it on|Onu dene',
    'Try them on|Onları dene',
  ],
]
export function Traps() {
  return (
    <section>
      <h2>Sınav Tuzakları</h2>
      {traps.map(([name, why, ...rows], i) => (
        <details key={name}>
          <summary>
            {i + 1} · {name}
          </summary>
          <p>{why}</p>
          {rows.map((row) => {
            const [en, tr] = row.split('|')
            return (
              <p key={en}>
                <b className={en.startsWith('!') ? 'bad' : 'ok'}>
                  {en.replace('!', '✕ ')}
                </b>
                <br />
                {tr}
              </p>
            )
          })}
        </details>
      ))}
    </section>
  )
}
