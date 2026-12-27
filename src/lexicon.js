const groups = {
  İsim: `apple/elma bag,bags/çanta bed/yatak bike/bisiklet book,books/kitap box/kutu bread/ekmek brother,brothers'/erkek_kardeş bus/otobüs canada/Kanada car/araba cats/kediler chair/sandalye chess/satranç children,children's/çocuklar class/sınıf coaches/antrenörler coat/palto coffee/kahve cup,cups/fincan dad/baba day,days/gün doctor/doktor dress/elbise driver/sürücü eggs/yumurta English/İngilizce exam/sınav father's/babanın flour/un France/Fransa friday,fridays/cuma friends/arkadaşlar home/ev instructors/eğitmenler japan/Japonya jeans/kot_pantolon june/haziran key,keys/anahtar lawyer/avukat london/Londra may/mayıs milk/süt monday,mondays/pazartesi night/gece nurse/hemşire pen,pens/kalem person/kişi phone/telefon plan/plan player/oyuncu property/mülk rice/pirinç rome/Roma room/oda salt/tuz sandwich/sandviç saturday/cumartesi school/okul sister,sister's/kız_kardeş snow/kar student/öğrenci sugar/şeker sunday,sundays/pazar table/masa tea/çay teacher,teachers/öğretmen tennis/tenis train/tren trainers/eğitmenler tuesday/salı tutors/özel_öğretmenler tv/televizyon university/üniversite week/hafta years/yıllar`,
  Fiil: `am,is,are,was,were,been/olmak isn't,aren't,wasn't/değil arrived/vardı believes/inanır bought/satın_aldı bring/getirmek buy,buys/satın_almak call,called/aramak change/değiştirmek come,comes,coming/gelmek cook,cooking/yemek_yapmak do,does,did,doing/yapmak don't,doesn't,didn't/olumsuzluk_yardımcısı drinks/içer drive,driven,drives,driving/araç_sürmek eat,eaten,eating/yemek fall/düşmek finished/bitirdi flown,fly,flying/uçmak go,going,gone,went/gitmek got/aldı has,have/sahip_olmak hasn't,haven't/olumsuz_yardımcı hates/nefret_eder help/yardım_etmek invite/davet_etmek kept/devam_etti known,knows/bilmek leave,leaves,leaving,left/ayrılmak like,likes/sevmek live,lived/yaşamak look,looks/bakmak_veya_görünmek lost/kaybetti loves/çok_sever making/yapmak meeting,met/buluşmak mind/dert_etmek need,needs/ihtiyaç_duymak own,owns/sahip_olmak pay/ödemek play,played,plays/oynamak ran,run,running/koşmak read,reading,reads/okumak rest/dinlenmek saw,see,seeing,seen/görmek shopping/alışveriş_yapmak sings/şarkı_söyler skied/kayak_yaptı sleeping,slept/uyumak smoke/sigara_içmek starts/başlar stay,stayed/kalmak stood/ayakta_durdu stopped/durdu studied,studies,study/ders_çalışmak swim,swimming/yüzmek take,taken,took/almak talking/konuşmak teach,teaches/öğretmek thinking/düşünmek travel,travelling,travels/seyahat_etmek visited/ziyaret_etti wait,waiting/beklemek walk,walking,walks/yürümek wants/ister watches/izler wearing,wears/giymek win/kazanmak work,worked,working,works/çalışmak written/yazılmış`,
  Sıfat: `best/en_iyi better/daha_iyi bigger/daha_büyük biggest/en_büyük blue/mavi canadian/Kanadalı careful/dikkatli cheap/ucuz cheapest/en_ucuz expensive/pahalı fit/formda french/Fransız fresh/taze happy/mutlu honest/dürüst hungry/aç italian/İtalyan japanese/Japon kind/nazik late/geç missing/kayıp new/yeni old/eski ready/hazır red/kırmızı sad/üzgün taller/daha_uzun tallest/en_uzun tired/yorgun turkish/Türk worse/daha_kötü worst/en_kötü`,
  Zarf: `abroad/yurt_dışında ago/önce alone/yalnız already/çoktan always/her_zaman away/uzağa before/önce carefully/dikkatlice early/erken ever/hiç far/uzak here/burada just/az_önce last/geçen never/asla next/sonraki normally/normalde now/şimdi often/sık_sık so/bu_yüzden then/o_zaman there/orada today/bugün together/birlikte tomorrow/yarın tonight/bu_akşam twice/iki_kez up/yukarı usually/genellikle very/çok well/iyi yesterday/dün yet/henüz`,
  Edat: `about/hakkında at/-de for/için from/-den in/içinde of/-in on/üzerinde since/-den_beri to/-e under/altında with/ile`,
  Bağlaç: `although/rağmen and/ve because/çünkü but/ama or/veya than/-den when/ne_zaman while/iken`,
  Zamir: `i/ben it/o her/ona_veya_onun hers/onunki me/bana mine/benimki ours/bizimki she/o they/onlar us/bize we/biz what/ne where/nerede who/kim why/neden you/sen_veya_siz yours/seninki`,
  Belirleyici: `a,an/bir any/hiç enough/yeterli every/her five/beş lot,many,much/çok more/daha_fazla most/en my/benim nine/dokuz one/bir our/bizim six/altı some/biraz ten/on the/belirli_tanımlık their/onların these/bunlar this/bu two/iki your/senin`,
  'Yardımcı fiil': `can/yapabilir can't/yapamaz could/yapabiliyordu couldn't/yapamıyordu shall/yapalım_mı should/yapmalı shouldn't/yapmamalı will/-ecek won't/-meyecek would/kibar_istek`,
  İfade: `how/nasıl no/hayır yes/evet please/lütfen`,
}
export const lex = {}
for (const [type, rows] of Object.entries(groups))
  for (const entry of rows.split(' ')) {
    const [words, tr] = entry.split('/')
    for (const w of words.split(','))
      lex[w.toLowerCase()] = { type, turkish: tr.replaceAll('_', ' ') }
  }
for (const row of [
  'İsim neighbour/komşu students/öğrenciler boys/erkek_çocuklar cousins/kuzenler aunt/teyze pilot/pilot cousin/kuzen nurses/hemşireler sisters/kız_kardeşler afternoon/öğleden_sonra weather/hava dictionary/sözlük notes/notlar answer/cevap boots/botlar',
  'Fiil love/sevmek belongs/ait_olmak decide/karar_vermek want/istemek visit/ziyaret_etmek give/vermek trying/denemek borrow/ödünç_almak return/geri_vermek lend/ödünç_vermek explain/açıklamak try/denemek',
  'Sıfat ill/hasta free/boş lovely/hoş nice/güzel',
  'Zamir them/onları',
]) {
  const [type, ...pairs] = row.split(' ')
  for (const pair of pairs) {
    const [en, tr] = pair.split('/')
    lex[en] = { type, turkish: tr.replaceAll('_', ' ') }
  }
}
export const phrases = {
  give: 'give up · vazgeçmek',
  borrow: 'borrow from · birinden ödünç almak',
  lend: 'lend to · birine ödünç vermek',
  explain: 'explain to · birine açıklamak',
  try: 'try on · denemek',
  have: 'have to · zorunda olmak',
  has: 'has got · sahip',
  one: 'one of · biri',
  mind: "don't mind · sakınca görmemek",
  decide: 'decide to · yapmaya karar vermek',
  want: 'want to · yapmak istemek',
  go: 'go home · eve gitmek',
  school: 'at school · okulda',
  study: 'study English · İngilizce çalışmak',
  work: 'at work · işte',
  am: 'I am · ben …im',
  is: 'she is · o …',
  are: 'we are · biz …iz',
  at: 'at night · gece',
  in: 'in June · haziranda',
  on: 'on Monday · pazartesi günü',
  going: 'going to · yapacak',
  do: 'do homework · ödev yapmak',
  take: 'take the bus · otobüse binmek',
  can: 'can swim · yüzebilir',
  for: 'for years · yıllardır',
  since: 'since May · mayıstan beri',
}
