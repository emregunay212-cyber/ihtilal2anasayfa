export type EventType = "PvP" | "Boss" | "Lonca" | "Toplu" | "Sezon" | "Quest";

export interface ScheduledEventItem {
	id: number;
	name: string;
	schedule: string;
	description: string;
	reward: string;
	type: EventType;
	iconName: string;
	minLevel?: number;
	duration?: string;
	season?: string;
}

export const scheduledEvents: ScheduledEventItem[] = [
	// ===== KLASİK METİN2 ETKİNLİKLERİ =====
	{
		id: 1,
		name: "Ejderha Akını",
		schedule: "Hergün 20:00 ve 22:00",
		description:
			"Klasik haftalık etkinlik — Ejderha Akını sırasında 3 krallıkta da rastgele ejderha boss'ları belirlenen haritalarda doğar. En çok hasar veren oyuncu/lonca ödülü kazanır.",
		reward: "Ejderha Markası, EXP Bonus, Won",
		type: "Boss",
		iconName: "FaDragon",
		minLevel: 50,
		duration: "30 dk",
	},
	{
		id: 2,
		name: "Şamanın Hediyesi",
		schedule: "Hergün 19:00",
		description:
			"Şaman NPC'si rastgele bir oyuncuya hediye verir. Hediyeyi alan oyuncu kısa süreliğine EXP ve drop bonusu kazanır. Yan etkinlik — sürpriz drop.",
		reward: "EXP +50%, Drop +25% (10 dk)",
		type: "Toplu",
		iconName: "FaGift",
		duration: "10 dk buff",
	},
	{
		id: 3,
		name: "Metin Avı Etkinliği",
		schedule: "Pzt-Cum 21:00",
		description:
			"Belirlenen 1 saat içinde metin taşı kıran oyuncular sıralanır. En çok metin kıran ilk 10 oyuncu özel sandık kazanır. EXP/Yang/drop bonusu her metinde aktiftir.",
		reward: "Metin Sandığı, EXP Bonus, Won",
		type: "Toplu",
		iconName: "FaHammer",
		duration: "60 dk",
	},
	{
		id: 4,
		name: "OX Etkinliği",
		schedule: "Pazartesi 21:00, Perşembe 21:00",
		description:
			"Klasik OX yarışması. NPC'lerin sorduğu doğru/yanlış sorularına göre yanlış cevap veren elenir. Son kalan oyuncu büyük ödülü kazanır.",
		reward: "[BİLGE] Tagı, Won, EXP",
		type: "PvP",
		iconName: "FaQuestionCircle",
		minLevel: 30,
		duration: "30 dk",
	},
	{
		id: 5,
		name: "Lonca Savaşı",
		schedule: "Cumartesi 22:00, Pazar 22:00",
		description:
			"Loncalar arası açık alan savaşı. Bayrak ele geçirme veya öldürme bazlı puanlama. En çok puan toplayan lonca [LİDER] tagını ve büyük EXP/won ödülünü kazanır.",
		reward: "[LİDER] Tagı, EXP, Lonca Won",
		type: "Lonca",
		iconName: "FaShieldAlt",
		minLevel: 50,
		duration: "60 dk",
	},
	{
		id: 6,
		name: "İnci Topla",
		schedule: "Çar 20:00, Cmt 20:00",
		description:
			"Sualtı haritasında İnci Topla etkinliği. Belirli sürede en çok inci toplayan oyuncu/grup ödül kazanır. Soluk borusu envanterde olmalı.",
		reward: "İnci 100x, Ayakkabı Materyali",
		type: "Toplu",
		iconName: "FaCircle",
		duration: "20 dk",
	},
	{
		id: 7,
		name: "Sandalye Kapmaca",
		schedule: "Pazar 19:30",
		description:
			"Klasik sandalye kapmaca — Müzik durduğunda sandalyeyi kapan oyuncu kalır. Eğlenceli yan etkinlik. Son kalan oyuncu özel ödül kazanır.",
		reward: "Eğlence Sandığı, Pelerin",
		type: "Toplu",
		iconName: "FaChair",
		duration: "15 dk",
	},
	{
		id: 8,
		name: "Saklambaç",
		schedule: "Pazar 20:30",
		description:
			"GM'in sakladığı NPC'yi bul. İlk bulan oyuncu büyük ödülün sahibi olur. Tüm haritada gezinmen gerekebilir.",
		reward: "Won, EXP, GM Hediyesi",
		type: "Quest",
		iconName: "FaSearch",
		duration: "20 dk",
	},
	{
		id: 9,
		name: "Düello Turnuvası",
		schedule: "Pzt-Cum 21:00",
		description:
			"Bireysel 1v1 turnuva. Eleme usulü, tek kalma şekli. Son kalan oyuncu [KRAL] tagı ve EXP/Won ödülü kazanır.",
		reward: "[KRAL] Tagı, EXP, Won",
		type: "PvP",
		iconName: "FaTrophy",
		minLevel: 50,
		duration: "30 dk",
	},
	{
		id: 10,
		name: "Lonca Turnuvası",
		schedule: "Cumartesi 21:30",
		description:
			"Loncalar arasında 5v5 turnuva. Kura ile eşleştirilir, eleme usulü ilerler. Şampiyon lonca özel ödüller kazanır.",
		reward: "[ŞAMPIYON] Tagı, Lonca Won",
		type: "Lonca",
		iconName: "FaCrown",
		minLevel: 70,
		duration: "90 dk",
	},
	{
		id: 11,
		name: "Şeytan Kulesi Etkinliği",
		schedule: "Salı 20:00",
		description:
			"Şeytan Kulesi'nin tüm katları açık. EXP ve drop oranları 2 katına çıkar. Lonca toplu farm için ideal.",
		reward: "EXP x2, Drop x2",
		type: "Boss",
		iconName: "FaDungeon",
		minLevel: 40,
		duration: "120 dk",
	},
	{
		id: 12,
		name: "Boss Akını",
		schedule: "Hergün 18:00 ve 23:00",
		description:
			"Tüm krallıklarda rastgele boss yaratıklar belirlenen haritalarda doğar. Boss'u öldüren oyuncuya kişisel drop garantisi.",
		reward: "Boss Sandığı, Drop Garantisi",
		type: "Boss",
		iconName: "FaSkull",
		minLevel: 30,
		duration: "30 dk",
	},
	// ===== SEZONSAL ETKİNLİKLER =====
	{
		id: 13,
		name: "Yılbaşı Etkinliği",
		schedule: "Aralık - Ocak",
		description:
			"Karlı haritalar, yılbaşı paketleri, özel boss'lar. Yılbaşı sandıklarından sınırlı kostüm ve pelerinler çıkar.",
		reward: "Yılbaşı Sandığı, Karlı Kostüm",
		type: "Sezon",
		iconName: "FaSnowflake",
		season: "Aralık-Ocak",
		duration: "1 ay",
	},
	{
		id: 14,
		name: "Ramazan Etkinliği",
		schedule: "Ramazan ayı boyunca",
		description:
			"Ramazan ayına özel iftar etkinlikleri, paketler ve sandıklar. Server'a özgü tematik içerik.",
		reward: "Ramazan Sandığı, Bonus EXP",
		type: "Sezon",
		iconName: "FaMoon",
		season: "Ramazan",
		duration: "1 ay",
	},
	{
		id: 15,
		name: "Yaz Festivali",
		schedule: "Haziran - Ağustos",
		description:
			"Plaj haritası, sualtı içerikleri ve yaz kostümleri. Karpuz ve dondurma item'ları.",
		reward: "Plaj Sandığı, Yaz Kostümü",
		type: "Sezon",
		iconName: "FaSun",
		season: "Haziran-Ağustos",
		duration: "3 ay",
	},
];
