const forms = [
  [
    [0, 1, 2, 3, 4, 5, 6],
    'am/is/are + isim, sıfat veya yer',
    'be + not',
    'Be + özne …?',
    'Yes, I am. / No, I’m not.',
    'Şimdi veya genel bir durum.',
  ],
  [
    [7, 8, 9, 10, 11, 12, 35, 36, 46, 47, 48],
    'V1 veya V1-s',
    'do/does not + V1',
    'Do/Does + özne + V1?',
    'Yes, she does. / No, she doesn’t.',
    'every day (her gün), usually (genellikle)',
  ],
  [
    [13],
    'have/has got',
    'haven’t/hasn’t got',
    'Have/Has + özne + got …?',
    'Yes, I have. / No, I haven’t.',
    'Şu anki sahiplik.',
  ],
  [
    [19],
    'There is/are',
    'There isn’t/aren’t',
    'Is/Are there …?',
    'Yes, there is. / No, there isn’t.',
    'Bir yerde var olup olmadığını anlatır.',
  ],
  [
    [24],
    'was/were',
    'wasn’t/weren’t',
    'Was/Were + özne …?',
    'Yes, we were. / No, we weren’t.',
    'last year (geçen yıl)',
  ],
  [
    [25, 26, 27, 28, 49, 42, 53],
    'V2',
    'did not + V1',
    'Did + özne + V1?',
    'Yes, he did. / No, he didn’t.',
    'yesterday (dün), last night (dün gece)',
  ],
  [
    [30, 31, 45, 60],
    'can/could/should/will + V1',
    'yardımcı + not + V1',
    'Yardımcı + özne + V1?',
    'Can için Yes, I can. / No, I can’t. Diğerlerinde sorudaki yardımcı fiili kullan.',
    'Kipten sonra ana fiile kişi eki eklenmez.',
  ],
  [
    [32, 33],
    'have/has to + V1',
    'don’t/doesn’t have to + V1',
    'Do/Does + özne + have to + V1?',
    'Yes, I do. / No, I don’t.',
    'Zorunluluk ve gereklilik.',
  ],
  [
    [34, 57, 58],
    'am/is/are + V-ing',
    'am/is/are + not + V-ing',
    'Am/Is/Are + özne + V-ing?',
    'Yes, she is. / No, she isn’t.',
    'now (şimdi), tomorrow (yarın, plan varsa)',
  ],
  [
    [40, 41, 43, 54, 55, 56],
    'have/has + V3',
    'haven’t/hasn’t + V3',
    'Have/Has + özne + V3?',
    'Yes, they have. / No, they haven’t.',
    'so far (şimdiye kadar), yet (henüz)',
  ],
  [
    [44, 59, 61],
    'be going to + V1',
    'be not going to + V1',
    'Be + özne + going to + V1?',
    'Yes, she is. / No, she isn’t.',
    'next week (gelecek hafta), soon (yakında)',
  ],
  [
    [50, 51],
    'was/were + V-ing',
    'wasn’t/weren’t + V-ing',
    'Was/Were + özne + V-ing?',
    'Yes, he was. / No, he wasn’t.',
    'at that moment (o anda)',
  ],
]
export function Forms({ id }) {
  const row = forms.find((r) => r[0].includes(Number(id.slice(1))))
  if (!row) return null
  return (
    <details>
      <summary>Cümle kurma tablosu</summary>
      <p>
        Özne işi yapan veya hakkında konuştuğumuz kişidir. V1 yalın fiil, V2
        geçmiş biçim, V3 üçüncü biçimdir. Be yerine özneye uygun çekimi getir.
      </p>
      {row.slice(1).map((x, i) => (
        <p key={i}>
          <b className="blue">
            {['Olumlu', 'Olumsuz', 'Soru', 'Kısa cevap', 'Ne zaman?'][i]}
          </b>
          <br />
          {i < 2 && id !== 'g19' ? 'Özne + ' : ''}
          {x}
        </p>
      ))}
    </details>
  )
}
