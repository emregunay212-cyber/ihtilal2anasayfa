export type QuestType = "Ana" | "Yan" | "Günlük" | "Yeni Seri";

export interface QuestItem {
	level: number;
	name: string;
	target: string;
	reward: string;
	type: QuestType;
}

export interface QuestLevelGroup {
	range: string;
	quests: QuestItem[];
}

export const questGroups: QuestLevelGroup[] = [
	{
		range: "Lv 1-15 · Başlangıç",
		quests: [
			{
				level: 1,
				name: "Köyün İlk Görevi",
				target: "Köy başlangıç görevini al",
				reward: "Bambu Kılıç +0, 1000 Yang",
				type: "Ana",
			},
			{
				level: 5,
				name: "Eğitmenin Sınavı",
				target: "10 adet Yarasa öldür",
				reward: "EXP, Yang, Yiyecek",
				type: "Ana",
			},
			{
				level: 10,
				name: "Sayfa Görevi (Parşömen)",
				target: "Sayfa 1'i NPC'den al ve takip et",
				reward: "Şeytan Atlasi, EXP",
				type: "Yan",
			},
			{
				level: 12,
				name: "Joa Ovası'na Açıl",
				target: "Joan ovasına geç ve Ork Reisi'ni öldür",
				reward: "Bakır Hançer +0, Yang",
				type: "Ana",
			},
		],
	},
	{
		range: "Lv 21 · At Görevi",
		quests: [
			{
				level: 21,
				name: "Atlı Görev (Sıralı) — 1. Aşama",
				target: "Eğitmen ile konuş, ahıra git",
				reward: "Eğitim Atı çağırma",
				type: "Ana",
			},
			{
				level: 25,
				name: "At Yarışı",
				target: "Belirlenen kontrol noktalarını süreyle geç",
				reward: "Sıradan At",
				type: "Ana",
			},
			{
				level: 30,
				name: "Savaş Atı Görevi",
				target: "50 ork savaşçısını at üzerinde öldür",
				reward: "Savaş Atı",
				type: "Ana",
			},
		],
	},
	{
		range: "Lv 31-60 · Orta Seviye",
		quests: [
			{
				level: 32,
				name: "Biyolog'un İlk Talebi",
				target: "20 adet Boğa Boynuzlu öldür ve boynuz topla",
				reward: "Biyolog Hediye Sandığı, EXP",
				type: "Günlük",
			},
			{
				level: 40,
				name: "Maymun Zindanı (Kolay)",
				target: "Maymun Reisi'ni öldür",
				reward: "Maymun Eldiveni, EXP",
				type: "Ana",
			},
			{
				level: 45,
				name: "Sayfa Görevi 5",
				target: "5. parşömen görevini tamamla",
				reward: "Stat Taşı, Yang",
				type: "Yan",
			},
			{
				level: 50,
				name: "Şeytan Kulesi Girişi",
				target: "Hwang Tapınağı'na ulaş, kuleye gir",
				reward: "Işınlanma Yüzüğü +5",
				type: "Ana",
			},
			{
				level: 55,
				name: "Kanlı Sülük Avı",
				target: "100 adet Kanlı Sülük öldür",
				reward: "Kanlı Hançer +0, Ruh Taşı",
				type: "Yan",
			},
		],
	},
	{
		range: "Lv 61-85 · İleri Seviye",
		quests: [
			{
				level: 61,
				name: "Şeytan Kulesi 5. Kat",
				target: "5. kat boss'u öldür",
				reward: "Şeytan Pelerini, Ejderha Markası",
				type: "Ana",
			},
			{
				level: 65,
				name: "Biyolog'un İkinci Talebi",
				target: "50 adet Şeytan Savaşçı'dan kanat topla",
				reward: "Stat Sandığı, EXP Bonus",
				type: "Günlük",
			},
			{
				level: 70,
				name: "Şeytan Katakombu Açılışı",
				target: "Ruh Kristali Anahtarı'nı Kud Heykeli'ne sürükle",
				reward: "Karanlık Çelik, Won",
				type: "Ana",
			},
			{
				level: 75,
				name: "Maymun Zindanı (Zor)",
				target: "Zor mod Maymun Kralı'nı solo öldür",
				reward: "Altın Maymun Sopası, EXP",
				type: "Yan",
			},
			{
				level: 80,
				name: "Sürgün Mağarası Girişi",
				target: "Sürgün Lordu'nu öldür",
				reward: "Sürgün Sandığı, Ejderha Markası",
				type: "Ana",
			},
			{
				level: 85,
				name: "Şeytan Kulesi 9. Kat (Final)",
				target: "9. kat boss'u öldür",
				reward: "Şeytan Kalkanı +5, Won",
				type: "Ana",
			},
		],
	},
	{
		range: "Lv 86-105 · Eternal Seviye",
		quests: [
			{
				level: 86,
				name: "Beran-Setaou Avı",
				target: "Şeytan Katakombu 6. katta boss'u öldür",
				reward: "Ejderha Markası 50x, EXP",
				type: "Ana",
			},
			{
				level: 90,
				name: "Mavi Ejderha Odası",
				target: "Mavi Ejderha'yı lonca ile öldür",
				reward: "Mavi Pul, Mavi Stat Taşı",
				type: "Yeni Seri",
			},
			{
				level: 95,
				name: "Kırmızı Ejderha Kalesi (Razador)",
				target: "Razador'u lonca ile yen",
				reward: "Razador Tacı, Kırmızı Pul",
				type: "Yeni Seri",
			},
			{
				level: 100,
				name: "Nemere Gözlemevi",
				target: "Nemere Anahtarı ile Nemere'yi yen",
				reward: "Eternal Stat Taşı, Buz Cevheri 50x",
				type: "Yeni Seri",
			},
			{
				level: 105,
				name: "Hatıra Görevi (Final)",
				target: "Tüm ana görevleri tamamlamış olarak imparatordan ödülünü al",
				reward: "Eternal Pelerin, [HATIRA] Tagı",
				type: "Yeni Seri",
			},
		],
	},
];

export const questNotes = [
	"At Görevi 21. seviyede otomatik açılır. Tamamlamadan binek alamazsın.",
	"Biyolog görevleri günlük tekrarlanır — her gün stat sandığı ve EXP bonus verir.",
	"Sayfa (Parşömen) görevleri NPC'lerden alınır — uzun süreli yan görev zinciri.",
	"Şeytan Kulesi seri görevleri 9 kat tamamlandığında özel pelerin verir.",
	"Yeni Seri görevler (lvl 90+) lonca/grup gerektirir.",
];
