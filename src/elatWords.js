import { focusList } from './focus.js'

export const days = [
  'Kişisel eksikler',
  'Sınav ve okuma',
  'Temel fiiller',
  'Kişilik',
  'İş ve eğitim',
  'Günlük yaşam',
  'Yemek ve mutfak',
]
const extra = {
  borrow: 'borrow a book',
  lend: 'lend a friend a book',
  explain: 'explain why',
  although: 'although it was late',
}
const translations = [
  'Bu daireyi kiralamaya gücün yeter mi?',
  'Kütüphaneden bir kitap ödünç alabilir miyim?',
  'Şemsiyeni bana ödünç verebilir misin?',
  'Bu kelimeyi bize açıklayabilir misin?',
  'İstasyon insanlarla doluydu.',
  'Lütfen bana karşı dürüst ol.',
  'Çay ve kahve arasında karar veremiyorum.',
  'Yağmur yağmasına rağmen dışarı çıktık.',
  'Benden vazgeçme. Bunu yapabilirim!',
  'Bu ayakkabıları nerede deneyebilirim?',
]
const b1 =
  'afford crowded honest although give-up instead-of however encourage refuse suggest confident generous apply-for earn salary experience rarely hardly-ever ingredient recipe'.split(
    ' ',
  )
const rows = `instead of|yerine|Edat|ɪnˈsted əv|in-sted ıv|instead of me;instead of driving;instead of coffee|I walked @ driving.=Araba sürmek yerine yürüdüm.|Try tea instead of coffee.=Kahve yerine çay dene.|rather than • instead tek başına|Of sonrası isim veya -ing gelir; instead of drive olmaz.
however|ancak, bununla birlikte|Zarf|haʊˈevə|hau-evı|however, I disagree;however, we continued;however, it was costly|It was late. @, we stayed.=Geç olmuştu. Ancak kaldık.|However hard I try, I lose.=Ne kadar uğraşsam da kaybediyorum.|nevertheless • but|But gibi iki cümleyi yalnız virgülle bağlama. However + sıfat ise “ne kadar … olursa olsun”.
because of|nedeniyle, yüzünden|Edat|bɪˈkɒz əv|bi-koz ıv|because of rain;because of you;because of traffic|We were late @ traffic.=Trafik yüzünden geciktik.|I stayed home because of the storm.=Fırtına nedeniyle evde kaldım.|due to • because|Because of + isim; because of it rained değil, because it rained.
during|sırasında, boyunca|Edat|ˈdjʊərɪŋ|dyur-ing|during class;during the night;during lunch|Please stay quiet @ class.=Ders sırasında lütfen sessiz kal.|It snowed during the night.=Gece kar yağdı.|in • while|During + isim; during I slept değil, while I slept.
while|iken, esnasında|Bağlaç|waɪl|vayl|while studying;while waiting;while travelling|Call me @ you wait.=Beklerken beni ara.|I listen to music while running.=Koşarken müzik dinlerim.|as • during|While + özne + fiil veya aynı özneyle -ing. While the lesson yerine during the lesson.
before|önce|Edat / bağlaç|bɪˈfɔː|bi-fo|before school;before bed;before leaving|Wash your hands @ dinner.=Yemekten önce ellerini yıka.|Call before you leave.=Çıkmadan önce ara.|earlier ↔ after|Gelecekten söz ederken before you will leave değil, before you leave.
after|sonra|Edat / bağlaç|ˈɑːftə|af-tı|after work;after lunch;after training|We met @ work.=İşten sonra buluştuk.|Rest after you finish.=Bitirdikten sonra dinlen.|following ↔ before|After + isim veya -ing: after eat değil, after eating.
until|…e kadar|Edat / bağlaç|ənˈtɪl|ın-til|until Friday;until noon;not until|The library stays open @ midnight.=Kütüphane gece yarısına kadar açık kalır.|Wait until I arrive.=Ben gelene kadar bekle.|till • by|Until süreklilik, by son tarih bildirir. Until I will arrive deme.
already|çoktan, zaten|Zarf|ɔːlˈredi|ol-redi|already done;already know;already booked|I have @ paid.=Çoktan ödedim.|We already know the answer.=Cevabı zaten biliyoruz.|by now • yet|Have ile V3 arasına koy. All ready ise herkes hazır demek.
yet|henüz, daha|Zarf|jet|yet|not yet;not ready yet;finished yet|I haven't eaten @.=Henüz yemek yemedim.|Have you booked yet?=Rezervasyon yaptın mı? |so far • already|Henüz anlamında soru ve olumsuz cümlenin sonunda kullan; olumlu cümlede genellikle already.
improve|geliştirmek, iyileşmek|Fiil|ɪmˈpruːv|im-pruv|improve skills;improve your English;improve performance|I want to @ my English.=İngilizcemi geliştirmek istiyorum.|My grades improved last term.=Notlarım geçen dönem yükseldi.|get better ↔ get worse|Improve my English de; improve to my English değil.|improved
encourage|cesaretlendirmek, teşvik etmek|Fiil|ɪnˈkʌrɪdʒ|in-karıc|encourage students;encourage teamwork;encourage someone to try|Coaches @ us to practise.=Antrenörler bizi pratik yapmaya teşvik eder.|My friends encouraged me to apply.=Arkadaşlarım başvurmam için beni cesaretlendirdi.|motivate ↔ discourage|Encourage someone to do; encourage me do deme.|encouraged
refuse|reddetmek|Fiil|rɪˈfjuːz|ri-fyuz|refuse help;refuse an offer;refuse to pay|I @ to pay twice.=İki kere ödemeyi reddediyorum.|She refused the offer.=Teklifi reddetti.|decline ↔ accept|Refuse to do; refuse doing değil.|refused
accept|kabul etmek|Fiil|əkˈsept|ık-sept|accept an invitation;accept an offer;accept responsibility|Do you @ credit cards?=Kredi kartı kabul ediyor musunuz?|He accepted the job.=İşi kabul etti.|take ↔ refuse • except: hariç|Accept + isim kullan. Accept to go yerine agree to go.|accepted
offer|teklif etmek, sunmak|Fiil|ˈɒfə|o-fı|offer help;offer a discount;offer to help|We @ free delivery.=Ücretsiz teslimat sunuyoruz.|He offered to drive.=Arabayı sürmeyi teklif etti.|provide • suggest|Offer to do; offer doing değil.|offered
suggest|önermek|Fiil|səˈdʒest|sı-cest|suggest a solution;suggest meeting;suggest a change|I @ taking the train.=Trene binmeyi öneriyorum.|She suggested a new app.=Yeni bir uygulama önerdi.|recommend • offer|Suggest doing veya suggest that…; suggest to go değil.|suggested
prefer|tercih etmek|Fiil|prɪˈfɜː|pri-fö|prefer tea to coffee;prefer to walk;prefer swimming|I @ tea to coffee.=Çayı kahveye tercih ederim.|We prefer to walk.=Yürümeyi tercih ederiz.|like better • would rather|Prefer A to B; prefer A than B değil.|preferred
choose|seçmek|Fiil|tʃuːz|çuz|choose a course;choose between;choose to stay|You can @ two courses.=İki ders seçebilirsin.|I chose to stay.=Kalmayı seçtim.|pick • choice: seçim|Choose fiil, choice isim. Geçmişte choosed değil chose.|chose/chosen
continue|devam etmek|Fiil|kənˈtɪnjuː|kın-tin-yu|continue studying;continue to work;continue a journey|Can we @ tomorrow?=Yarın devam edebilir miyiz?|She continued reading.=Okumaya devam etti.|carry on ↔ stop|Continue doing veya to do; continue read değil.|continued
agree|aynı fikirde olmak, kabul etmek|Fiil|əˈɡriː|ı-gri|agree with me;agree on a date;agree to help|I @ with you.=Seninle aynı fikirdeyim.|We agreed on a price.=Bir fiyat üzerinde anlaştık.|be of the same opinion ↔ disagree|I am agree değil, I agree. Kişiden önce with kullan.|agreed
lazy|tembel|Sıfat|ˈleɪzi|ley-zi|feel lazy;lazy student;lazy afternoon|I feel @ today.=Bugün kendimi tembel hissediyorum.|We had a lazy Sunday.=Pazarı tembellik ederek geçirdik.|idle ↔ hardworking|Be lazy de; he lazy değil.
hardworking|çalışkan|Sıfat|ˌhɑːdˈwɜːkɪŋ|had-vö-king|hardworking student;hardworking team;hardworking employee|Our team is @.=Takımımız çalışkan.|She is a hardworking student.=O çalışkan bir öğrenci.|diligent ↔ lazy|Work hard çok çalışmak, hardly work neredeyse hiç çalışmamak.
friendly|arkadaş canlısı|Sıfat|ˈfrendli|frend-li|friendly face;friendly staff;friendly to visitors|The staff are @.=Personel arkadaş canlısı.|She gave me a friendly smile.=Bana dostça gülümsedi.|welcoming ↔ unfriendly|Sonu -ly olsa da sıfattır. Speak friendly yerine speak in a friendly way.
polite|kibar, nazik|Sıfat|pəˈlaɪt|pı-layt|be polite;polite request;polite to guests|Please be @ to guests.=Lütfen misafirlere nazik davran.|He made a polite request.=Kibarca bir ricada bulundu.|courteous ↔ rude|Be polite ama speak politely; speak polite değil.
rude|kaba|Sıfat|ruːd|rud|rude comment;rude behaviour;rude to someone|Don't be @ to her.=Ona kaba davranma.|It was rude to interrupt.=Söz kesmek kabalıktı.|impolite ↔ polite|Birine karşı kaba olmak için rude to kullan, rude at değil.
shy|utangaç, çekingen|Sıfat|ʃaɪ|şay|feel shy;shy child;shy about speaking|I feel @ in class.=Derste çekingen hissediyorum.|He is shy about singing.=Şarkı söylemekten çekiniyor.|timid ↔ outgoing|Shy about + -ing kullan; about speak olmaz.
confident|kendine güvenen, emin|Sıfat|ˈkɒnfɪdənt|kon-fi-dınt|feel confident;confident about winning;confident speaker|I feel @ about the exam.=Sınav konusunda kendime güveniyorum.|She is confident that we can win.=Kazanabileceğimizden emin.|self-assured ↔ insecure|I am confident de; confidence isimdir, I am confidence değil.
helpful|yardımsever, faydalı|Sıfat|ˈhelpfəl|help-fıl|helpful advice;helpful neighbour;helpful tips|These tips are @.=Bu ipuçları faydalı.|Our guide was very helpful.=Rehberimiz çok yardımseverdi.|useful ↔ unhelpful|Helpful sıfat, help fiil. He helpful me değil, he helps me.
patient|sabırlı; hasta (isim)|Sıfat / isim|ˈpeɪʃənt|pey-şınt|be patient;patient with children;stay patient|Be @ with beginners.=Yeni başlayanlara karşı sabırlı ol.|The patient is asleep.=Hasta uyuyor.|tolerant ↔ impatient • patience: sabır|Be patient with someone de. Have patience doğru, have patient değil.
generous|cömert|Sıfat|ˈdʒenərəs|ce-nı-rıs|generous gift;generous donation;generous with time|She is @ with her time.=Zamanını başkalarına cömertçe ayırır.|That was generous of you.=Bu senin için çok cömertçe bir davranıştı.|giving ↔ mean|It is generous of you kalıbında of kullan, from değil.
apply for|başvurmak|Fiil|əˈplaɪ fə|ı-play fı|apply for a job;apply for a visa;apply for a grant|I will @ a grant.=Bir bursa başvuracağım.|She applied for a visa.=Vizeye başvurdu.|seek • apply to: kuruma başvurmak|İş için for, kurum için to kullan. Apply a job deme.|applied for
earn|para kazanmak, hak etmek|Fiil|ɜːn|ön|earn money;earn a living;earn respect|I @ money online.=İnternetten para kazanıyorum.|She earned our respect.=Saygımızı kazandı.|make money • win|Çalışarak earn money, yarışmada win a prize; earn a race değil.|earned
salary|maaş|İsim|ˈsæləri|se-lı-ri|annual salary;high salary;starting salary|The job offers a high @.=İş yüksek maaş sunuyor.|My salary is paid monthly.=Maaşım aylık ödenir.|pay • wages: genellikle saatlik ücret|High salary de, tall salary değil. Tekil sayılabilir.
experience|deneyim, yaşantı|İsim|ɪkˈspɪəriəns|ik-spi-ri-yıns|work experience;gain experience;valuable experience|I need work @.=İş deneyimine ihtiyacım var.|The trip was an amazing experience.=Gezi harika bir deneyimdi.|practice • experiment: deney|Tecrübe sayılamaz: much experience; ayrı olaylar experiences olabilir.
subject|ders, konu|İsim|ˈsʌbdʒekt|sab-cekt|favourite subject;school subject;change the subject|Maths is my favourite @.=Matematik en sevdiğim ders.|Let's change the subject.=Konuyu değiştirelim.|topic • object: nesne|Tekil isimde belirleyici gerekir: English is a subject, is subject değil.
attend|katılmak, devam etmek|Fiil|əˈtend|ı-tend|attend class;attend a meeting;attend university|Can you @ the meeting?=Toplantıya katılabilir misin?|I attended every lecture.=Her derse katıldım.|go to ↔ miss|Attend a meeting doğrudan nesne alır; attend to ilgilenmek demektir.|attended
prepare for|hazırlanmak|Fiil|prɪˈpeə fə|pri-peı fı|prepare for an exam;prepare for a trip;prepare for winter|We must @ the final.=Finale hazırlanmalıyız.|They prepared for the match.=Maça hazırlandılar.|get ready for • prepare a meal|Prepare an exam sınav hazırlamak; prepare for an exam sınava hazırlanmak.|prepared for
pass an exam|sınavı geçmek|Fiil|pɑːs ən ɪɡˈzæm|pas ın ig-zem|pass an exam easily;pass an exam at school;pass an exam with ease|You need 60 points to @.=Bir sınavı geçmek için 60 puana ihtiyacın var.|I passed my driving test.=Ehliyet sınavımı geçtim.|succeed ↔ fail an exam|Take sınava girmek, pass geçmek. Pass from an exam deme.|passed an exam
fail an exam|sınavda başarısız olmak|Fiil|feɪl ən ɪɡˈzæm|feyl ın ig-zem|fail an exam twice;fail an exam by one mark;fail an exam at school|What if I @?=Ya bir sınavdan kalırsam?|He failed his maths exam.=Matematik sınavından kaldı.|not pass ↔ pass an exam|Fail an exam de, fail from an exam değil. Fail to do bir şeyi başaramamaktır.|failed an exam
take notes|not almak|Fiil|teɪk nəʊts|teyk nouts|take notes in class;take notes by hand;take notes on a laptop|I @ during lectures.=Derslerde not alırım.|We took notes by hand.=Elle not aldık.|make notes • take notice: dikkat etmek|Take notes çoğuldur. Take a note tek bir not olabilir; take a notes olmaz.|took notes/taken notes
usually|genellikle|Zarf|ˈjuːʒuəli|yu-ju-ı-li|usually go;usually have;usually busy|I @ walk to school.=Okula genellikle yürüyerek giderim.|She is usually early.=Genellikle erken gelir.|normally ↔ unusually|Ana fiilden önce, be fiilinden sonra: I am usually, I usually am ifadesi ise vurguludur.
often|sık sık|Zarf|ˈɒfən|o-fın|quite often;very often;how often|We @ play tennis.=Sık sık tenis oynarız.|How often do you train?=Ne sıklıkla antrenman yaparsın?|frequently ↔ rarely|Sıklık için how often kullan; how many often değil.
sometimes|bazen|Zarf|ˈsʌmtaɪmz|sam-taymz|sometimes feel;sometimes go;sometimes forget|I @ skip breakfast.=Bazen kahvaltıyı atlarım.|Sometimes we eat out.=Bazen dışarıda yemek yeriz.|occasionally • sometime: bir ara|Sometimes sonundaki s önemli; some time biraz zaman demek.
rarely|nadiren|Zarf|ˈreəli|reı-li|rarely eat;rarely see;very rarely|We @ eat meat.=Nadiren et yeriz.|I rarely miss class.=Nadiren ders kaçırırım.|seldom ↔ often|Zaten olumsuza yakındır; nadiren anlamında don't rarely deme.
hardly ever|neredeyse hiç|Zarf|ˌhɑːdli ˈevə|had-li evı|hardly ever go;hardly ever use;hardly ever late|I @ watch TV.=Neredeyse hiç televizyon izlemem.|He is hardly ever late.=Neredeyse hiç geç kalmaz.|almost never ↔ almost always|I hardly ever go doğru; don't hardly ever go şeklinde çift olumsuzluk kurma.
spend time|zaman geçirmek|Fiil|spend taɪm|spend taym|spend time with friends;spend time reading;spend time outdoors|We @ together.=Birlikte zaman geçiririz.|I spent time reading.=Okuyarak zaman geçirdim.|pass time • waste time: boşa harcamak|Spend time doing de; spend time to do değil.|spent time
get ready|hazırlanmak|Fiil|ɡet ˈredi|get re-di|get ready for school;get ready to leave;get ready quickly|Please @ to leave.=Lütfen çıkmak için hazırlan.|I got ready in ten minutes.=On dakikada hazırlandım.|prepare • be ready: hazır olmak|Get ready for + isim, to + fiil. Get ready to school deme.|got ready
leave home|evden ayrılmak|Fiil|liːv həʊm|liv houm|leave home early;leave home for work;leave home at eight|I @ at eight.=Sekizde evden çıkarım.|She left home early.=Evden erken çıktı.|go out ↔ come home|Leave home doğrudan kullanılır; leave from home yerine leave home tercih et.|left home
arrive at|bir noktaya varmak|Fiil|əˈraɪv æt|ı-rayv et|arrive at school;arrive at the airport;arrive at work|We @ school at nine.=Okula dokuzda varırız.|He arrived at the station late.=İstasyona geç vardı.|reach • arrive in|Nokta için at, şehir için in. Arrive to değil; home önüne edat gelmez.|arrived at
take care of|ilgilenmek, bakmak|Fiil|teɪk ˈkeər əv|teyk keır ıv|take care of yourself;take care of a pet;take care of children|I @ my dog.=Köpeğime bakarım.|She took care of me.=Benimle ilgilendi.|look after ↔ neglect|Nesne varsa of gerekir: take care of him, take care him değil.|took care of/taken care of
meal|öğün, yemek|İsim|miːl|mil|main meal;healthy meal;evening meal|Lunch is my main @.=Öğle yemeği ana öğünümdür.|We had a lovely meal.=Harika bir yemek yedik.|food: yiyecek • dish: yemek çeşidi|Meal sayılır, food genel anlamda sayılmaz. Three meals de, three meal değil.
ingredient|malzeme, bileşen|İsim|ɪnˈɡriːdiənt|in-gri-di-ınt|main ingredient;fresh ingredients;secret ingredient|Rice is the main @.=Ana malzeme pirinç.|Mix the dry ingredients.=Kuru malzemeleri karıştır.|component • material: madde|Tekil sayılır: an ingredient, a ingredient değil.
recipe|yemek tarifi|İsim|ˈresəpi|re-sı-pi|follow a recipe;simple recipe;recipe for soup|This is a @ for soup.=Bu bir çorba tarifi.|I followed the recipe.=Tarife uydum.|instructions • receipt: fiş|Recipe for a dish kullan. Receipt ile karıştırma; recipe üç heceli.
order|sipariş vermek; sipariş|Fiil / isim|ˈɔːdə|o-dı|order food;order online;order a meal|Can we @ now?=Şimdi sipariş verebilir miyiz?|I ordered a salad.=Salata sipariş ettim.|request • book: rezervasyon yapmak|Order a pizza de, order for a pizza değil.|ordered
enough|yeterli, yeterince|Belirleyici / zarf|ɪˈnʌf|i-naf|enough time;good enough;enough money|We have @ time.=Yeterli zamanımız var.|Is it warm enough?=Yeterince sıcak mı?|sufficient ↔ insufficient • too: aşırı|İsimden önce, sıfattan sonra: enough food ama hot enough, enough hot değil.
fresh|taze, temiz|Sıfat|freʃ|freş|fresh fruit;fresh air;fresh bread|The bread is @.=Ekmek taze.|We need some fresh air.=Biraz temiz havaya ihtiyacımız var.|new ↔ stale|Fresh bread ama freshly baked bread. Freshly bread olmaz.
delicious|lezzetli|Sıfat|dɪˈlɪʃəs|di-li-şıs|delicious meal;absolutely delicious;delicious soup|This soup tastes @.=Bu çorba çok lezzetli.|We had a delicious lunch.=Lezzetli bir öğle yemeği yedik.|tasty ↔ disgusting|Taste burada bağlayıcı fiildir; tastes delicious, tastes deliciously değil.
boil|kaynatmak, kaynamak|Fiil|bɔɪl|boyl|boil water;boil an egg;boil potatoes|Please @ some water.=Lütfen biraz su kaynat.|The water is boiling.=Su kaynıyor.|heat • simmer: kısık ateşte kaynatmak|Boiling water kaynayan, boiled water kaynatılmış su. Boil water ile water boils farklıdır.|boiled
fry|kızartmak|Fiil|fraɪ|fray|fry an egg;fry in oil;fry potatoes|I @ onions in oil.=Soğanları yağda kızartırım.|He fried some eggs.=Biraz yumurta kızarttı.|pan-fry • bake: fırında pişirmek|Geçmiş zaman fried, fryed değil. Şimdiki zamanda frying.|fried
bake|fırında pişirmek|Fiil|beɪk|beyk|bake bread;bake a cake;bake in the oven|We @ bread on Sundays.=Pazarları ekmek pişiririz.|I baked a cake for you.=Sana bir kek pişirdim.|cook • roast: fırında kızartmak|Bake + nesne kullan. -ing alırken e düşer: baking, bakeing değil.|baked`
export const cards = [
  ...focusList.words.map((w, i) => ({
    ...w,
    gapTr: translations[i],
    patterns: [
      ...w.patterns.map((p) => p.join(' · ')),
      extra[w.english],
    ].filter(Boolean),
  })),
  ...rows.split('\n').map((line) => {
    const [
      english,
      turkish,
      type,
      ipa,
      pronunciation,
      p,
      first,
      last,
      related,
      note,
      forms,
    ] = line.split('|')
    const [gap, gapTr] = first.split('=')
    const [v2, v3 = v2] = forms?.split('/') || []
    return {
      english,
      turkish,
      type,
      ipa,
      pronunciation,
      patterns: p.split(';'),
      examples: [[gap.replace('@', english), gapTr], last.split('=')],
      related,
      note,
      v2,
      v3,
      gap: gap.replace('@', '____'),
      gapTr,
    }
  }),
].map((w, i) => ({
  ...w,
  id: i,
  level: b1.includes(w.english.replaceAll(' ', '-')) ? 'B1' : 'A2',
}))
