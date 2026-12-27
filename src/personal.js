const rows = `I [am] in class.=Sınıftayım.|is/are|I tek başına am alır.
My neighbour [is] a nurse.=Komşum hemşire.|am/are|My neighbour tek kişidir.
We [are] early.=Erken geldik.|am/is|We birden çok kişiyi kapsar.
The students [are] here.=Öğrenciler burada.|is/am|Students çoğuldur.
[Are] you hungry?=Aç mısın?|Is/Am|You tek kişiye de yönelse are alır.
My dad and I [are] ready.=Babam ve ben hazırız.|am/is|My dad and I yerine we koyabilirsin.
One of the boys [is] ill.=Çocuklardan biri hasta.|are/am|Boys gruptur, seçilen kişi one olduğu için is gerekir.
Two of my cousins [are] teachers.=Kuzenlerimden ikisi öğretmen.|is/am|Two iki kişiyi ifade eder.
My aunt [is] very kind.=Teyzem çok nazik.|are/am|Very kind sıfat grubunu özneye is bağlar.
My sister is [a] pilot.=Kız kardeşim pilot.|an/their|Pilot ünsüz sesle başlayan tekil bir meslektir.
My cousin and I are [nurses].=Kuzenim ve ben hemşireyiz.|nurse/a nurse|İki kişiye aynı mesleği verirken çoğul kullan.
Why [aren't] the boys here?=Çocuklar neden burada değil?|isn't/are|Türkçe cümle olumsuz. Boys çoğul olduğu için aren't seç.
Why [isn't] one of your sisters here?=Kız kardeşlerinden biri neden burada değil?|aren't/is|Olumsuz soru ve tekil one birlikte isn't gerektirir.
My brother and I love [our] school.=Erkek kardeşim ve ben okulumuzu seviyoruz.|ours/us|We grubunun iyelik sıfatı our, zamiri ours olur.
This pen belongs to me. It is [mine].=Bu kalem bana ait. Benimki.|my/me|Sonrasında isim gelmediği için mine seçilir.
We have a free afternoon. We decide [to] walk home. The weather is lovely.=Öğleden sonramız boş. Eve yürümeye karar veriyoruz. Hava güzel.|for/at|Decide to + yalın fiil karar bildirir.
I want [to] visit Rome.=Roma’yı ziyaret etmek istiyorum.|for/at|Want to + yalın fiil istek bildirir.
Please don't give up [trying].=Lütfen denemekten vazgeçme.|try/to try|Give up sonrasında eylem -ing alır.
I don't mind [waiting] for you.=Seni beklemek benim için sorun değil.|wait/to wait|Mind ardından eylemi -ing ile kullan.
I need a dictionary. Can I borrow one [from] you? I will return it tonight.=Sözlüğe ihtiyacım var. Senden bir tane ödünç alabilir miyim? Bu akşam geri vereceğim.|to/at|Borrow ile kaynak from kullanılır.
Can you lend your notes [to] me?=Notlarını bana ödünç verebilir misin?|from/at|Lend + eşya + to + kişi.
Please explain the answer [to] us.=Lütfen cevabı bize açıkla.|from/at|Explain ardından alıcıyı to ile belirt.
This coat looks nice. May I [try it on]?=Bu palto hoş görünüyor. Deneyebilir miyim?|try on it/try them on|Tekil coat yerine it gelir. Zamir try ve on arasındadır.
I like these boots. Can I [try them on]?=Bu botları beğendim. Deneyebilir miyim?|try on them/try it on|Çoğul boots için them kullan ve zamiri ortaya koy.`
export const personal = rows.split('\n').map((row) => {
  const [example, opts, note] = row.split('|')
  return { example, wrong: opts.split('/'), note }
})
