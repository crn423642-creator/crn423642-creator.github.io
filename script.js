const IMAGE_FOLDER = "images/";

const seriesData = [
  {
    id: "yaprak-dokumu",
    title: "Yaprak Dökümü",
    subtitle: "Tekin ailesinin İstanbul'daki fırtınalı hikayesi. Karakterleri incele veya 10 soruda hangi karakter olduğunu öğren.",
    cover: "yaprak-dokumu.jpeg",
    characters: [
      { id: "ali-riza", name: "Ali Rıza Tekin", role: "Evin Babası", quote: "Aman ağzımızın tadı kaçmasın Ali Rıza Bey.", img: "ali-riza.jpeg", desc: "İlkeli, sabırlı ve ailesini bir arada tutmak için her şeyden vazgeçmeye hazır bir baba." },
      { id: "hayriye", name: "Hayriye Tekin", role: "Evin Annesi", quote: "Benim evlatlarım her şeyin en iyisine layık.", img: "hayriye.jpeg", desc: "Ailesini koruma içgüdüsü yüksek, duygusal ve bazen fazla korumacı anne." },
      { id: "ferhunde", name: "Ferhunde Güven", role: "Kurnaz Gelin", quote: "Ben bu eve gelin değil, fırtına olmaya geldim.", img: "ferhunde.jpeg", desc: "Zeki, hırslı ve kendi çıkarları için her türlü hamleyi yapabilen, stratejik ve cesur karakter." },
      { id: "leyla", name: "Leyla Tekin", role: "Hayalperest Kız", quote: "Kalbim bana ne diyorsa onu yapacağım.", img: "leyla.jpeg", desc: "Duygusal, hayalperest ve kalbinin sesini dinlerken risk alan genç karakter." },
      { id: "necla", name: "Necla Tekin", role: "Gururlu Kız", quote: "Kendi ayaklarımın üzerinde durmak istiyorum.", img: "necla.jpeg", desc: "Gururlu, hırslı ve kendi hayatının kontrolünü elinde tutmak isteyen karakter." },
      { id: "oguz", name: "Oğuz Ayhan", role: "Fırsatçı & Kurnaz", quote: "Her krizin içinde bir fırsat vardır.", img: "oguz.jpeg", desc: "İkna kabiliyeti yüksek, kurnaz ve olayları kendi lehine çevirmeyi iyi bilen karakter." }
    ],
    questions: [
      { q: "1. Büyük bir aile krizinde ilk tepkin ne olur?", options: [
        { text: "Sakin kalıp aileyi bir arada tutmaya çalışırım.", score: "ali-riza" },
        { text: "Çocuklarım ve sevdiklerim için hemen endişelenirim.", score: "hayriye" },
        { text: "Durumu kendi avantajıma çevirecek plan yaparım.", score: "ferhunde" },
        { text: "İnsanları ikna edip işi kolay yoldan çözerim.", score: "oguz" }
      ]},
      { q: "2. Senin için en önemli değer hangisi?", options: [
        { text: "Onur ve dürüstlük", score: "ali-riza" },
        { text: "Aile içi dayanışma", score: "hayriye" },
        { text: "Güç ve bağımsızlık", score: "ferhunde" },
        { text: "Aşk ve duygusal bağlılık", score: "leyla" }
      ]},
      { q: "3. Birisi sana haksızlık yaptığında nasıl karşılık verirsin?", options: [
        { text: "Sessizce kırılır, vicdanına bırakırım.", score: "ali-riza" },
        { text: "Karşılığını kat kat verecek anı beklerim.", score: "ferhunde" },
        { text: "Gülümseyip kendi işime bakarım.", score: "oguz" },
        { text: "Gurur yapar, mesafemi koyarım.", score: "necla" }
      ]},
      { q: "4. Hafta sonunu nasıl geçirmek istersin?", options: [
        { text: "Evde huzur içinde çay ve kitapla", score: "ali-riza" },
        { text: "Tüm aileyi sofrada toplayarak", score: "hayriye" },
        { text: "Şık bir davette yeni bağlantılar kurarak", score: "ferhunde" },
        { text: "Sevdiğim kişiyle romantik bir akşamda", score: "leyla" }
      ]},
      { q: "5. Para senin için ne ifade ediyor?", options: [
        { text: "Helal ve huzurlu olsun yeter.", score: "ali-riza" },
        { text: "Kimseye muhtaç olmamanın yolu.", score: "ferhunde" },
        { text: "Rahat ve hızlı yaşamanın anahtarı.", score: "oguz" },
        { text: "Kendi bağımsızlığımın güvencesi.", score: "necla" }
      ]},
      { q: "6. Bir tartışmada en çok neye dikkat edersin?", options: [
        { text: "Saygı sınırının aşılmamasına", score: "ali-riza" },
        { text: "Ortamın daha fazla gerilmemesine", score: "hayriye" },
        { text: "Son sözü kimin söylediğine", score: "ferhunde" },
        { text: "Kimin kazançlı çıkacağına", score: "oguz" }
      ]},
      { q: "7. Yakın bir arkadaşın sırrını paylaşırsa?", options: [
        { text: "Mezara kadar saklarım.", score: "ali-riza" },
        { text: "Gerekirse ileride koz olarak kullanabilirim.", score: "ferhunde" },
        { text: "Onun için çok üzülür, yanında olurum.", score: "leyla" },
        { text: "Kime ne zaman yarayacağını düşünürüm.", score: "oguz" }
      ]},
      { q: "8. Hayatında en çok neden pişman olursun?", options: [
        { text: "İnsanlara fazla güvenmekten", score: "ali-riza" },
        { text: "Bir anlık merhamet göstermekten", score: "ferhunde" },
        { text: "Yanlış kişiye gönül vermekten", score: "leyla" },
        { text: "Kendi hayatımı ertelemekten", score: "necla" }
      ]},
      { q: "9. Çevrendekiler seni nasıl anlatır?", options: [
        { text: "İlkeli ve sabırlı", score: "ali-riza" },
        { text: "Fedakar ve anaç", score: "hayriye" },
        { text: "Zeki ve hırslı", score: "ferhunde" },
        { text: "Kurnaz ve rahat", score: "oguz" }
      ]},
      { q: "10. Yeni bir başlangıç yapman gerekse ilk adımın?", options: [
        { text: "Ailemi toplayıp yeni düzen kurarım.", score: "ali-riza" },
        { text: "Geçmişi siler, en güçlü halimle dönerim.", score: "ferhunde" },
        { text: "Gururumu koruyup yeni bir sayfa açarım.", score: "necla" },
        { text: "Yeni çevrede hemen etkili bağlantılar kurarım.", score: "oguz" }
      ]}
    ]
  },
  {
    id: "kurtlar-vadisi",
    title: "Kurtlar Vadisi",
    subtitle: "Derin kararlarda hangi karakter gibi davranırsın? 6 karakteri incele veya 10 soruluk testi çöz.",
    cover: "kurtlar-vadisi.jpeg",
    characters: [
      { id: "polat", name: "Polat Alemdar", role: "Stratejist & Lider", quote: "Sonunu düşünen kahraman olamaz.", img: "polat.jpeg", desc: "Soğukkanlı, stratejik ve her zaman bir sonraki hamleyi önceden düşünen lider." },
      { id: "cakir", name: "Süleyman Çakır", role: "Karizmatik Dost", quote: "Ölüm dediğin nedir ki gülüm...", img: "cakir.jpeg", desc: "Sözünün eri, cesur ve dostları için her şeyi göze alan karizmatik karakter." },
      { id: "memati", name: "Memati Baş", role: "Sadık Sağ Kol", quote: "Ustam ne derse o olur.", img: "memati.jpeg", desc: "Sadık, gözü pek ve sevdikleri için tereddüt etmeden öne atılan karakter." },
      { id: "aslan", name: "Aslan Akbey", role: "Usta Planlayıcı", quote: "İki kişinin bildiği sır değildir.", img: "aslan.jpeg", desc: "Büyük resmi gören, sabırlı ve her ayrıntıyı titizlikle planlayan akıl." },
      { id: "elif", name: "Elif Eylül", role: "İdealist Avukat", quote: "Adalet er ya da geç yerini bulur.", img: "elif.jpeg", desc: "Dürüst, vicdanlı ve doğrularından asla taviz vermeyen güçlü karakter." },
      { id: "abdulhey", name: "Abdülhey Çoban", role: "Sessiz Güven", quote: "Sadece işimi yaparım.", img: "abdulhey.jpeg", desc: "Sessiz, görevine bağlı ve kritik anlarda güven veren karakter." }
    ],
    questions: [
      { q: "1. Zor bir göreve çıkmadan önce ne yaparsın?", options: [
        { text: "Bütün olasılıkları hesaplayıp sessizce hareket ederim.", score: "polat" },
        { text: "Ekibimle omuz omuza, cesurca çıkarım.", score: "cakir" },
        { text: "Hiç düşünmeden en önde giderim.", score: "memati" },
        { text: "Önce arka plandaki tüm bilgileri toplarım.", score: "aslan" }
      ]},
      { q: "2. Bir ekip içinde rolün nedir?", options: [
        { text: "Karar veren ve yönlendiren kişi", score: "polat" },
        { text: "Korumacı ve uygulamacı", score: "memati" },
        { text: "Stratejiyi kuran akıl", score: "aslan" },
        { text: "Sessiz ama güvenilir destek", score: "abdulhey" }
      ]},
      { q: "3. İhanete uğradığını anlarsan tepkin ne olur?", options: [
        { text: "Soğukkanlı kalır, doğru zamanı beklerim.", score: "polat" },
        { text: "Anında yüzleşir, hesabını sorarım.", score: "memati" },
        { text: "İhaneti kendi planıma dahil edip kullanırım.", score: "aslan" },
        { text: "Hukuk ve vicdan çerçevesinde mesafe koyarım.", score: "elif" }
      ]},
      { q: "4. Senin için en büyük güç nedir?", options: [
        { text: "Sakinlik ve kararlılık", score: "polat" },
        { text: "Mertlik ve dostluk", score: "cakir" },
        { text: "Bilgi ve sabır", score: "aslan" },
        { text: "Adalet ve doğruluk", score: "elif" }
      ]},
      { q: "5. Bir sırrı ne kadar saklayabilirsin?", options: [
        { text: "Gerekirse ömür boyu", score: "polat" },
        { text: "Kimse gerçeği bilmeyecek kadar", score: "aslan" },
        { text: "Tek kelime bile etmeden", score: "abdulhey" },
        { text: "Dostum için gerekirse evet", score: "cakir" }
      ]},
      { q: "6. Gece yarısı beklenmedik bir telefon gelse?", options: [
        { text: "Durumu dinler, soğukkanlılıkla plan yaparım.", score: "polat" },
        { text: "Hemen çıkıp yanlarına giderim.", score: "memati" },
        { text: "Telefonu açmadan kimin aradığını tahmin ederim.", score: "aslan" },
        { text: "Sessizce hazırlanıp göreve giderim.", score: "abdulhey" }
      ]},
      { q: "7. Risk alırken neye güvenirsin?", options: [
        { text: "Stratejime ve ekibime", score: "polat" },
        { text: "Cesaretime ve sözüme", score: "cakir" },
        { text: "Reflekslerime", score: "memati" },
        { text: "Vicdanıma ve doğrulara", score: "elif" }
      ]},
      { q: "8. Çevrendekiler senden en çok neyi bekler?", options: [
        { text: "Zor anda doğru kararı vermeni", score: "polat" },
        { text: "Arkasında dağ gibi durmanı", score: "memati" },
        { text: "Çözülemez düğümü çözmeni", score: "aslan" },
        { text: "Güvenilir ve dürüst kalmanı", score: "elif" }
      ]},
      { q: "9. Bir ortamda nasıl dikkat çekersin?", options: [
        { text: "Ağırbaşlı ve sakin duruşumla", score: "polat" },
        { text: "Karizmam ve esprilerimle", score: "cakir" },
        { text: "Sessizliğim ve gözlemimle", score: "abdulhey" },
        { text: "Sözümü esirgemememle", score: "elif" }
      ]},
      { q: "10. En büyük zayıflığın ne olabilir?", options: [
        { text: "Her yükü tek başıma sırtlamak", score: "polat" },
        { text: "Öfkeyle erken tepki vermek", score: "memati" },
        { text: "Herkese mesafeli durup yalnız kalmak", score: "aslan" },
        { text: "İnsanların iyiliğine fazla inanmak", score: "elif" }
      ]}
    ]
  },
  {
    id: "twd",
    title: "The Walking Dead",
    subtitle: "Zombi kıyametinde hangi karakter gibi hayatta kalırsın? 6 karakteri incele veya testi başlat.",
    cover: "twd.jpeg",
    characters: [
      { id: "rick", name: "Rick Grimes", role: "Grubun Lideri", quote: "Biz hayatta kalanlarız.", img: "rick.jpeg", desc: "Sorumluluk sahibi, kararlı ve grubunu korumak için her yükü sırtlanan lider." },
      { id: "daryl", name: "Daryl Dixon", role: "İzci & Savaşçı", quote: "Söz değil, icraat konuşur.", img: "daryl.jpeg", desc: "Bağımsız, sessiz ama son derece sadık ve pratik zekasıyla öne çıkan karakter." },
      { id: "negan", name: "Negan", role: "Kurtarıcılar Lideri", quote: "Kuralları ben koyarım.", img: "negan.jpeg", desc: "Karizmatik, kuralları kendi koyan ve yüksek özgüveniyle dikkat çeken karakter." },
      { id: "glenn", name: "Glenn Rhee", role: "Umut & Çeviklik", quote: "Birbirimizi asla bırakmayız.", img: "glenn.jpeg", desc: "Hızlı düşünen, iyimser ve zor anlarda bile insanlığını kaybetmeyen dost." },
      { id: "michonne", name: "Michonne", role: "Kılıç Ustası", quote: "Öfkeni gücüne dönüştür.", img: "michonne.jpeg", desc: "Güçlü, soğukkanlı ve sevdikleri için duvarları yıkan savaşçı." },
      { id: "carol", name: "Carol Peletier", role: "Sessiz Güç", quote: "Çiçeklere bak.", img: "carol.jpeg", desc: "Zorluklarla güçlenen, stratejik ve grubunu korumak için her şeyi yapabilen karakter." }
    ],
    questions: [
      { q: "1. Terk edilmiş bir şehirde ilk nereye gidersin?", options: [
        { text: "Grubu güvenli bir binada toplarım.", score: "rick" },
        { text: "Sessizce iz sürer, ekipman ararım.", score: "daryl" },
        { text: "Kontrolü ele alıp düzenimi kurarım.", score: "negan" },
        { text: "Hızlıca yiyecek ve ilaç bulup dönerim.", score: "glenn" }
      ]},
      { q: "2. Güven senin için ne ifade eder?", options: [
        { text: "Ailem ve ekibim için her şeydir.", score: "rick" },
        { text: "Kolay kazanılmaz ama hiç bozulmaz.", score: "daryl" },
        { text: "Güçlü olan kuralı koyar, saygı esastır.", score: "negan" },
        { text: "Herkes ikinci bir şansı hak eder.", score: "glenn" }
      ]},
      { q: "3. İlk seçeceğin ekipman hangisi?", options: [
        { text: "Telsiz ve harita", score: "rick" },
        { text: "Sessiz bir arbalet", score: "daryl" },
        { text: "Keskin bir katana", score: "michonne" },
        { text: "Hafif ve pratik bir sırt çantası", score: "glenn" }
      ]},
      { q: "4. Grubun yiyeceği azalırsa?", options: [
        { text: "Adil paylaştırıp arama ekibi çıkarırım.", score: "rick" },
        { text: "Tek başıma avlanmaya giderim.", score: "daryl" },
        { text: "Diğer gruplarla anlaşma yaparım.", score: "negan" },
        { text: "Sessizce depolara sızıp erzak toplarım.", score: "carol" }
      ]},
      { q: "5. Yeni bir grup ile karşılaşırsan?", options: [
        { text: "Temkinli yaklaşır, niyetlerini çözerim.", score: "rick" },
        { text: "Uzaktan izler, kendimi hemen göstermem.", score: "daryl" },
        { text: "Kendimden emin öne çıkıp konuşurum.", score: "negan" },
        { text: "Zararsız görünüp hepsini analiz ederim.", score: "carol" }
      ]},
      { q: "6. Gece nöbetinde ne düşünürsün?", options: [
        { text: "Yarın için en güvenli planı", score: "rick" },
        { text: "Etraftaki en küçük ses ve hareketi", score: "daryl" },
        { text: "Sevdiklerimin güvende olup olmadığını", score: "michonne" },
        { text: "Umutlu bir geleceği", score: "glenn" }
      ]},
      { q: "7. Kural ihlal eden birine nasıl davranırsın?", options: [
        { text: "Adil uyarır, gerekirse ayırırım.", score: "rick" },
        { text: "Gözüm üstünde olur, bir daha güvenmem.", score: "daryl" },
        { text: "Herkese örnek olacak ders veririm.", score: "negan" },
        { text: "Önce neden yaptığını anlamaya çalışırım.", score: "glenn" }
      ]},
      { q: "8. Zor bir kayıp yaşadığında?", options: [
        { text: "Kalanlar için güçlü kalırım.", score: "rick" },
        { text: "Yalnız kalıp içime kapanırım.", score: "daryl" },
        { text: "Sessizleşip daha kararlı hale gelirim.", score: "michonne" },
        { text: "İçimde fırtına kopar ama belli etmem.", score: "carol" }
      ]},
      { q: "9. İdeal sığınak neresidir?", options: [
        { text: "Duvarlarla çevrili düzenli bir kasaba", score: "rick" },
        { text: "Ormanın derinliklerinde gizli bir kamp", score: "daryl" },
        { text: "Büyük, kontrolü kolay bir fabrika", score: "negan" },
        { text: "Savunması güçlü sakin bir ev", score: "carol" }
      ]},
      { q: "10. Hayatta kalmanın altın kuralı?", options: [
        { text: "Birlikte kalmak ve insanlığını korumak", score: "rick" },
        { text: "Sessiz olmak ve bağımsız kalmak", score: "daryl" },
        { text: "Kuralları sen koymalısın.", score: "negan" },
        { text: "Asla umudu kaybetmemek", score: "glenn" }
      ]}
    ]
  },
  {
    id: "prison-break",
    title: "Prison Break",
    subtitle: "Fox River'dan kaçış planında senin rolün ne olurdu? 6 karakteri incele veya testi başlat.",
    cover: "prison-break.jpeg",
    characters: [
      { id: "michael", name: "Michael Scofield", role: "Kaçış Dehası", quote: "İnanç, göremediğin şeyleri görmektir.", img: "michael.jpeg", desc: "Detaycı, zeki ve herkesin göremediği çözümleri üreten stratejist." },
      { id: "lincoln", name: "Lincoln Burrows", role: "Sadık Ağabey", quote: "Kardeşim için her şeyi yaparım.", img: "lincoln.jpeg", desc: "Fiziksel gücü yüksek, korumacı ve ailesi için pes etmeyen karakter." },
      { id: "sucre", name: "Fernando Sucre", role: "Vefalı Dost", quote: "Aşk için her duvar aşılır.", img: "sucre.jpeg", desc: "İyi niyetli, sadık ve sevdikleri için her riski göze alan dost." },
      { id: "sara", name: "Sara Tancredi", role: "İdealist Doktor", quote: "Doğru olanı yapmak kolay değildir.", img: "sara.jpeg", desc: "Vicdanlı, cesur ve zor anlarda mantığıyla hareket eden karakter." },
      { id: "mahone", name: "Alexander Mahone", role: "Analitik Ajan", quote: "Her hamlenin bir izi vardır.", img: "mahone.jpeg", desc: "Analitik zekası yüksek, hızlı düşünen ve rakibinin aklını okuyan ajan." },
      { id: "tbag", name: "Theodore 'T-Bag' Bagwell", role: "Kurnaz Mahkum", quote: "Hayatta kalmak bir sanattır.", img: "tbag.jpeg", desc: "Her durumdan sıyrılmanın yolunu bulan, öngörülemez karakter." }
    ],
    questions: [
      { q: "1. Kilitli bir kapıyı açman gerekse?", options: [
        { text: "Mimari planı inceler, zayıf noktayı bulurum.", score: "michael" },
        { text: "Güvendiğim arkadaşımla birlikte zorlarım.", score: "sucre" },
        { text: "Kimin kilitlediğini ve alışkanlıklarını çözerim.", score: "mahone" },
        { text: "Doğru anı bekler, anahtarı alırım.", score: "tbag" }
      ]},
      { q: "2. En güçlü özelliğin hangisi?", options: [
        { text: "Planlama ve sabır", score: "michael" },
        { text: "Cesaret ve koruyuculuk", score: "lincoln" },
        { text: "Sadakat ve iyi kalp", score: "sucre" },
        { text: "Hızlı analiz yeteneği", score: "mahone" }
      ]},
      { q: "3. Kaçış planında aksilik çıkarsa?", options: [
        { text: "Hemen B planını devreye sokarım.", score: "michael" },
        { text: "Ekibin moralini yüksek tutarım.", score: "sucre" },
        { text: "Hatanın kaynağını saniyeler içinde bulurum.", score: "mahone" },
        { text: "Sadece kendimi kurtarmanın yoluna bakarım.", score: "tbag" }
      ]},
      { q: "4. Seni en çok ne motive eder?", options: [
        { text: "Adalet ve sevdiklerimi özgür kılmak", score: "michael" },
        { text: "Aşkım ve sadık dostluklar", score: "sucre" },
        { text: "İnsanlara yardım etmek", score: "sara" },
        { text: "Zor bir bulmacayı çözmek", score: "mahone" }
      ]},
      { q: "5. Bir bulmaca çözerken?", options: [
        { text: "Tüm parçaları sistematik incelerim.", score: "michael" },
        { text: "Sezgilerime ve şansıma güvenirim.", score: "sucre" },
        { text: "Örüntüleri ve gizli ipuçlarını yakalarım.", score: "mahone" },
        { text: "Kestirme veya kural dışı açık ararım.", score: "tbag" }
      ]},
      { q: "6. Ekip arkadaşın hata yaparsa?", options: [
        { text: "Hatayı telafi edecek çözüm üretirim.", score: "michael" },
        { text: "Onu sakinleştirir, destek olurum.", score: "sara" },
        { text: "Neden hata yaptığını sorgularım.", score: "mahone" },
        { text: "Bu hatayı kendi lehime çeviririm.", score: "tbag" }
      ]},
      { q: "7. Zamanla yarıştığın bir anda?", options: [
        { text: "Nefesimi kontrol eder, sakin kalırım.", score: "michael" },
        { text: "Tüm gücümle ileri atılırım.", score: "lincoln" },
        { text: "Baskı altında daha keskin düşünürüm.", score: "mahone" },
        { text: "Kimin dikkatini dağıtabileceğime bakarım.", score: "tbag" }
      ]},
      { q: "8. Hangi eşyayı yanına alırdın?", options: [
        { text: "Kalem ve kağıt", score: "michael" },
        { text: "Sevdiğim kişinin fotoğrafı", score: "sucre" },
        { text: "İlk yardım çantası", score: "sara" },
        { text: "Not defteri ve büyüteç", score: "mahone" }
      ]},
      { q: "9. İnsanları ikna etme yöntemin?", options: [
        { text: "Mantıklı ve net kanıtlar sunmak", score: "michael" },
        { text: "Samimiyet ve içtenlik", score: "sucre" },
        { text: "Psikolojik analiz ve doğru sorular", score: "mahone" },
        { text: "Tatlı dil ve manipülasyon", score: "tbag" }
      ]},
      { q: "10. Özgürlüğüne kavuşunca ilk yapacağın şey?", options: [
        { text: "Sevdiklerimle sakin bir hayat kurmak", score: "michael" },
        { text: "Ailemi koruyup bir araya toplamak", score: "lincoln" },
        { text: "Aşkımın yanına gidip sarılmak", score: "sucre" },
        { text: "Geçmiş dosyaları kapatıp dinlenmek", score: "sara" }
      ]}
    ]
  },
  {
    id: "muhtesem-yuzyil",
    title: "Muhteşem Yüzyıl",
    subtitle: "Saray entrikaları arasında kim olurdun? 6 karakteri incele veya 10 soruluk testi başlat.",
    cover: "muhtesem-yuzyil.jpeg",
    characters: [
      { id: "suleyman", name: "Kanuni Sultan Süleyman", role: "Osmanlı Padişahı", quote: "Adalet mülkün temelidir.", img: "suleyman.jpeg", desc: "Adil, vakur ve kararlarında akıl ile duyguyu dengelemeye çalışan lider." },
      { id: "hurrem", name: "Hürrem Sultan", role: "Haseki Sultan", quote: "Ben bu dünyaya hükmetmeye geldim.", img: "hurrem.jpeg", desc: "Cesur, zeki ve her engeli aşarak zirveye yürüyen güçlü karakter." },
      { id: "ibrahim", name: "Pargalı İbrahim Paşa", role: "Sadrazam", quote: "Güç, dengeyi bilenindir.", img: "ibrahim.jpeg", desc: "Kültürlü, ince düşünen ve diplomasi yeteneği güçlü stratejist." },
      { id: "mahidevran", name: "Mahidevran Sultan", role: "Şehzade Annesi", quote: "Sabrım da sevgim kadar derindir.", img: "mahidevran.jpeg", desc: "Asil, duygusal ve evladı için her zorluğa göğüs geren sultan." },
      { id: "hatice", name: "Hatice Sultan", role: "Hanedan Sultanı", quote: "Kalbim her zaman asaletle atar.", img: "hatice.jpeg", desc: "Zarif, duygusal ve hassas yapısıyla öne çıkan hanedan üyesi." },
      { id: "sumbul", name: "Sümbül Ağa", role: "Baş Ağa", quote: "Aman Allahım, neler oluyor!", img: "sumbul.jpeg", desc: "Her şeyden haberdar, kıvrak zekalı ve krizleri mizahıyla yöneten karakter." }
    ],
    questions: [
      { q: "1. Sarayda bir dedikodu çıktığında?", options: [
        { text: "Aslını araştırıp adil hüküm veririm.", score: "suleyman" },
        { text: "Dedikoduyu çıkaranın planını bozarım.", score: "hurrem" },
        { text: "Diplomatik bir dille durumu kontrol ederim.", score: "ibrahim" },
        { text: "Tüm detayları öğrenip kime yarayacağına bakarım.", score: "sumbul" }
      ]},
      { q: "2. Seni en iyi hangi kelime tanımlar?", options: [
        { text: "İhtişam ve adalet", score: "suleyman" },
        { text: "Hırs ve cesaret", score: "hurrem" },
        { text: "Asalet ve zarafet", score: "hatice" },
        { text: "Dikkat ve sezgi", score: "sumbul" }
      ]},
      { q: "3. En büyük hedefin nedir?", options: [
        { text: "Kalıcı ve adil bir miras bırakmak", score: "suleyman" },
        { text: "Zirveye ulaşıp gücümü korumak", score: "hurrem" },
        { text: "Vazgeçilmez bir stratejist olmak", score: "ibrahim" },
        { text: "Sevdiklerimi her tehlikeden korumak", score: "mahidevran" }
      ]},
      { q: "4. Sana gizli bir tuzak kurulsa?", options: [
        { text: "Delilleri toplar, herkesin önünde hesap sorarım.", score: "suleyman" },
        { text: "Tuzak kuranı kendi tuzağına düşürürüm.", score: "hurrem" },
        { text: "Zekamla olayı sessizce lehime çeviririm.", score: "ibrahim" },
        { text: "Tehlikeyi sezip doğru tarafa geçerim.", score: "sumbul" }
      ]},
      { q: "5. Boş zamanında ne yapmayı seversin?", options: [
        { text: "Şiir yazmak veya takı tasarlamak", score: "suleyman" },
        { text: "Gelecek planları kurmak", score: "hurrem" },
        { text: "Keman çalmak ve kitap okumak", score: "ibrahim" },
        { text: "Keyifli ikramlarla haber toplamak", score: "sumbul" }
      ]},
      { q: "6. Bir karar alırken hangisi ağır basar?", options: [
        { text: "Herkesin iyiliği ve adalet", score: "suleyman" },
        { text: "Kendi haklarım ve cesaretim", score: "hurrem" },
        { text: "Duygularım ve sevgim", score: "hatice" },
        { text: "Mantık ve stratejik denge", score: "ibrahim" }
      ]},
      { q: "7. En çok neye dayanamazsın?", options: [
        { text: "Haksızlık ve isyana", score: "suleyman" },
        { text: "Küçümsenmeye", score: "hurrem" },
        { text: "Haksız yere gözden düşmeye", score: "mahidevran" },
        { text: "Düzenin bozulmasına", score: "sumbul" }
      ]},
      { q: "8. Önemli bir mektup alsan tepkin?", options: [
        { text: "Vakur bir ifadeyle okuyup düşünürüm.", score: "suleyman" },
        { text: "Gizli mesajı hemen çözerim.", score: "hurrem" },
        { text: "Satır aralarındaki siyasi anlamı ararım.", score: "ibrahim" },
        { text: "Merakla hemen açıp okurum.", score: "sumbul" }
      ]},
      { q: "9. İnsanlar en çok hangi yönüne hayran kalır?", options: [
        { text: "Heybetli duruşuna ve bilgeliğine", score: "suleyman" },
        { text: "Yılmaz cesaretine ve zekana", score: "hurrem" },
        { text: "Zarif ve nazik kalbine", score: "hatice" },
        { text: "Esprili hallerine ve gözlem gücüne", score: "sumbul" }
      ]},
      { q: "10. Taht odasında tek başına kalsan?", options: [
        { text: "Omuzlarımdaki sorumluluğu hissederim.", score: "suleyman" },
        { text: "Gülümseyerek geleceğimi hayal ederim.", score: "hurrem" },
        { text: "Gücün ve dengenin önemini düşünürüm.", score: "ibrahim" },
        { text: "Kimse görmeden etrafı düzenlerim.", score: "sumbul" }
      ]}
    ]
  },
  {
    id: "merlin",
    title: "Merlin",
    subtitle: "Camelot'ta hangi efsanevi karakter sensin? 6 karakteri incele veya 10 soruluk testi çöz.",
    cover: "merlin.jpeg",
    characters: [
      { id: "merlin", name: "Merlin", role: "Genç Büyücü", quote: "Büyük kaderler sessizce yazılır.", img: "merlin.jpeg", desc: "Fedakar, zeki ve sevdiklerini korumak için arka planda büyük çaba gösteren kahraman." },
      { id: "arthur", name: "Arthur Pendragon", role: "Prens & Kral", quote: "Gerçek güç adaletle gelir.", img: "arthur.jpeg", desc: "Cesur, onurlu ve zamanla olgunlaşıp gerçek bir lidere dönüşen asil ruh." },
      { id: "morgana", name: "Morgana", role: "Güçlü Büyücü", quote: "Kimsenin gölgesinde kalmayacağım.", img: "morgana.jpeg", desc: "Kararlı, gizemli ve inandığı şeyler uğruna dünyayı karşısına alabilen karakter." },
      { id: "guinevere", name: "Guinevere", role: "Camelot Kraliçesi", quote: "Nezaket en büyük cesarettir.", img: "guinevere.jpeg", desc: "Şefkatli, güçlü ve her koşulda umudu ayakta tutan zarif karakter." },
      { id: "lancelot", name: "Sir Lancelot", role: "Onurlu Şövalye", quote: "Şeref her şeyden üstündür.", img: "lancelot.jpeg", desc: "Cesur, fedakar ve gerçek şövalyelik ruhunu taşıyan sadık dost." },
      { id: "gaius", name: "Gaius", role: "Saray Hekimi", quote: "Dikkatli ol genç adam!", img: "gaius.jpeg", desc: "Bilge, tedbirli ve çevresindekilere doğru yolu gösteren deneyimli akıl." }
    ],
    questions: [
      { q: "1. Büyük bir sırrın olsaydı ne yapardın?", options: [
        { text: "Sevdiklerimi korumak için gizli tutardım.", score: "merlin" },
        { text: "Doğru zamanı bekler, onurumu korurdum.", score: "arthur" },
        { text: "Sırrımı bir güce dönüştürürdüm.", score: "morgana" },
        { text: "Mantıklı düşünüp en güvenli yolu seçerdim.", score: "gaius" }
      ]},
      { q: "2. Camelot'ta nasıl anılmak isterdin?", options: [
        { text: "Sadık ve görünmez kahraman", score: "merlin" },
        { text: "Adil ve cesur lider", score: "arthur" },
        { text: "Şefkatli ve güçlü kraliçe/dost", score: "guinevere" },
        { text: "Onurlu ve fedakar şövalye", score: "lancelot" }
      ]},
      { q: "3. Sihirli bir gücün olsa ilk ne yapardın?", options: [
        { text: "Dostumu tehlikeden kurtarırım.", score: "merlin" },
        { text: "İhtiyacım yok, cesaretim yeter.", score: "arthur" },
        { text: "Haksızlığa uğrayanları özgürleştiririm.", score: "morgana" },
        { text: "Bilgiyi ve şifayı artırırım.", score: "gaius" }
      ]},
      { q: "4. Karanlık ormanda kaybolursan?", options: [
        { text: "İçgüdülerimle gizli bir yol bulurum.", score: "merlin" },
        { text: "Kılıcımı hazır tutup ilerlerim.", score: "lancelot" },
        { text: "Karanlıktan korkmam, uyum sağlarım.", score: "morgana" },
        { text: "Yıldızlara bakıp yönümü bulurum.", score: "gaius" }
      ]},
      { q: "5. En yakın arkadaşın tehlikeye düşerse?", options: [
        { text: "Kimse bilmeden arka planda çözerim.", score: "merlin" },
        { text: "Hemen atıma atlayıp yardıma koşarım.", score: "arthur" },
        { text: "Buna sebep olana bedel ödetirim.", score: "morgana" },
        { text: "En kayıpsız ve akıllı planı hazırlarım.", score: "gaius" }
      ]},
      { q: "6. En zor duygu hangisidir?", options: [
        { text: "Anlaşılmamak ve yalnız kalmak", score: "merlin" },
        { text: "Beklentileri karşılayamamak", score: "arthur" },
        { text: "İhanete uğramak", score: "morgana" },
        { text: "Sevdiklerimi koruyamama korkusu", score: "guinevere" }
      ]},
      { q: "7. Camelot'ta hangi mekanı severdin?", options: [
        { text: "Eski kitap odaları", score: "merlin" },
        { text: "Turnuva ve eğitim alanı", score: "lancelot" },
        { text: "Yüksek ve rüzgarlı balkonlar", score: "morgana" },
        { text: "Şifa bitkileri dolu laboratuvar", score: "gaius" }
      ]},
      { q: "8. Bir tartışmayı nasıl bitirirsin?", options: [
        { text: "Tatlı bir şakayla ortamı yumuşatarak", score: "merlin" },
        { text: "Net ve kararlı bir komutla", score: "arthur" },
        { text: "Empati ve sakin bir konuşmayla", score: "guinevere" },
        { text: "Tek kaşımı kaldırıp mantığı göstererek", score: "gaius" }
      ]},
      { q: "9. Kader kavramına inanıyor musun?", options: [
        { text: "Evet ama seçimlerimiz de şekillendirir.", score: "merlin" },
        { text: "İnsan onuruyla kaderini yazar.", score: "arthur" },
        { text: "Kaderim beni dışlıyorsa savaşırım.", score: "morgana" },
        { text: "Kader vardır ama tedbir şarttır.", score: "gaius" }
      ]},
      { q: "10. En büyük erdem sence hangisi?", options: [
        { text: "Alçakgönüllülük ve fedakarlık", score: "merlin" },
        { text: "Cesaret ve adalet", score: "arthur" },
        { text: "Onur ve sadakat", score: "lancelot" },
        { text: "Nezaket ve merhamet", score: "guinevere" }
      ]}
    ]
  }
];

let activeSeries = null;
let selectedCharId = null;
let currentQ = 0;
let scores = {};

const homeView = document.getElementById("homeView");
const seriesView = document.getElementById("seriesView");
const homeBtn = document.getElementById("homeBtn");
const charsSection = document.getElementById("charsSection");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const tabChars = document.getElementById("tabChars");
const tabQuiz = document.getElementById("tabQuiz");

function getImagePath(fileName) {
  return IMAGE_FOLDER + fileName;
}

function renderHome() {
  const grid = document.getElementById("seriesGrid");
  grid.innerHTML = "";
  seriesData.forEach(s => {
    const card = document.createElement("div");
    card.className = "series-card";
    card.onclick = () => openSeries(s.id);
    card.innerHTML = `
      <img src="${getImagePath(s.cover)}" alt="${s.title}">
      <div class="series-card-body">
        <h3>${s.title}</h3>
        <p>${s.subtitle}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function goHome() {
  activeSeries = null;
  selectedCharId = null;
  homeView.classList.remove("hidden");
  seriesView.classList.add("hidden");
  homeBtn.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSeries(id) {
  activeSeries = seriesData.find(s => s.id === id);
  selectedCharId = null;

  document.getElementById("bannerTitle").textContent = activeSeries.title;
  document.getElementById("bannerDesc").textContent = activeSeries.subtitle;
  document.getElementById("selectedPreview").classList.add("hidden");

  homeView.classList.add("hidden");
  seriesView.classList.remove("hidden");
  homeBtn.classList.remove("hidden");

  renderCharacters();
  switchTab("chars");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCharacters() {
  const grid = document.getElementById("charGrid");
  grid.innerHTML = "";
  activeSeries.characters.forEach(ch => {
    const card = document.createElement("div");
    card.className = "char-card" + (selectedCharId === ch.id ? " selected" : "");
    card.onclick = () => selectCharacter(ch.id);
    card.innerHTML = `
      <img src="${getImagePath(ch.img)}" alt="${ch.name}">
      <div class="char-card-body">
        <h4>${ch.name}</h4>
        <span>${ch.role}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function selectCharacter(charId) {
  selectedCharId = charId;
  const ch = activeSeries.characters.find(c => c.id === charId);
  document.getElementById("prevImg").src = getImagePath(ch.img);
  document.getElementById("prevImg").alt = ch.name;
  document.getElementById("prevName").textContent = ch.name;
  document.getElementById("prevRole").textContent = ch.role;
  document.getElementById("prevQuote").textContent = `"${ch.quote}"`;
  document.getElementById("prevDesc").textContent = ch.desc;
  document.getElementById("selectedPreview").classList.remove("hidden");
  renderCharacters();
}

function switchTab(tab) {
  if (tab === "chars") {
    tabChars.classList.add("active");
    tabQuiz.classList.remove("active");
    charsSection.classList.remove("hidden");
    quizSection.classList.add("hidden");
    resultSection.classList.add("hidden");
  } else {
    tabChars.classList.remove("active");
    tabQuiz.classList.add("active");
    charsSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
  }
}

function startQuiz() {
  currentQ = 0;
  scores = {};
  activeSeries.characters.forEach(c => scores[c.id] = 0);
  switchTab("quiz");
  showQuestion();
  quizSection.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showQuestion() {
  const qObj = activeSeries.questions[currentQ];
  const total = activeSeries.questions.length;
  document.getElementById("qCounter").textContent = `Soru ${currentQ + 1} / ${total}`;

  const info = document.getElementById("qSelectedInfo");
  if (selectedCharId) {
    const ch = activeSeries.characters.find(c => c.id === selectedCharId);
    info.textContent = `Tahminin: ${ch.name}`;
  } else {
    info.textContent = "";
  }

  document.getElementById("progressFill").style.width = `${(currentQ / total) * 100}%`;
  document.getElementById("questionText").textContent = qObj.q;

  const list = document.getElementById("optionsList");
  list.innerHTML = "";
  qObj.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.text;
    btn.onclick = () => {
      scores[opt.score] = (scores[opt.score] || 0) + 1;
      currentQ++;
      if (currentQ < total) {
        showQuestion();
      } else {
        showResult();
      }
    };
    list.appendChild(btn);
  });
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  let winnerId = activeSeries.characters[0].id;
  let maxScore = -1;
  for (const [id, sc] of Object.entries(scores)) {
    if (sc > maxScore) {
      maxScore = sc;
      winnerId = id;
    }
  }

  const winner = activeSeries.characters.find(c => c.id === winnerId);
  const feedback = document.getElementById("guessFeedback");

  if (!selectedCharId) {
    feedback.classList.add("hidden");
  } else {
    feedback.classList.remove("hidden");
    const guessed = activeSeries.characters.find(c => c.id === selectedCharId);
    if (selectedCharId === winner.id) {
      feedback.className = "guess-feedback correct";
      feedback.textContent = `🎉 Tebrikler! Doğru kişiyi seçtin! Tahminin: ${guessed.name}`;
    } else {
      feedback.className = "guess-feedback wrong";
      feedback.textContent = `😅 Üzgünüm, bu sefer tutmadı! Sen ${guessed.name} demiştin ama ${winner.name} çıktın.`;
    }
  }

  document.getElementById("resultImg").src = getImagePath(winner.img);
  document.getElementById("resultImg").alt = winner.name;
  document.getElementById("resultName").textContent = winner.name;
  document.getElementById("resultQuote").textContent = `"${winner.quote}"`;
  document.getElementById("resultDesc").textContent = winner.desc;
}

renderHome();
