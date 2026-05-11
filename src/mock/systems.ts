export type SystemCategory =
	| "Güvenlik"
	| "Ekonomi"
	| "PvP"
	| "QoL"
	| "Sosyal";

export interface SystemItem {
	id: number;
	slug: string;
	name: string;
	shortDescription: string;
	longDescription: string;
	iconName: string;
	category: SystemCategory;
	highlight?: string;
}

export const systems: SystemItem[] = [
	// ===== KLASİK METİN2 SİSTEMLERİ =====
	{
		id: 1,
		slug: "simya-sistemi",
		name: "Simya Sistemi",
		shortDescription: "Ejderha Taşları ile karaktere bonus",
		longDescription:
			"Simya sistemi sayesinde Ejderha Taşları'nı birleştirerek karaktere ek bonus stat verirsin. 5 farklı simya yuvası (Atak, Defans, HP, SP, Kritik) ve set bonusu mantığıyla çalışır. Taşlar +0'dan +5'e basılır, başarısızlık taşı patlatır.",
		iconName: "FaFlask",
		category: "PvP",
	},
	{
		id: 2,
		slug: "kusak-sistemi",
		name: "Kuşak Sistemi",
		shortDescription: "Bel kuşağı ile özellikleri emdir",
		longDescription:
			"Kuşaklara aynı simya sistemi gibi birbirleriyle çarptırarak emiş gücü artar. Güçlü item özelliklerini kuşağa emdirerek ekstra bonus kazanılır. Başarısızlık halinde kuşaklardan biri kaybolur.",
		iconName: "FaRing",
		category: "PvP",
	},
	{
		id: 3,
		slug: "ruh-tasi",
		name: "Ruh Taşı",
		shortDescription: "İtemden taş çıkarmaya yarar",
		longDescription:
			"Başarıyla eklenmiş bir taşı kırılmadan çıkarmak için Ruh Taşı kağıdı veya düzeltme kağıdı kullanırsın. Pahalı taşları farklı itemlere taşımak için kritik bir sistem.",
		iconName: "FaScroll",
		category: "QoL",
	},
	{
		id: 4,
		slug: "zihin-taslari",
		name: "Zihin Taşları",
		shortDescription: "Silah/zırh/eldiven/ayakkabıya eklenir",
		longDescription:
			"Zihin Taşları silahlara, zırhlara, eldivenlere ve ayakkabılara eklenebilir. Sınıfa-karşı koruyucu, canavar koruyucu, kritik artırıcı, hız taşı gibi türleri vardır. Her itemde 3 zihin taşı yuvası bulunur.",
		iconName: "FaGem",
		category: "PvP",
	},
	{
		id: 5,
		slug: "tas-ekleme",
		name: "Taş Ekleme Sistemi",
		shortDescription: "Sürükle-bırak ile item güçlendir",
		longDescription:
			"Silaha eklenebilen taşlar: Kavrama Taşı, Öldürücü Darbe Taşı, Soğutma Taşı, Sınıfa Karşı Koruyan (Savaşçı/Ninja/Sura/Şaman), Canavardan Koruyan. Zırha eklenebilen: Koruma, Kurnazlık, Sihir, Yaşam, Savunma, Hız Taşı.",
		iconName: "FaCog",
		category: "PvP",
	},
	{
		id: 6,
		slug: "5-9-basma",
		name: "+5 / +9 Basma Sistemi",
		shortDescription: "Item geliştirme — risk ve ödül",
		longDescription:
			"+0'dan +9'a kadar item basma sistemi. Her seviyede başarı oranı düşer, başarısızlıkta item düşebilir. Güçlendirme Taşı, Demir Cevheri ve materyal gereksinimleri level'a göre artar.",
		iconName: "FaHammer",
		category: "PvP",
	},
	{
		id: 7,
		slug: "pet-sistemi",
		name: "Pet Sistemi",
		shortDescription: "Yanına can dostu al",
		longDescription:
			"Tilki, kurt, ejderha yavrusu gibi evcil hayvanlar ile karakter yanında pasif bonus stat kazanır. Pet'ler seviye atlar, yemek ister, özel kostümler giyer. PvE'de yardımcı, PvP'de buff sağlayıcıdır.",
		iconName: "FaPaw",
		category: "Sosyal",
	},
	{
		id: 8,
		slug: "binek-sistemi",
		name: "Binek Sistemi",
		shortDescription: "Atlı görev ile binek aç",
		longDescription:
			"21. seviyede atlı görev otomatik açılır. Eğitim Atı → Sıradan At → Savaş Atı kademeli geçiş. Savaş atı üzerinde özel saldırı becerileri kullanılır. Üst seviyelerde ejderha ve kaplan binekler de vardır.",
		iconName: "FaHorse",
		category: "Sosyal",
	},
	{
		id: 9,
		slug: "lonca-sistemi",
		name: "Lonca Sistemi",
		shortDescription: "Lonca kur, üye al, savaşa katıl",
		longDescription:
			"Lonca kurma seviyesi 30+ ve 200.000 Yang gerektirir. Lonca puanı topla, lonca depo aç, lonca arması tasarla. Haftalık Lonca Turnuvası ve Lonca Savaşı etkinliklerinde ödül kazanır.",
		iconName: "FaFlag",
		category: "Sosyal",
	},
	{
		id: 10,
		slug: "biyolog-gorevleri",
		name: "Biyolog Görevleri",
		shortDescription: "Günlük tekrar görevler",
		longDescription:
			"Biyolog NPC'sinden günlük tekrar edilebilir görev al. Belirli mob'lardan materyal topla, biyologa götür, EXP/stat sandığı kazan. Her gün farklı materyal istenir.",
		iconName: "FaFlask",
		category: "QoL",
	},
	// ===== SERVER'A ÖZEL SİSTEMLER =====
	{
		id: 11,
		slug: "hizli-ekipman",
		name: "Hızlı Ekipman Sistemi",
		shortDescription: "Z+NUM ile 10 ekipman seti değiştir",
		longDescription:
			"Savaşın ortasında duraksama şansın yok. Önceden hazırladığın 10 farklı ekipman setini Z + sayı tuşları ile saniyenin altında değiştir. PvP'de farm zırhından PvP zırhına anlık geçiş için kritik.",
		iconName: "FaBolt",
		category: "PvP",
		highlight: "Server'a özel",
	},
	{
		id: 12,
		slug: "envanter-6star",
		name: "6* Envanter Sistemi",
		shortDescription: "Standart envanterin 6 katı slot",
		longDescription:
			"Standart envanter alanının 6 katı slot kapasitesi. Sekmelerle kategorize et, item ara, fiyat etiketle. Pazar kurarken zaman kaybetme.",
		iconName: "FaBoxOpen",
		category: "QoL",
		highlight: "Server'a özel",
	},
	{
		id: 13,
		slug: "otomatik-metin-avi",
		name: "Otomatik Metin Avı",
		shortDescription: "AFK farm için Oto-Saldırı",
		longDescription:
			"Karakteri belirlenen metin taşına otomatik saldırtır. Metin yıkıldığında otomatik bir sonrakine geçer. Manuel grind'ı azaltır, AFK farm için ideal.",
		iconName: "FaRobot",
		category: "QoL",
		highlight: "Server'a özel",
	},
	{
		id: 14,
		slug: "anti-hile",
		name: "Anti-Hile Yazılımı",
		shortDescription: "Çift katmanlı koruma",
		longDescription:
			"Server taraflı + client taraflı çift katmanlı anti-hile yazılımı. Hile yapmaya kalkışan oyuncular otomatik tespit edilir ve banlanır. 12+ yıl deneyimli güvenlik altyapısı.",
		iconName: "FaShieldVirus",
		category: "Güvenlik",
		highlight: "12+ yıl",
	},
	{
		id: 15,
		slug: "guvenli-giris",
		name: "Güvenli Giriş",
		shortDescription: "2FA telefon doğrulaması",
		longDescription:
			"Son giriş yapılan adresten farklı bir adres ile giriş yapıldığında, doğrulanmış telefon numarasına onay kodu gönderilir. Hesap güvenliği için maksimum koruma.",
		iconName: "FaShieldAlt",
		category: "Güvenlik",
		highlight: "Server'a özel",
	},
	{
		id: 16,
		slug: "ruha-baglama",
		name: "Ruha Bağlama",
		shortDescription: "Değerli eşyalar ticarete kapalı",
		longDescription:
			"Değerli eşyalarını ruha bağlayarak olası kayıpları sıfıra indir. Ruha bağlı itemler silinemez, yere atılamaz, ticaret yapılamaz ve efsun özellikleri değiştirilemez.",
		iconName: "FaLock",
		category: "Güvenlik",
	},
	{
		id: 17,
		slug: "pazar-sistemi",
		name: "Gelişmiş Pazar Sistemi",
		shortDescription: "Tek karakter, 5 pazara kadar",
		longDescription:
			"Bir karakterden 5 adete kadar özel başlıklı pazar oluştur. Ticaret kayıtlarını görüntüle, pazar fiyatları arası karşılaştırma yap. Piyasayı takipte kal.",
		iconName: "FaStore",
		category: "Ekonomi",
		highlight: "Server'a özel",
	},
	{
		id: 18,
		slug: "won-sistemi",
		name: "Won Para Birimi",
		shortDescription: "Üst seviye ticaret için",
		longDescription:
			"Yang'ın yetersiz kaldığı yüksek değerli ticaretlerde Won para birimi kullanılır. 1 Won = 1.5T Yang dönüşüm oranı. Envanterden istediğin zaman dönüştürebilirsin.",
		iconName: "FaCoins",
		category: "Ekonomi",
		highlight: "Server'a özel",
	},
];
