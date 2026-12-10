import type { ContentBlock, GuideDetails, ReviewDetails, VideoDetails } from "./types";

/**
 * Full article bodies keyed by post slug. Posts without an entry here get a placeholder body
 * (see lib/data.ts) so every card on the site opens a working detail page.
 * Örnek içeriktir — gerçek metinler Payload'dan gelecek.
 */
export type ArticleBody = {
  tags: string[];
  content: ContentBlock[];
  review?: ReviewDetails;
  guide?: GuideDetails;
  video?: VideoDetails;
};

export const articleBodies: Record<string, ArticleBody> = {
  "gta-6-grafik-karsilastirmasi": {
    tags: ["GTA 6", "Rockstar Games", "Grafik", "PS5"],
    content: [
      {
        blockType: "paragraph",
        text: "Rockstar Games, GTA 6 ile Vice City'ye yaklaşık 20 yıl sonra geri dönüyor. Yayınlanan fragmanlar ve oynanış görüntüleri, serinin teknik olarak ne kadar büyük bir sıçrama yaptığını açıkça gösteriyor. Bu yazıda GTA 6'nın grafiklerini serinin önceki oyunlarıyla ışıklandırma, karakter modelleri ve çevre detayları üzerinden karşılaştırıyoruz.",
      },
      { blockType: "heading", text: "Işıklandırma: Gün batımı artık sadece bir filtre değil" },
      {
        blockType: "paragraph",
        text: "GTA 5'te gün ışığı büyük ölçüde önceden hesaplanmış ışık haritalarıyla taklit ediliyordu. GTA 6 ise ışın izlemeli küresel aydınlatma kullanıyor gibi görünüyor: ışık sudan, camdan ve ıslak asfalttan gerçekçi biçimde yansıyor, iç mekânlara dolaylı ışık sızıyor.",
      },
      {
        blockType: "image",
        image: {
          url: "/gta-6-final-trailer.png",
          alt: "GTA 6 fragmanından gün batımında Vice City sahili",
          caption: "Son fragmandaki gün batımı sahnesi, dinamik ışığın sınırlarını zorluyor.",
        },
      },
      { blockType: "heading", text: "Karakter modelleri ve animasyonlar" },
      {
        blockType: "paragraph",
        text: "Lucia ve Jason'ın yüz animasyonları, Red Dead Redemption 2'de kullanılan teknolojinin bir adım ötesinde. Cilt dokusu, ter ve ıslaklık efektleri, saç fiziği ve kıyafet kıvrımları artık sinematik sahnelerle oynanış arasında neredeyse fark yaratmıyor.",
      },
      {
        blockType: "quote",
        text: "Vice City'yi yaşayan, nefes alan bir şehir olarak tasarladık. Her sokak köşesinin bir hikâyesi var.",
        cite: "Rockstar Games",
      },
      { blockType: "heading", text: "Seriler arası kısa karşılaştırma" },
      {
        blockType: "list",
        items: [
          "GTA Vice City (2002): Sabit ışık, düşük poligonlu karakterler, sınırlı kalabalık.",
          "GTA 4 (2008): Euphoria fizik motoru ve daha gerçekçi şehir dokusu.",
          "GTA 5 (2013): Geniş harita, dinamik hava durumu, yüksek detaylı uzak mesafe.",
          "GTA 6 (2026): Işın izleme, yoğun kalabalıklar, gerçek zamanlı yansımalar ve gelişmiş yüz animasyonları.",
        ],
      },
      {
        blockType: "callout",
        title: "Hangi donanımda oynanacak?",
        text: "GTA 6 ilk etapta PS5 ve Xbox Series X|S için çıkacak. PC sürümü için henüz tarih açıklanmadı; yüksek grafik ayarları için güçlü bir ekran kartı ve en az 16 GB RAM gerekmesi bekleniyor.",
      },
      { blockType: "heading", text: "Sonuç" },
      {
        blockType: "paragraph",
        text: "GTA 6, serinin her yeni oyununda olduğu gibi kendi döneminin teknik çıtasını yeniden belirliyor. Paylaşılan görüntüler, Vice City'nin hem görsel hem de yaşam hissi açısından bugüne kadarki en etkileyici açık dünya olabileceğini gösteriyor.",
      },
    ],
  },
  "gta-6-on-siparis": {
    tags: ["GTA 6", "Ön sipariş", "PS5", "Xbox"],
    content: [
      {
        blockType: "paragraph",
        text: "GTA 6 için ön sipariş süreci başladı. Hangi sürümün size uygun olduğunu, ön sipariş bonuslarını ve dikkat etmeniz gereken detayları bu yazıda topladık.",
      },
      { blockType: "heading", text: "Hangi sürümler var?" },
      {
        blockType: "list",
        items: [
          "Standart Sürüm: Ana oyun.",
          "Özel Sürüm: Ana oyun, oyun içi araç ve kıyafet paketi.",
          "Koleksiyoncu Sürümü: Fiziksel harita, artbook ve dijital film müziği.",
        ],
      },
      {
        blockType: "paragraph",
        text: "Ön sipariş verenler, oyunu çıkış gününden önce konsollarına indirebilecek. Böylece çıkış saatinde yükleme beklemeden oyuna başlamak mümkün olacak.",
      },
      {
        blockType: "callout",
        title: "Dikkat",
        text: "Ön sipariş bonusları satıcıya göre değişebilir. Sipariş vermeden önce mağazanın bonus listesini kontrol etmenizi öneririz.",
      },
      { blockType: "heading", text: "Depolama alanınızı hazırlayın" },
      {
        blockType: "paragraph",
        text: "GTA 6'nın kurulum boyutunun 150 GB'ı aşması bekleniyor. Konsolunuzda veya bilgisayarınızda yeterli alan olduğundan emin olun; mümkünse oyunu hızlı bir NVMe SSD'ye kurun.",
      },
    ],
  },

  "the-witcher-3-karakterleri-ve-hikayeleri": {
    tags: ["The Witcher 3", "CD Projekt Red", "RPG", "Açık dünya"],
    review: {
      score: "9.5",
      verdict:
        "Yıllar geçse de karakter yazımında çıtayı belirleyen, her yan görevi bir kısa öyküye dönüştüren bir başyapıt.",
      pros: [
        "Geralt, Ciri ve Yennefer üçgeninde güçlü, olgun karakter yazımı",
        "Ana hikâye kadar akılda kalan yan görevler",
        "Seçimlerin dünyaya ve karakterlere gerçekten yansıması",
        "Next-gen güncellemesiyle yenilenen ışık ve dokular",
      ],
      cons: [
        "Dövüş sistemi zaman zaman tekrara düşüyor",
        "Envanter ve arayüz kalabalık hissettiriyor",
      ],
      specs: [
        { label: "Geliştirici", value: "CD Projekt Red" },
        { label: "Tür", value: "Aksiyon RYO" },
        { label: "Platformlar", value: "PC, PS5, Xbox Series X|S, Switch" },
        { label: "Çıkış", value: "19 Mayıs 2015" },
        { label: "Test edilen", value: "PC (Monster Abra A7)" },
        { label: "Türkçe", value: "Altyazı" },
      ],
      breakdown: [
        { label: "Hikâye", score: 10 },
        { label: "Oynanış", score: 8.5 },
        { label: "Grafik", score: 9 },
        { label: "Ses ve müzik", score: 9.5 },
      ],
    },
    content: [
      {
        blockType: "paragraph",
        text: "The Witcher 3: Wild Hunt, çıkışının üzerinden yıllar geçmesine rağmen hâlâ en çok konuşulan rol yapma oyunlarından biri. Bunun en büyük nedeni, oyunun karakterlerine verdiği derinlik. Bu incelemede Geralt'ın etrafındaki kadroyu ve hikâyenin bu karakterler üzerinden nasıl kurulduğunu ele alıyoruz.",
      },
      { blockType: "heading", text: "Geralt: Sessiz ama derin bir ana karakter" },
      {
        blockType: "paragraph",
        text: "Geralt, ilk bakışta duygularını göstermeyen bir canavar avcısı. Ancak oyun ilerledikçe, Ciri'ye duyduğu babalık sevgisi ve Yennefer ile Triss arasındaki seçimleri, onu serinin en insani karakterlerinden biri hâline getiriyor.",
      },
      { blockType: "heading", text: "Ciri ve Yennefer" },
      {
        blockType: "paragraph",
        text: "Hikâyenin kalbinde Ciri'yi bulma çabası yatıyor. Ciri ile geçirilen bölümler, oyunun temposunu değiştirip oyuncuya farklı bir bakış açısı sunuyor. Yennefer ise hem Geralt'ın geçmişini hem de Ciri'nin geleceğini birbirine bağlayan karmaşık bir figür.",
      },
      {
        blockType: "quote",
        text: "Yan görevlerin bile ana hikâye kadar özenle yazıldığı nadir oyunlardan biri.",
      },
      { blockType: "heading", text: "Kanlı Baron: Bir yan görevin gücü" },
      {
        blockType: "paragraph",
        text: "Kanlı Baron görev zinciri, oyun tarihinin en çok konuşulan anlatılarından biri. Aile içi şiddet, pişmanlık ve kefaret gibi ağır temaları, oyuncuyu kolay bir ahlaki yargıya bırakmadan işliyor.",
      },
      { blockType: "heading", text: "Sonuç" },
      {
        blockType: "paragraph",
        text: "Dövüş mekanikleri bugün biraz eskimiş hissettirse de The Witcher 3, karakter yazımı ve dünya kurgusuyla hâlâ türünün zirvesinde. RPG sevip de oynamamış olan herkes için kaçırılmaması gereken bir deneyim.",
      },
    ],
  },
  "15-inc-mi-17-inc-gaming-laptop": {
    tags: ["Gaming laptop", "Monster Notebook", "Donanım"],
    review: {
      score: "8.9",
      verdict:
        "Masada sabit oynayana 17 inç, çantasıyla gezene 15 inç. Doğru seçim, laptopu nerede kullandığınıza bağlı.",
      pros: [
        "17 inç: geniş ekran ve daha iyi soğutma",
        "15 inç: taşınabilirlik ve daha uzun pil ömrü",
        "İki boyutta da yüksek yenileme hızlı panel seçenekleri",
      ],
      cons: ["17 inç modeller çantaya sığmakta zorlanıyor", "15 inçte klavye daha sıkışık"],
      specs: [
        { label: "Karşılaştırılan", value: "Abra A5 (15,6\") — Tulpar T7 (17,3\")" },
        { label: "Ağırlık", value: "2,1 kg — 2,7 kg" },
        { label: "Ekran", value: "144 Hz FHD — 240 Hz QHD" },
        { label: "Pil", value: "≈ 6 saat — ≈ 4,5 saat" },
      ],
      breakdown: [
        { label: "Taşınabilirlik", score: 8 },
        { label: "Ekran deneyimi", score: 9.5 },
        { label: "Soğutma", score: 9 },
        { label: "Fiyat / performans", score: 9 },
      ],
    },
    content: [
      {
        blockType: "paragraph",
        text: "Gaming laptop alırken en çok sorulan sorulardan biri ekran boyutu. 15 inç mi daha mantıklı, yoksa 17 inç mi? İki boyutu da aynı oyunlarla, aynı ayarlarla, iki hafta boyunca günlük kullanımda test ettik.",
      },
      { blockType: "heading", text: "Taşınabilirlik" },
      {
        blockType: "paragraph",
        text: "15 inç modeller, standart bir sırt çantasına rahatça sığıyor ve gün boyu taşınabiliyor. 17 inç modeller ise genellikle 2,5 kg'ın üzerinde ve daha büyük bir çanta gerektiriyor.",
      },
      { blockType: "heading", text: "Oyun deneyimi" },
      {
        blockType: "paragraph",
        text: "17 inç ekran, özellikle açık dünya ve strateji oyunlarında belirgin bir fark yaratıyor. Daha büyük gövde, daha geniş soğutma alanı demek; bu da uzun oturumlarda daha kararlı FPS anlamına geliyor.",
      },
      {
        blockType: "callout",
        title: "Kısaca",
        text: "Laptopu çoğunlukla masada kullanacaksanız 17 inç, sık sık taşıyacaksanız 15 inç tercih edin.",
      },
    ],
  },
  "bannerlord-hileleri": {
    tags: ["Bannerlord", "Mount & Blade", "Hile", "PC"],
    guide: {
      difficulty: "Kolay",
      duration: "5 dk",
      platforms: ["PC"],
      requirements: [
        "Oyunun güncel sürümü (v1.2 ve üzeri)",
        "Kayıtlı bir oyun dosyası (hile kullanmadan önce yedekleyin)",
      ],
    },
    content: [
      {
        blockType: "paragraph",
        text: "Mount & Blade II: Bannerlord'da kampanyayı hızlandırmak ya da sadece eğlenmek için hile kullanmak isteyebilirsiniz. Bu rehberde hile modunu açmaktan en kullanışlı kodlara kadar bilmeniz gereken her şeyi adım adım anlatıyoruz.",
      },
      { blockType: "heading", text: "Hile modunu açma" },
      {
        blockType: "list",
        ordered: true,
        items: [
          "Steam kütüphanesinde Bannerlord'a sağ tıklayın ve Yönet › Yerel dosyalara göz at seçeneğine gidin.",
          "Modules › Native klasöründeki engine_config.txt dosyasını açın.",
          "cheat_mode = 0 satırını cheat_mode = 1 olarak değiştirip kaydedin.",
          "Oyunu başlatın; kampanya ayarlarında Hile modu seçeneğini açın.",
        ],
      },
      { blockType: "heading", text: "Para ve kaynak hileleri" },
      {
        blockType: "paragraph",
        text: "Hile modu açıkken envanter ekranında Ctrl + Sol tık ile seçili eşyadan 5 adet, Ctrl + Shift + Sol tık ile 100 adet eklenir. Konsoldan para eklemek için Alt + ~ ile konsolu açıp campaign.add_gold_to_hero [miktar] komutunu kullanabilirsiniz.",
      },
      { blockType: "heading", text: "Ordu ve asker hileleri" },
      {
        blockType: "list",
        items: [
          "Ctrl + F4: Savaş alanındaki tüm düşman birliklerini anında yener.",
          "Ctrl + Alt + F4: Bakılan düşmanı bayıltır.",
          "Ctrl + F3: Karakterinizin canını sıfırlar (test amaçlı).",
          "Ctrl + Shift + X: Seçili birliklere 1000 tecrübe puanı ekler.",
        ],
      },
      { blockType: "heading", text: "Harita ve karakter hileleri" },
      {
        blockType: "paragraph",
        text: "Kampanya haritasında Ctrl + Alt + Sol tık ile istediğiniz noktaya anında ışınlanabilirsiniz. Karakter ekranında Ctrl + X ile seviye atlayabilir, beceri puanı ekleyebilirsiniz.",
      },
      {
        blockType: "callout",
        title: "Başarımlar kapanır",
        text: "Hile modu açık bir kayıtta Steam başarımları kazanılmaz. Başarım avcısıysanız ayrı bir kayıtla deneyin.",
      },
      { blockType: "heading", text: "Sık karşılaşılan sorunlar" },
      {
        blockType: "paragraph",
        text: "Kısayollar çalışmıyorsa klavye düzeninizin İngilizce olduğundan ve engine_config.txt dosyasının salt okunur olmadığından emin olun. Oyun güncellendikten sonra ayar sıfırlanabilir; dosyayı yeniden kontrol edin.",
      },
    ],
  },

  "pusat-business-pro-klavye": {
    tags: ["Pusat", "Klavye", "Monster Notebook", "Çevre birimleri"],
    video: {
      duration: "8:42",
      chapters: [
        { time: "0:00", label: "Giriş" },
        { time: "0:45", label: "Kutu içeriği" },
        { time: "2:10", label: "Tasarım ve malzeme kalitesi" },
        { time: "4:05", label: "Tuş hissi ve yazım testi" },
        { time: "6:20", label: "Yazılım ve kısayollar" },
        { time: "7:50", label: "Sonuç" },
      ],
    },
    content: [
      {
        blockType: "paragraph",
        text: "Pusat Business Pro Klavye'yi kutusundan çıkarıyor, gün boyu yazı ve oyun testine sokuyoruz. Sessiz tuşları, ince gövdesi ve kablosuz bağlantısıyla hem ofiste hem evde kullanılmak üzere tasarlanmış bir model.",
      },
      { blockType: "heading", text: "Videoda neler var?" },
      {
        blockType: "list",
        items: [
          "Kutu içeriği ve ilk izlenimler",
          "Tuş hissi, ses seviyesi ve yazım hızı testi",
          "Bluetooth ve 2,4 GHz bağlantı karşılaştırması",
          "Pil ömrü ve şarj süresi",
        ],
      },
      {
        blockType: "callout",
        title: "Ürün sayfası",
        text: "Pusat Business Pro Klavye'nin teknik özelliklerine ve güncel fiyatına Monster Notebook mağazasından ulaşabilirsiniz.",
      },
    ],
  },
};
