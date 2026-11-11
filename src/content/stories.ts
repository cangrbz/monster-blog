import { images } from "./images";
import type { Story } from "./types";

export const topStories: Story[] = [
  {
    category: "Haber",
    image: "/gta-6-preorder.png",
    title: "GTA 6 Ön Siparişinizi Unutmayın!",
    date: "12 Haziran 2025",
    readTime: "4 dk okuma",
    href: "/haber/gta-6-on-siparis",
  },
  {
    category: "Rehber",
    image: "/bannerlord-cheats.png",
    title: "Bannerlord Hileleri (Güncel)",
    date: "8 Haziran 2025",
    readTime: "6 dk okuma",
    href: "/rehber/bannerlord-hileleri",
  },
  {
    category: "Haber",
    image: "/gta-6-final-trailer.png",
    title: "GTA 6 Son Fragman Yayınlandı! İşte Dikkat Çeken Detaylar",
    date: "29 Mayıs 2025",
    readTime: "5 dk okuma",
    href: "/haber/gta-6-son-fragman",
  },
  {
    category: "Teknoloji",
    image: "/gaming-laptop-15-vs-17.png",
    title: "15 inç mi 17 inç Gaming Laptop mu Daha Kullanışlı?",
    date: "21 Mayıs 2025",
    readTime: "7 dk okuma",
    href: "/teknoloji/15-inc-mi-17-inc-mi",
  },
];

export const latest: Story[] = [
  {
    category: "Haber",
    image: images.abstract,
    title: "Yeni Fortnite 2026 Sızıntısı Canavarların Dönüşünü Gösteriyor",
    date: "28 Mart 2026",
    excerpt:
      "Yeni sezon yaklaşıyor ve ilk detaylar bugüne kadarki en büyük harita güncellemelerinden birine işaret ediyor.",
  },
  {
    category: "Haber",
    image: images.controller,
    title: "Microsoft ve PlayStation: Hangi Konsol Sürümü Kazanıyor?",
    date: "27 Mart 2026",
    excerpt:
      "Güncel nesil konsolların performans, görsel kalite ve özelliklerini karşılaştırıyoruz.",
  },
  {
    category: "Donanım",
    image: images.console,
    title: "PS5 Sistem Güncellemesi Disk Kurulum Hatasını Düzeltiyor",
    date: "26 Mart 2026",
    excerpt:
      "Sony'nin yeni yazılımı fiziksel oyunları etkileyen can sıkıcı kurulum sorununu çözüyor.",
  },
  {
    category: "İnceleme",
    image: images.arcade,
    title: "Fortnite 01.21: Sızdırılan Kostümler, Eşyalar ve Yükleme Ekranları",
    date: "25 Mart 2026",
    excerpt: "Yeni kozmetiklerden gizli ödüllere, haftanın güncellemesinde keşfedilen her şey.",
  },
  {
    category: "Haber",
    image: images.neon,
    title: "Cyberpunk 2077 Oyuncularının Kaçınması Gereken İki Kritik Açık",
    date: "23 Mart 2026",
    excerpt:
      "Topluluk raporu, yeni yama öncesinde her oyuncunun kontrol etmesi gereken iki ayarı gösteriyor.",
  },
  {
    category: "Dosya",
    image: images.waves,
    title: "Özel: Yeni Nesil Oyunlar Hikâye Anlatımını Nasıl Değiştiriyor?",
    date: "21 Mart 2026",
    excerpt:
      "Yaratıcı ekip, oyuncu seçimlerinin modern maceraların yapısını nasıl değiştirdiğini anlatıyor.",
  },
  {
    category: "Rehber",
    image: images.green,
    title: "CS:GO’daki En Etkili Silahlar ve Kullanım Taktikleri",
    date: "19 Mart 2026",
    excerpt:
      "Rekabetçi maçlarda fark yaratan silahları, ekonomi yönetimini ve kullanım senaryolarını inceliyoruz.",
  },
  {
    category: "Dosya",
    image: images.arcade,
    title: "1990’lardan Günümüze Need for Speed Serisinin Yolculuğu",
    date: "17 Mart 2026",
    excerpt:
      "Sokak yarışlarından açık dünyaya uzanan serinin unutulmaz oyunları ve dönüm noktaları.",
  },
  {
    category: "Liste",
    image: images.red,
    title: "Tüm Zamanların En İyi 10 Gangster Oyunu",
    date: "15 Mart 2026",
    excerpt:
      "Suç dünyasını etkileyici hikâyeler ve unutulmaz karakterlerle ekrana taşıyan yapımları sıraladık.",
  },
  {
    category: "Rehber",
    image: images.mouse,
    title: "Profesyonellerin Crosshair Ayarlarıyla CS:GO’da Başarıyı Yakalayın",
    date: "13 Mart 2026",
    excerpt:
      "Nişan alma performansınızı geliştirecek crosshair ayarlarını ve profesyonel oyuncu tercihlerini keşfedin.",
  },
  {
    category: "Dosya",
    image: images.portal,
    title: "Geçmişten Günümüze Assassin’s Creed Serisi",
    date: "11 Mart 2026",
    excerpt:
      "Altaïr’den günümüze uzanan serinin tarihsel dönemlerini, kahramanlarını ve değişen oynanışını inceliyoruz.",
  },
  {
    category: "Liste",
    image: images.blue,
    title: "Mutlaka Oynamanız Gereken En Etkileyici Hikâyeli Oyunlar",
    date: "9 Mart 2026",
    excerpt:
      "Finalinden sonra bile aklınızdan çıkmayacak güçlü anlatılara sahip oyunları bir araya getirdik.",
  },
];

/** Editörün seçtikleri — sidebar list beside the reviews. Dummy content. */
export const editors: Story[] = [
  {
    category: "Haber",
    image: "/gta-6-preorder.png",
    title: "Fortnite Takım Lideri Mağazaya Geri Dönüyor",
    href: "/haber/fortnite-takim-lideri-magazaya-donuyor",
  },
  {
    category: "Rehber",
    image: "/bannerlord-cheats.png",
    title: "İnceleme: Mutlaka Oynanması Gereken 10 Co-op Oyunu",
    href: "/rehber/mutlaka-oynanmasi-gereken-10-co-op-oyunu",
  },
  {
    category: "Haber",
    image: "/gta-6-final-trailer.png",
    title: "Oyun Sesleri Neden Her Zamankinden Daha Önemli?",
    href: "/haber/oyun-sesleri-neden-onemli",
  },
  {
    category: "Liste",
    image: images.neon,
    title: "Yılın En İyi Bağımsız Oyunları: Editör Listesi",
    href: "/liste/yilin-en-iyi-bagimsiz-oyunlari",
  },
  {
    category: "Dosya",
    image: images.particles,
    title: "Remaster Furyası: Eski Oyunlar Neden Geri Dönüyor?",
    href: "/dosya/remaster-furyasi",
  },
  {
    category: "Teknoloji",
    image: images.console,
    title: "Bulut Oyunculuğu 2026'da Nereye Gidiyor?",
    href: "/teknoloji/bulut-oyunculugu-2026",
  },
];

/** Rehberler: the first item is the large lead card, the next 4 fill the 2×2 grid. Dummy content. */
export const guides: Story[] = [
  {
    category: "Rehber",
    image: images.arcade,
    title: "Oblivion Remastered DLC Rehberi: Leyawiin ve Arena'nın Gizli Köşeleri",
    date: "15 Ekim 2026",
    href: "/rehber/oblivion-remastered-dlc-leyawiin-arena",
    excerpt:
      "Yeni genişleme paketiyle açılan bölgeleri, gizli görevleri ve Arena'daki zorlu karşılaşmaları adım adım ele alıyoruz. Ekipmanınızı hazırlamadan yola çıkmayın.",
  },
  {
    category: "Rehber",
    image: images.abstract,
    title: "Minecraft Earth Kapanıyor: Dünyanızı Kaybetmeden Yapmanız Gerekenler",
    date: "12 Ekim 2026",
    href: "/rehber/minecraft-earth-kapaniyor",
  },
  {
    category: "Rehber",
    image: images.bunny,
    title: "Rainbow Six Siege Invitational: Yeni Başlayanlar İçin Operatör Rehberi",
    date: "10 Ekim 2026",
    href: "/rehber/rainbow-six-siege-operator-rehberi",
  },
  {
    category: "Rehber",
    image: images.blue,
    title: "Call of Duty Warzone: Dörtlü Takımda Rekor Kıran Stratejiler",
    date: "8 Ekim 2026",
    href: "/rehber/warzone-dortlu-takim-stratejileri",
  },
  {
    category: "Rehber",
    image: images.room,
    title: "Nintendo Konsollarındaki En İyi 10 Savaş Oyunu: Sıralı Rehber",
    date: "5 Ekim 2026",
    href: "/rehber/nintendo-en-iyi-10-savas-oyunu",
  },
];

/** İnceleme yazıları — newest first; shown 4 at a time with "load more". Dummy excerpts/scores. */
export const reviews: Story[] = [
  {
    category: "Oyun",
    image: "/reviews/witcher-3-karakterleri.webp",
    title: "The Witcher 3 Karakterleri ve Hikâyeleri",
    date: "9 Kasım 2026",
    href: "/inceleme/the-witcher-3-karakterleri-ve-hikayeleri",
    score: "9.5",
    excerpt:
      "Geralt, Yennefer, Ciri, Vesemir ve Triss: Vahşi Av'ın unutulmaz kadrosunu, aralarındaki bağları ve hikâyeye yön veren kararları anlatıyoruz.",
  },
  {
    category: "Ürün",
    image: "/reviews/laptop-prize-fps.webp",
    title: "Laptop Prize Takılınca FPS Neden Yükselir?",
    date: "6 Kasım 2026",
    href: "/inceleme/laptop-prize-takilinca-fps-neden-yukselir",
    excerpt:
      "Pil modunda 30 FPS, prizde 144 FPS: güç profillerinin, GPU watt sınırlarının ve işlemci frekanslarının oyun performansını nasıl değiştirdiğini test ettik.",
  },
  {
    category: "Ürün",
    image: "/reviews/gaming-laptop-ram.webp",
    title: "Gaming Laptop İçin Kaç GB RAM Yeterli?",
    date: "30 Ekim 2026",
    href: "/inceleme/gaming-laptop-kac-gb-ram",
    score: "72%",
    excerpt:
      "16 GB mı, 32 GB mı? Güncel oyunlarda, yayın açıkken ve arka planda tarayıcıyla çalışırken bellek kullanımını ölçtük; ihtiyacınıza göre net bir öneri sunuyoruz.",
  },
  {
    category: "Ürün",
    image: "/reviews/gaming-laptop-sarj.webp",
    title: "Gaming Laptop Sürekli Şarjda Kullanılabilir mi?",
    date: "23 Ekim 2026",
    href: "/inceleme/gaming-laptop-surekli-sarjda",
    excerpt:
      "Sürekli prizde kalmak pili yıpratır mı? Şarj limiti ayarlarını, sıcaklığın etkisini ve pil sağlığını uzun süre korumanın pratik yollarını anlatıyoruz.",
  },
  {
    category: "Ürün",
    image: "/review-laptop-size.png",
    title: "15 inç mi 17 inç Gaming Laptop mu Daha Kullanışlı?",
    date: "14 Ekim 2026",
    href: "/inceleme/15-inc-mi-17-inc-gaming-laptop",
    score: "8.9",
    excerpt:
      "Taşınabilirlik ile ekran deneyimi arasında doğru dengeyi bulmak için iki boyutu performans, ağırlık ve pil ömrü açısından karşılaştırdık.",
  },
  {
    category: "Oyun",
    image: "/gta-6-final-trailer.png",
    title: "GTA 6 Fragman İncelemesi: Vice City'de Neler Değişiyor?",
    date: "2 Ekim 2026",
    href: "/inceleme/gta-6-fragman-incelemesi",
    score: "9.2",
    excerpt:
      "Son fragmandaki her kareyi inceledik: harita boyutu, karakterler ve oynanışa dair ipuçları tek yazıda.",
  },
  {
    category: "Oyun",
    image: "/bannerlord-cheats.png",
    title: "Mount & Blade II: Bannerlord Güncellemesi Oyunu Nasıl Değiştirdi?",
    date: "27 Eylül 2026",
    href: "/inceleme/bannerlord-guncellemesi",
    score: "8.1",
    excerpt:
      "Yeni kuşatma mekanikleri, diplomasi sistemi ve performans iyileştirmelerini yüzlerce saatlik deneyimle değerlendirdik.",
  },
  {
    category: "Oyun",
    image: "/review-steam-error.png",
    title: "Steam Assertion Error Hatası Nedir?",
    date: "26 Ağustos 2026",
    href: "/inceleme/steam-assertion-error",
    excerpt:
      "Hatanın en yaygın nedenlerini ve birkaç dakikada uygulayabileceğiniz çözüm yollarını sırayla anlatıyoruz.",
  },
  {
    category: "Teknoloji",
    image: "/review-pc-speed.png",
    title: "En Güncel Bilgisayar Hızlandırma Yöntemleri",
    date: "8 Ağustos 2026",
    href: "/inceleme/bilgisayar-hizlandirma-yontemleri",
    excerpt:
      "Başlangıç programlarından sürücü ayarlarına kadar, oyun performansını artıran ücretsiz yöntemleri derledik.",
  },
  {
    category: "Teknoloji",
    image: images.controller,
    title: "Kablosuz Oyun Kumandaları: Gecikme Testi Sonuçları",
    date: "1 Ağustos 2026",
    href: "/inceleme/kablosuz-kumanda-gecikme-testi",
    score: "64%",
    excerpt:
      "Popüler kumandaları Bluetooth ve 2.4 GHz bağlantıda ölçtük; rekabetçi oyunlar için hangisinin yeterli olduğunu açıklıyoruz.",
  },
  {
    category: "Oyun",
    image: images.neon,
    title: "Cyberpunk 2077: Phantom Liberty Bugün Hâlâ Oynanır mı?",
    date: "24 Temmuz 2026",
    href: "/inceleme/cyberpunk-2077-phantom-liberty",
    score: "8.7",
    excerpt:
      "Son yamalarla birlikte genişleme paketinin hikâyesini, performansını ve yeni yetenek ağacını yeniden değerlendirdik.",
  },
];

export const trendingTopics = [
  "CS:GO’daki En Etkili Silahlar",
  "1990’lardan Günümüze Need for Speed",
  "Tüm Zamanların En İyi 10 Gangster Oyunu",
  "Profesyonellerin Crosshair Ayarlarıyla CS: GO’da Başarıyı Yakalayın",
  "Geçmişten Günümüze Assassin’s Creed Serisi",
  "Mutlaka Oynamanız Gereken En Etkileyici Hikayeye Sahip Oyunlar",
  "The Witcher 3’e Başlayacakların Bilmesi Gereken 10 Şey",
  "FPS Oyunu Nedir? En Çok Oynanan FPS Oyunları Nelerdir?",
];
