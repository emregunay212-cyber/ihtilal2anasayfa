export type EnhancementCategory =
	| "HP/SP"
	| "Defans"
	| "Stat"
	| "Hız & Combat"
	| "Spesyal";

export interface EnhancementStatItem {
	category: EnhancementCategory;
	name: string;
	baseValue: string;
	rareValue?: string;
	epicValue?: string;
}

export const enhancementStats: EnhancementStatItem[] = [
	{
		category: "HP/SP",
		name: "Maks HP",
		baseValue: "1000",
		rareValue: "1500",
		epicValue: "2000",
	},
	{
		category: "HP/SP",
		name: "Maks SP",
		baseValue: "300",
		rareValue: "400",
		epicValue: "500",
	},
	{
		category: "Defans",
		name: "Kılıç Savunması",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Defans",
		name: "Çiftel Savunması",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Defans",
		name: "Bıçak Savunması",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Defans",
		name: "Oka Karşı Dayanıklılık",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Defans",
		name: "Yelpaze Savunması",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Defans",
		name: "Çan Savunması",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Stat",
		name: "Güç (STR)",
		baseValue: "6",
		rareValue: "9",
		epicValue: "12",
	},
	{
		category: "Stat",
		name: "Zeka (INT)",
		baseValue: "6",
		rareValue: "9",
		epicValue: "12",
	},
	{
		category: "Stat",
		name: "Canlılık (VIT)",
		baseValue: "6",
		rareValue: "9",
		epicValue: "12",
	},
	{
		category: "Stat",
		name: "Çeviklik (DEX)",
		baseValue: "6",
		rareValue: "9",
		epicValue: "12",
	},
	{
		category: "Hız & Combat",
		name: "HP Üretimi",
		baseValue: "15",
		rareValue: "22",
		epicValue: "30",
	},
	{
		category: "Hız & Combat",
		name: "SP Üretimi",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Hız & Combat",
		name: "Delici Vuruş Şansı",
		baseValue: "5",
		rareValue: "7",
		epicValue: "10",
	},
	{
		category: "Hız & Combat",
		name: "Kritik Vuruş Şansı",
		baseValue: "5",
		rareValue: "7",
		epicValue: "10",
	},
	{
		category: "Hız & Combat",
		name: "Saldırı Hızı",
		baseValue: "5",
		rareValue: "7",
		epicValue: "10",
	},
	{
		category: "Hız & Combat",
		name: "Hareket Hızı",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Hız & Combat",
		name: "Büyü Hızı",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Hız & Combat",
		name: "Büyüye Karşı Dayanıklılık",
		baseValue: "10",
		rareValue: "15",
		epicValue: "20",
	},
	{
		category: "Spesyal",
		name: "Sersemletme Şansı",
		baseValue: "4",
		rareValue: "6",
		epicValue: "8",
	},
	{
		category: "Spesyal",
		name: "Zehirleme Değişimi",
		baseValue: "4",
		rareValue: "6",
		epicValue: "8",
	},
	{
		category: "Spesyal",
		name: "Yavaşlatma Şansı",
		baseValue: "4",
		rareValue: "6",
		epicValue: "8",
	},
	{
		category: "Spesyal",
		name: "Yarı İnsanlara Karşı Güç",
		baseValue: "5",
		rareValue: "7",
		epicValue: "10",
	},
];

export const enhancementCategoryOrder: EnhancementCategory[] = [
	"HP/SP",
	"Defans",
	"Stat",
	"Hız & Combat",
	"Spesyal",
];
