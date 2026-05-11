export type ItemCategory =
	| "Silah"
	| "Zırh"
	| "Başlık"
	| "Kalkan"
	| "Bilezik"
	| "Küpe"
	| "Ayakkabı";

export type ItemClass = "Savaşçı" | "Ninja" | "Sura" | "Şaman";

export type ItemEnhancement = "+0" | "+5" | "+9";
export type ItemRarity = "Normal" | "Master" | "Mythic" | "Eternal";

export interface ItemStat {
	label: string;
	value: string;
}

export interface ItemItem {
	id: number;
	name: string;
	category: ItemCategory;
	subcategory?: string;
	classRestriction?: ItemClass[];
	imageSrc: string;
	enhancement: ItemEnhancement;
	rarity: ItemRarity;
	stats: ItemStat[];
	description: string;
}

export const items: ItemItem[] = [
	// ===== KILIÇLAR (Savaşçı / Sura) =====
	{
		id: 101,
		name: "Bambu Kılıç",
		category: "Silah",
		subcategory: "Kılıç",
		classRestriction: ["Savaşçı", "Sura"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+0",
		rarity: "Normal",
		stats: [
			{ label: "Saldırı", value: "8-12" },
			{ label: "Level", value: "1+" },
		],
		description: "Yeni başlayanlar için klasik bambu kılıç. Köy NPC'sinden alınır.",
	},
	{
		id: 102,
		name: "Geniş Kılıç",
		category: "Silah",
		subcategory: "Kılıç",
		classRestriction: ["Savaşçı", "Sura"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Saldırı", value: "40-65" },
			{ label: "Level", value: "20+" },
		],
		description: "Orta menzilli savaş kılıcı. Joa ovası seviyesi için ideal.",
	},
	{
		id: 103,
		name: "Muharebe Kılıç",
		category: "Silah",
		subcategory: "Kılıç",
		classRestriction: ["Savaşçı", "Sura"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Saldırı", value: "120-180" },
			{ label: "Saldırı Hızı", value: "+5" },
			{ label: "Level", value: "55+" },
		],
		description: "Klasik dövüş kılıcı. Şeytan Kulesi farmları için ideal.",
	},
	{
		id: 104,
		name: "Yarımay Kılıç",
		category: "Silah",
		subcategory: "Kılıç",
		classRestriction: ["Savaşçı", "Sura"],
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Saldırı", value: "280-340" },
			{ label: "Yarı İnsanlara", value: "+15" },
			{ label: "Level", value: "75+" },
		],
		description: "Dolunay altında dövülmüş kılıç. Yüksek seviye PvP için.",
	},
	{
		id: 105,
		name: "Hortlak Dişi Kılıç",
		category: "Silah",
		subcategory: "Kılıç",
		classRestriction: ["Savaşçı", "Sura"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Saldırı", value: "450-540" },
			{ label: "Karanlığa", value: "+20" },
			{ label: "Kritik", value: "+12%" },
			{ label: "Level", value: "95+" },
		],
		description: "Hortlak dişinden dövülmüş efsanevi kılıç. Eternal seviye.",
	},
	// ===== PALALAR (Sura) =====
	{
		id: 110,
		name: "Keskin Pala",
		category: "Silah",
		subcategory: "Pala",
		classRestriction: ["Sura"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+0",
		rarity: "Normal",
		stats: [
			{ label: "Saldırı", value: "55-85" },
			{ label: "Level", value: "30+" },
		],
		description: "Sura sınıfı için başlangıç çift elli pala.",
	},
	{
		id: 111,
		name: "Öldürücü Pala",
		category: "Silah",
		subcategory: "Pala",
		classRestriction: ["Sura"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Saldırı", value: "180-230" },
			{ label: "Delici", value: "+8%" },
			{ label: "Level", value: "55+" },
		],
		description: "Ağır darbeli orta seviye sura pala.",
	},
	{
		id: 112,
		name: "Şeytani Pala",
		category: "Silah",
		subcategory: "Pala",
		classRestriction: ["Sura"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Saldırı", value: "420-520" },
			{ label: "Karanlığa", value: "+25" },
			{ label: "Kritik", value: "+18%" },
			{ label: "Level", value: "90+" },
		],
		description: "Karanlık güçlerle bezenmiş eternal sura pala.",
	},
	// ===== BIÇAKLAR (Ninja) =====
	{
		id: 120,
		name: "Hançer",
		category: "Silah",
		subcategory: "Bıçak",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+0",
		rarity: "Normal",
		stats: [
			{ label: "Saldırı", value: "10-15" },
			{ label: "Saldırı Hızı", value: "+5" },
			{ label: "Level", value: "1+" },
		],
		description: "Klasik ninja başlangıç hançeri.",
	},
	{
		id: 121,
		name: "Çakram",
		category: "Silah",
		subcategory: "Bıçak",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Saldırı", value: "160-210" },
			{ label: "Saldırı Hızı", value: "+12" },
			{ label: "Level", value: "55+" },
		],
		description: "Hızlı dönen ölümcül çakram bıçaklar.",
	},
	{
		id: 122,
		name: "Ejderha Bıçağı",
		category: "Silah",
		subcategory: "Bıçak",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Saldırı", value: "290-350" },
			{ label: "Saldırı Hızı", value: "+18" },
			{ label: "Level", value: "80+" },
		],
		description: "Ejderha dişinden dövülmüş çift bıçak. Yüksek seviye ninja.",
	},
	{
		id: 123,
		name: "Ruhsuz Bıçak",
		category: "Silah",
		subcategory: "Bıçak",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Saldırı", value: "440-520" },
			{ label: "Zehirleme", value: "+15%" },
			{ label: "Kritik", value: "+15%" },
			{ label: "Level", value: "95+" },
		],
		description: "Sahibinin ruhunu kemiren karanlık eternal bıçak.",
	},
	// ===== YAYLAR (Ninja) =====
	{
		id: 130,
		name: "Uzun Yay",
		category: "Silah",
		subcategory: "Yay",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Saldırı", value: "30-50" },
			{ label: "Menzil", value: "+10%" },
			{ label: "Level", value: "15+" },
		],
		description: "Klasik orta menzilli yay.",
	},
	{
		id: 131,
		name: "Sarı Ejderha Yayı",
		category: "Silah",
		subcategory: "Yay",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Saldırı", value: "280-340" },
			{ label: "Menzil", value: "+18%" },
			{ label: "Level", value: "75+" },
		],
		description: "Altın boynuz uçlu efsanevi uzun menzilli yay.",
	},
	// ===== ÇANLAR (Şaman) =====
	{
		id: 140,
		name: "Bakır Çan",
		category: "Silah",
		subcategory: "Çan",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+0",
		rarity: "Normal",
		stats: [
			{ label: "Büyü Saldırı", value: "15-25" },
			{ label: "Level", value: "1+" },
		],
		description: "Şaman sınıfı için başlangıç çan.",
	},
	{
		id: 141,
		name: "Cennet ve Dünya Çanı",
		category: "Silah",
		subcategory: "Çan",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Büyü Saldırı", value: "260-320" },
			{ label: "Büyü Hızı", value: "+15" },
			{ label: "Level", value: "80+" },
		],
		description: "Şamanın el çanı. İyileştirme büyülerini güçlendirir.",
	},
	{
		id: 142,
		name: "Ejder Çenesi Çanı",
		category: "Silah",
		subcategory: "Çan",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Büyü Saldırı", value: "420-510" },
			{ label: "Büyü Hızı", value: "+22" },
			{ label: "Kritik", value: "+15%" },
			{ label: "Level", value: "95+" },
		],
		description: "Ejder çenesinden yapılmış eternal şaman çanı.",
	},
	// ===== YELPAZELER (Şaman) =====
	{
		id: 150,
		name: "Yelpaze",
		category: "Silah",
		subcategory: "Yelpaze",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+0",
		rarity: "Normal",
		stats: [
			{ label: "Büyü Saldırı", value: "12-20" },
			{ label: "Level", value: "1+" },
		],
		description: "Saldırı şamanları için klasik başlangıç yelpazesi.",
	},
	{
		id: 151,
		name: "Siyah Kaplan Yelpazesi",
		category: "Silah",
		subcategory: "Yelpaze",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Büyü Saldırı", value: "410-490" },
			{ label: "Büyü Hızı", value: "+20" },
			{ label: "Kritik", value: "+15%" },
			{ label: "Level", value: "90+" },
		],
		description: "Siyah kaplan derisi süslemeli eternal yelpaze.",
	},
	// ===== ZIRHLAR — SAVAŞÇI =====
	{
		id: 200,
		name: "Keşiş Plaka Zırh",
		category: "Zırh",
		classRestriction: ["Savaşçı"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Savunma", value: "80-120" },
			{ label: "Max HP", value: "+500" },
			{ label: "Level", value: "15+" },
		],
		description: "Klasik keşiş plaka zırhı. Düşük seviye savaşçılar için.",
	},
	{
		id: 201,
		name: "Aslan Plaka Zırh",
		category: "Zırh",
		classRestriction: ["Savaşçı"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Savunma", value: "240-310" },
			{ label: "Max HP", value: "+1500" },
			{ label: "Tüm Savunma", value: "+12" },
			{ label: "Level", value: "55+" },
		],
		description: "Aslan motifli plaka zırh. Orta seviye savaşçı.",
	},
	{
		id: 202,
		name: "Ejderha Tanrısı Zırh",
		category: "Zırh",
		classRestriction: ["Savaşçı"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "420-510" },
			{ label: "Max HP", value: "+2400" },
			{ label: "Yarı İnsanlara", value: "+15" },
			{ label: "Level", value: "95+" },
		],
		description: "Savaşçı sınıfının en üst seviye eternal zırhı.",
	},
	// ===== ZIRHLAR — NİNJA =====
	{
		id: 210,
		name: "Ninja Takımı",
		category: "Zırh",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Savunma", value: "70-110" },
			{ label: "Hareket Hızı", value: "+10" },
			{ label: "Level", value: "20+" },
		],
		description: "Hafif ve çevik ninja takımı.",
	},
	{
		id: 211,
		name: "Genç Ejderha Takımı",
		category: "Zırh",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Savunma", value: "300-380" },
			{ label: "Max HP", value: "+1800" },
			{ label: "Hareket Hızı", value: "+25" },
			{ label: "Level", value: "75+" },
		],
		description: "Genç ejderha pulu süslemeli ninja zırhı.",
	},
	{
		id: 212,
		name: "Öldürücü Rüzgar Takımı",
		category: "Zırh",
		classRestriction: ["Ninja"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "380-470" },
			{ label: "Max HP", value: "+2200" },
			{ label: "Hareket Hızı", value: "+35" },
			{ label: "Kaçınma", value: "+15%" },
			{ label: "Level", value: "95+" },
		],
		description: "Ninja sınıfının eternal seviye zırhı.",
	},
	// ===== ZIRHLAR — SURA =====
	{
		id: 220,
		name: "Büyücü Plaka Zırh",
		category: "Zırh",
		classRestriction: ["Sura"],
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Savunma", value: "85-120" },
			{ label: "Max HP", value: "+550" },
			{ label: "Level", value: "20+" },
		],
		description: "Büyücü sura için orta seviye plaka zırh.",
	},
	{
		id: 221,
		name: "Kara Büyü Zırh",
		category: "Zırh",
		classRestriction: ["Sura"],
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "400-490" },
			{ label: "Max HP", value: "+2300" },
			{ label: "Büyüye Karşı", value: "+22" },
			{ label: "Karanlığa", value: "+18" },
			{ label: "Level", value: "95+" },
		],
		description: "Kara büyü ile bezenmiş eternal sura zırhı.",
	},
	// ===== ZIRHLAR — ŞAMAN =====
	{
		id: 230,
		name: "Sevgi Elbisesi",
		category: "Zırh",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Savunma", value: "60-90" },
			{ label: "Max SP", value: "+200" },
			{ label: "Level", value: "20+" },
		],
		description: "Pembe ve narin şaman elbisesi.",
	},
	{
		id: 231,
		name: "Manevi Elbise",
		category: "Zırh",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Savunma", value: "280-360" },
			{ label: "Max SP", value: "+900" },
			{ label: "Büyü Hızı", value: "+18" },
			{ label: "Level", value: "75+" },
		],
		description: "Maneviyat dolu yüksek seviye şaman elbisesi.",
	},
	{
		id: 232,
		name: "Soylu Kadın Elbisesi",
		category: "Zırh",
		classRestriction: ["Şaman"],
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "360-440" },
			{ label: "Max SP", value: "+1200" },
			{ label: "Büyü Hızı", value: "+25" },
			{ label: "Büyüye Karşı", value: "+25" },
			{ label: "Level", value: "95+" },
		],
		description: "Eternal seviye soylu şaman elbisesi.",
	},
	// ===== BAŞLIKLAR =====
	{
		id: 300,
		name: "Çelik Kapşon",
		category: "Başlık",
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+5",
		rarity: "Normal",
		stats: [
			{ label: "Savunma", value: "+45" },
			{ label: "Level", value: "20+" },
		],
		description: "Klasik metal başlık.",
	},
	{
		id: 301,
		name: "Ejderha Şapkası",
		category: "Başlık",
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "+160" },
			{ label: "Max HP", value: "+800" },
			{ label: "Ejderhalara", value: "+12" },
			{ label: "Level", value: "90+" },
		],
		description: "Ejderha tepelikli eternal başlık.",
	},
	// ===== KALKAN =====
	{
		id: 400,
		name: "Şahin Kalkanı",
		category: "Kalkan",
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Savunma", value: "+120" },
			{ label: "Bloklama", value: "+8%" },
			{ label: "Level", value: "50+" },
		],
		description: "Kalkan Parçası 25x, Güçlendirme Taşı ve Won ile birleştirilir.",
	},
	{
		id: 401,
		name: "Ejderha Pulu Kalkan",
		category: "Kalkan",
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Savunma", value: "+280" },
			{ label: "Bloklama", value: "+18%" },
			{ label: "Ejderhalara", value: "+15" },
			{ label: "Level", value: "90+" },
		],
		description: "Eternal seviye nihai kalkan.",
	},
	// ===== BİLEZİK =====
	{
		id: 500,
		name: "Beyaz Altın Bilezik",
		category: "Bilezik",
		imageSrc: "/assets/antler-warrior.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Saldırı Değeri", value: "+30" },
			{ label: "Tüm Savunma", value: "+8" },
			{ label: "Level", value: "60+" },
		],
		description: "Kırmızı Tüy Kalem, Şeytan Kulağı, Ejder Pençesi ve Won ile yapılır.",
	},
	{
		id: 501,
		name: "Cennetin Gözü Bilezik",
		category: "Bilezik",
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Saldırı Değeri", value: "+55" },
			{ label: "Kritik", value: "+10%" },
			{ label: "Tüm Savunma", value: "+15" },
			{ label: "Level", value: "85+" },
		],
		description: "Tanrıların gözünden ilham alan bileklik.",
	},
	// ===== KÜPE =====
	{
		id: 600,
		name: "Abanoz Küpe",
		category: "Küpe",
		imageSrc: "/assets/four-classes.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Max HP", value: "+400" },
			{ label: "Büyüye Karşı", value: "+10" },
			{ label: "Level", value: "60+" },
		],
		description: "Değerli Zümrüt, Kırmızı Tüy Kalem, Kral Vobanın Kalbi ile yapılır.",
	},
	{
		id: 601,
		name: "Cennetin Gözü Küpe",
		category: "Küpe",
		imageSrc: "/assets/female-warrior.jpg",
		enhancement: "+9",
		rarity: "Mythic",
		stats: [
			{ label: "Max HP", value: "+800" },
			{ label: "Büyüye Karşı", value: "+18" },
			{ label: "Kritik", value: "+8%" },
			{ label: "Level", value: "85+" },
		],
		description: "Cennetin gözüyle uyumlu mistik küpe.",
	},
	// ===== AYAKKABI =====
	{
		id: 700,
		name: "Mest Eden Ayakkabı",
		category: "Ayakkabı",
		imageSrc: "/assets/hero-throne.jpg",
		enhancement: "+9",
		rarity: "Master",
		stats: [
			{ label: "Hareket Hızı", value: "+25" },
			{ label: "Kaçınma", value: "+8%" },
			{ label: "Level", value: "60+" },
		],
		description: "İnci materyali ile yapılır. Hız bonusu yüksek.",
	},
	{
		id: 701,
		name: "Ateş Kuşu Çizmesi",
		category: "Ayakkabı",
		imageSrc: "/assets/dragon-warrior.jpg",
		enhancement: "+9",
		rarity: "Eternal",
		stats: [
			{ label: "Hareket Hızı", value: "+65" },
			{ label: "Kaçınma", value: "+22%" },
			{ label: "Max HP", value: "+600" },
			{ label: "Level", value: "90+" },
		],
		description: "Eternal seviye ateş kuşu çizmesi.",
	},
];

export const itemCategoryDescriptions: Record<ItemCategory, string> = {
	Silah:
		"Sınıfa göre kılıç, bıçak, yay, çan, yelpaze ve pala. Klasik Metin2 silah serisi.",
	Zırh:
		"Sınıf-spesifik zırh setleri. +0 / +5 / +9 basma standardı, Normal'den Eternal'a 4 rarity.",
	Başlık:
		"Defans ve özel bonuslarla karakter başlığı. Sınıf-bağımsız.",
	Kalkan:
		"Pala ve kılıç savaşçıları için. Kalkan Parçası + Güçlendirme Taşı ile.",
	Bilezik:
		"Saldırı odaklı aksesuar. Kırmızı Tüy Kalem materyali ile üretilir.",
	Küpe:
		"Max HP ve büyü dayanıklılığı sağlar. Mücevher materyallidir.",
	Ayakkabı:
		"Hareket hızı ve kaçınma odaklı. İnci ile üretilir.",
};
