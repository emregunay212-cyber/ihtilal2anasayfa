export interface NewsItem {
	id: number;
	title: string;
	excerpt: string;
	date: string; // ISO date
	category: "Duyuru" | "Açılış" | "Etkinlik" | "Bakım";
	url: string;
}

export const news: NewsItem[] = [
	{
		id: 1,
		title: "15 Haziran 2026 — Kapılar Açılıyor",
		excerpt:
			"Pazartesi 20:00'da resmi açılışımızı yapıyoruz. Sıfırdan dengeli ekonomi, 1-105 orta emek yapısı ve haftalık etkinliklerle seni bekliyoruz.",
		date: "2026-05-10",
		category: "Açılış",
		url: "#",
	},
	{
		id: 2,
		title: "Modern PvP Sistemi — Lycan, Simya, Kuşak Yok",
		excerpt:
			"İhtilal2'de saf yetenek konuşur. Modernize edilmiş hasar formülleri, dengeli sınıflar ve sade itemleştirme ile eski usul PvP geri döndü.",
		date: "2026-05-08",
		category: "Duyuru",
		url: "#",
	},
	{
		id: 3,
		title: "Tek Kat Zindanlar — Yeni Yapı",
		excerpt:
			"Şeytan Kulesi, Catacomb, Nemere ve Razador artık tek kat olarak modernize edildi. Zamanını değil, gücünü sınayan zindanlar geliyor.",
		date: "2026-05-05",
		category: "Duyuru",
		url: "#",
	},
	{
		id: 4,
		title: "Pre-Register Açıldı — Hesabını Şimdi Oluştur",
		excerpt:
			"Açılış öncesi kayıt yaptır, isim rezervasyonu yap ve sıralamada öncelikli yerini al. Kayıt tamamen ücretsiz.",
		date: "2026-05-03",
		category: "Açılış",
		url: "#",
	},
	{
		id: 5,
		title: "İlk Hafta Etkinlik Programı",
		excerpt:
			"Açılışın ilk haftasında her gün özel etkinlikler: çift EXP saatleri, ilk lvl 100 ödülü, ilk lonca yarışması ve lansman turnuvası.",
		date: "2026-04-30",
		category: "Etkinlik",
		url: "#",
	},
];
