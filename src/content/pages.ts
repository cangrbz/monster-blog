import type { Page } from "./types";

/**
 * Payload `pages` collection.
 * ÖNEMLİ: Yasal metinler ÖRNEKTİR, yalnızca tasarım için yazıldı. Yayına çıkmadan önce
 * hukuk ekibinin hazırladığı metinlerle değiştirilmelidir. Köşeli parantezler doldurulacak alanlardır.
 */
export const pages: Page[] = [
  {
    slug: "kvkk",
    title: "KVKK Aydınlatma Metni",
    kicker: "Yasal",
    template: "legal",
    updatedAt: "2026-11-01",
    intro:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, Monster Blog'u ziyaret ettiğinizde kişisel verilerinizin nasıl işlendiğini aşağıda açıklıyoruz.",
    content: [
      { blockType: "heading", text: "Veri sorumlusu" },
      {
        blockType: "paragraph",
        text: "Kişisel verileriniz, veri sorumlusu sıfatıyla [Şirket unvanı] (\"Şirket\") tarafından, aşağıda açıklanan kapsamda işlenmektedir. Adres: [Şirket adresi].",
      },
      { blockType: "heading", text: "İşlenen kişisel veriler" },
      {
        blockType: "list",
        items: [
          "Kimlik ve iletişim bilgileri: ad, soyad, e-posta adresi (bülten aboneliği ve iletişim formu).",
          "İşlem güvenliği bilgileri: IP adresi, tarayıcı ve cihaz bilgileri, ziyaret kayıtları.",
          "Pazarlama bilgileri: bülten tercihleri, çerezler aracılığıyla toplanan kullanım verileri.",
        ],
      },
      { blockType: "heading", text: "İşleme amaçları" },
      {
        blockType: "list",
        items: [
          "Bülten gönderimi ve abonelik yönetimi,",
          "İletişim formu üzerinden gelen taleplerin yanıtlanması,",
          "Site güvenliğinin sağlanması ve teknik sorunların giderilmesi,",
          "Ziyaret istatistiklerinin oluşturulması ve içeriklerin iyileştirilmesi.",
        ],
      },
      { blockType: "heading", text: "Toplama yöntemi ve hukuki sebep" },
      {
        blockType: "paragraph",
        text: "Kişisel verileriniz; site üzerindeki formlar ve çerezler aracılığıyla elektronik ortamda toplanır. Veriler, KVKK'nın 5. maddesinde belirtilen açık rıza, sözleşmenin ifası, hukuki yükümlülük ve meşru menfaat hukuki sebeplerine dayanılarak işlenir.",
      },
      { blockType: "heading", text: "Verilerin aktarılması" },
      {
        blockType: "paragraph",
        text: "Kişisel verileriniz; e-posta gönderim, barındırma ve analiz hizmeti aldığımız tedarikçilere, yalnızca yukarıdaki amaçlarla sınırlı olarak ve gerekli güvenlik önlemleri alınarak aktarılabilir. [Yurt dışı aktarım varsa burada belirtilmelidir.]",
      },
      { blockType: "heading", text: "Haklarınız" },
      {
        blockType: "paragraph",
        text: "KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya silinmesini isteme, işlemenin kısıtlanmasını talep etme ve zarara uğramanız hâlinde tazminat isteme haklarına sahipsiniz.",
      },
      { blockType: "heading", text: "Başvuru" },
      {
        blockType: "callout",
        title: "Başvuru adresi",
        text: "Haklarınızı kullanmak için taleplerinizi [kvkk@alanadi.com] adresine e-posta ile ya da [Şirket adresi] adresine yazılı olarak iletebilirsiniz. Başvurular en geç 30 gün içinde yanıtlanır.",
      },
    ],
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez Politikası",
    kicker: "Yasal",
    template: "legal",
    updatedAt: "2026-11-01",
    intro:
      "Monster Blog, size daha iyi bir deneyim sunmak için çerezler kullanır. Bu sayfada hangi çerezleri neden kullandığımızı ve onları nasıl yönetebileceğinizi bulabilirsiniz.",
    content: [
      { blockType: "heading", text: "Çerez nedir?" },
      {
        blockType: "paragraph",
        text: "Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Siteyi bir sonraki ziyaretinizde tanımamızı ve tercihlerinizi hatırlamamızı sağlar.",
      },
      { blockType: "heading", text: "Kullandığımız çerezler" },
      {
        blockType: "list",
        items: [
          "Zorunlu çerezler: Sitenin çalışması için gereklidir; örneğin tema tercihiniz (açık/koyu).",
          "Analiz çerezleri: Hangi sayfaların ne kadar ziyaret edildiğini anonim olarak ölçer.",
          "Pazarlama çerezleri: Size ilgi alanlarınıza uygun reklam ve kampanyalar göstermek için kullanılır.",
        ],
      },
      { blockType: "heading", text: "Çerezleri nasıl yönetebilirsiniz?" },
      {
        blockType: "paragraph",
        text: "Zorunlu olmayan çerezleri çerez tercih panelinden dilediğiniz zaman kapatabilirsiniz. Ayrıca tarayıcınızın ayarlarından çerezleri silebilir ya da engelleyebilirsiniz; bu durumda sitenin bazı özellikleri düzgün çalışmayabilir.",
      },
      { blockType: "heading", text: "Üçüncü taraf çerezler" },
      {
        blockType: "paragraph",
        text: "Sitemizde [analiz ve reklam sağlayıcılarının adları] gibi üçüncü tarafların çerezleri bulunabilir. Bu çerezler ilgili sağlayıcıların gizlilik politikalarına tabidir.",
      },
    ],
  },
  {
    slug: "kullanim-kosullari",
    title: "Kullanım Koşulları",
    kicker: "Yasal",
    template: "legal",
    updatedAt: "2026-11-01",
    intro: "Monster Blog'u kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.",
    content: [
      { blockType: "heading", text: "İçeriklerin kullanımı" },
      {
        blockType: "paragraph",
        text: "Sitedeki yazı, görsel ve videoların tüm hakları [Şirket unvanı]'na veya ilgili hak sahiplerine aittir. İçerikler, kaynak gösterilmeden ve izin alınmadan kopyalanamaz, çoğaltılamaz.",
      },
      { blockType: "heading", text: "Sorumluluğun sınırlandırılması" },
      {
        blockType: "paragraph",
        text: "Sitedeki bilgiler genel bilgilendirme amaçlıdır. Fiyat, kampanya ve teknik özellikler önceden haber verilmeksizin değişebilir.",
      },
      { blockType: "heading", text: "Bağlantılar" },
      {
        blockType: "paragraph",
        text: "Sitede üçüncü taraf sitelere bağlantılar bulunabilir. Bu sitelerin içeriğinden ve gizlilik uygulamalarından Monster Blog sorumlu değildir.",
      },
      { blockType: "heading", text: "Değişiklikler" },
      {
        blockType: "paragraph",
        text: "Bu koşullar zaman zaman güncellenebilir. Güncel metin her zaman bu sayfada yayımlanır.",
      },
    ],
  },
  {
    slug: "hakkimizda",
    title: "Hakkımızda",
    kicker: "Monster Blog",
    template: "about",
    updatedAt: "2026-11-01",
    intro: "Gürültüden uzak, gerçek oyun kültürü.",
    content: [
      {
        blockType: "paragraph",
        text: "Monster Blog, Monster Notebook'un oyun ve teknoloji yayın platformu. Oyun haberlerini, incelemeleri, rehberleri ve e-spor gündemini oyuncuların gözünden, sade ve dürüst bir dille anlatıyoruz.",
      },
      { blockType: "heading", text: "Ne yapıyoruz?" },
      {
        blockType: "list",
        items: [
          "Oyun dünyasındaki gelişmeleri hızlı ve doğrulanmış şekilde aktarıyoruz.",
          "Oyunları ve donanımları gerçekten oynayarak, test ederek inceliyoruz.",
          "Yeni başlayanlardan profesyonellere herkes için rehberler hazırlıyoruz.",
          "Türkiye ve dünya e-spor sahnesini yakından takip ediyoruz.",
        ],
      },
      { blockType: "heading", text: "İnceleme ilkelerimiz" },
      {
        blockType: "paragraph",
        text: "Puanlarımızı kimseyle pazarlık etmeyiz. Sponsorlu içerikler her zaman açıkça \"Sponsorlu\" olarak işaretlenir. Monster ürünlerini incelediğimizde de aynı ölçütleri uygularız.",
      },
      {
        blockType: "quote",
        text: "Oyun bizim için bir hobi değil, bir kültür.",
        cite: "Monster Blog ekibi",
      },
    ],
  },
  {
    slug: "iletisim",
    title: "İletişim",
    kicker: "Bize yazın",
    template: "contact",
    updatedAt: "2026-11-01",
    intro:
      "Haber ipucu, iş birliği teklifi ya da sadece bir merhaba… Formu doldurun, en kısa sürede dönelim.",
    content: [],
  },
];
