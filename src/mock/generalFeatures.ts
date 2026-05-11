export interface FeatureBullet {
	label: string;
	value?: string;
	highlight?: boolean;
}

export interface FeatureCategory {
	title: string;
	subtitle?: string;
	items: FeatureBullet[];
}

export const generalFeatures: FeatureCategory[] = [
	{
		title: "Yapı",
		subtitle: "Server'ın temel yapı taşları",
		items: [
			{ label: "Level Aralığı", value: "1-105", highlight: true },
			{ label: "Server Tipi", value: "Orta Emek PvP" },
			{ label: "EXP Rate", value: "x5" },
			{ label: "Drop Rate", value: "x3" },
			{ label: "Yang Rate", value: "x4" },
			{ label: "Başlangıç Eşyaları", value: "Efsunlu", highlight: true },
			{ label: "Anti-Hile", value: "12+ yıl tecrübeli", highlight: true },
			{ label: "Açılış Tarihi", value: "15 Haziran 2026" },
		],
	},
	{
		title: "Sistem",
		subtitle: "Klasik Metin2 + server'a özel",
		items: [
			{ label: "Simya Sistemi (Ejderha Taşları)", highlight: true },
			{ label: "Kuşak Sistemi" },
			{ label: "Zihin Taşları (Silah/Zırh)" },
			{ label: "Ruh Taşı (Soul Stone)" },
			{ label: "+5 / +9 Basma" },
			{ label: "Pet Sistemi" },
			{ label: "Binek Sistemi (Atlı Görev)" },
			{ label: "Lonca Sistemi" },
			{ label: "Hızlı Ekipman (Z+NUM, 10 set)", highlight: true },
			{ label: "6* Envanter Sistemi" },
			{ label: "Otomatik Metin Avı", highlight: true },
			{ label: "Ruha Bağlama" },
		],
	},
	{
		title: "PvP",
		subtitle: "Rekabet ve savaş içeriği",
		items: [
			{ label: "Ejderha Akını (haftalık)", highlight: true },
			{ label: "Şamanın Hediyesi" },
			{ label: "Metin Avı Etkinliği" },
			{ label: "OX Etkinliği" },
			{ label: "Lonca Savaşı" },
			{ label: "İnci Topla (Sualtı)" },
			{ label: "Düello Turnuvası (1v1)" },
			{ label: "Lonca Turnuvası (5v5)", highlight: true },
			{ label: "Şeytan Kulesi Etkinliği" },
			{ label: "Boss Akını (günlük)" },
			{ label: "Razador Raid (Eternal)", highlight: true },
			{ label: "Nemere Gözlemevi (Eternal)" },
		],
	},
];

export const tanitimHeroBullets: string[] = [
	"1-105 orta emek yapısı",
	"Klasik Simya, Kuşak ve Ruh Taşı sistemleri",
	"Otomatik etkinlikler ve sezonsal döngü",
	"Server-taraflı anti-hile yazılımı",
	"Otomatik Metin Avı & Hızlı Ekipman",
	"12+ yıl yönetim tecrübesi",
];
