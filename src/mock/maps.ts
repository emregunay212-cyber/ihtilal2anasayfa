export type MapTier = "Kolay" | "Orta" | "Zor" | "Efsanevi";

export interface MapItem {
	id: number;
	slug: string;
	name: string;
	levelRange: string;
	tier: MapTier;
	description: string;
	imageSrc: string;
	bosses: string[];
	commonMobs: string[];
	drops: string[];
}

export const maps: MapItem[] = [
	{
		id: 1,
		slug: "yeni-baslayan-koyu",
		name: "Yeni Başlayan Köyü",
		levelRange: "1-10",
		tier: "Kolay",
		description:
			"Yolculuğunun başladığı köy. Temel görevlerin ve eğitim NPC'lerinin bulunduğu güvenli başlangıç bölgesi. Üç krallık (Shinsoo, Chunjo, Jinno) için ayrı başlangıç köyleri vardır.",
		imageSrc: "/assets/four-classes.jpg",
		bosses: [],
		commonMobs: ["Yarasa", "Tilki", "Domuz"],
		drops: ["Bakır Para", "Yang", "Bambu Kılıç"],
	},
	{
		id: 2,
		slug: "joan-ovasi",
		name: "Joan Ovası ve Çevresi",
		levelRange: "10-25",
		tier: "Kolay",
		description:
			"İlk PvE bölgesi. Orcların ve eşkıyaların kol gezdiği geniş ova. Metin Taşı avı için ilk durak.",
		imageSrc: "/assets/four-classes.jpg",
		bosses: ["Tay Reisi"],
		commonMobs: ["Ork Savaşçı", "Eşkıya", "Vahşi Domuz"],
		drops: ["Metin Suyu", "Yiyecek", "Bakır Hançer"],
	},
	{
		id: 3,
		slug: "buyuk-cin-ovasi",
		name: "Büyük Çin Ovası",
		levelRange: "25-40",
		tier: "Kolay",
		description:
			"Boğa boynuzlularının ve maymun kabilelerinin yaşadığı orta seviye PvE alanı. Maymun Zindanı girişi burada bulunur.",
		imageSrc: "/assets/female-warrior.jpg",
		bosses: ["Maymun Reisi"],
		commonMobs: ["Maymun Savaşçı", "Çevik Maymun", "Boğa Boynuzlu"],
		drops: ["Beyaz Maymun Ayakkabısı", "Mavi Maymun Eldiveni", "Ruh Hapı"],
	},
	{
		id: 4,
		slug: "maymun-zindani",
		name: "Maymun Zindanı",
		levelRange: "30-50",
		tier: "Orta",
		description:
			"Üç zorluk seviyesi (kolay/orta/zor) ile sınanan klasik zindan. Maymun Kralı sonunda yer alır. Grup veya solo girilebilir.",
		imageSrc: "/assets/dragon-warrior.jpg",
		bosses: ["Maymun Kralı"],
		commonMobs: ["Maymun Hırsız", "Maymun Avcı", "Beyaz Maymun"],
		drops: ["Maymun Eldiveni", "Maymun Tacı", "Altın Maymun Sopası"],
	},
	{
		id: 5,
		slug: "kizil-orman",
		name: "Kızıl Orman",
		levelRange: "40-60",
		tier: "Orta",
		description:
			"Şeytani ruhların ve kanlı sülüklerin gezindiği lanetli orman. Şeytan Kulesi girişinin ana çevresi.",
		imageSrc: "/assets/antler-warrior.jpg",
		bosses: ["Kanlı Sülük Lordu"],
		commonMobs: ["Kanlı Sülük", "Ruh Tüketici", "Kızıl Hayalet"],
		drops: ["Ruh Taşı", "Kanlı Hançer", "Kızıl Pelerin"],
	},
	{
		id: 6,
		slug: "seytan-kulesi",
		name: "Şeytan Kulesi",
		levelRange: "40-70",
		tier: "Orta",
		description:
			"8 katlı klasik zindan. Her katta farklı yaratıklar ve katın sonunda kat boss'u. 9. kat efsanevi son boss. Işınlanma Yüzüğü veya Hwang Tapınağı'ndan ulaşılır.",
		imageSrc: "/assets/dragon-warrior.jpg",
		bosses: ["Kat 3 Boss", "Kat 5 Boss", "Kat 9 Boss"],
		commonMobs: ["Şeytan Savaşçı", "Kanatlı Şeytan", "Şeytan Bekçi"],
		drops: ["Şeytan Pelerini", "Şeytan Eldiveni", "Şeytan Kalkanı"],
	},
	{
		id: 7,
		slug: "seytan-katakombu",
		name: "Şeytan Katakombu",
		levelRange: "60-85",
		tier: "Zor",
		description:
			"Ruh Kristali anahtarları monsterdan alıp Kud Heykeli'ne sürükle. 2. katta grup gereklidir. 6. ve 7. katlarda level 91 boss'lar bulunur.",
		imageSrc: "/assets/four-classes.jpg",
		bosses: ["Kud", "Beran-Setaou"],
		commonMobs: ["Lanetli Ruh", "Karanlık Cariye", "Hayalet Şövalye"],
		drops: ["Ruh Kristali Anahtarı", "Karanlık Çelik", "Cariye Pelerin"],
	},
	{
		id: 8,
		slug: "surgun-magarasi",
		name: "Sürgün Mağarası",
		levelRange: "70-90",
		tier: "Zor",
		description:
			"Sürgün edilmiş yaratıkların yuvası. Level 90 mini-boss farm noktası. Lonca toplu farm için tercih edilen alan.",
		imageSrc: "/assets/hero-throne.jpg",
		bosses: ["Sürgün Lordu", "Erebos Avcısı"],
		commonMobs: ["Sürgün Savaşçı", "Lanetli Yaratık", "Kanlı Maymun"],
		drops: ["Sürgün Sandığı", "Ejderha Markası", "Kanlı Pelerin"],
	},
	{
		id: 9,
		slug: "mavi-ejderha-odasi",
		name: "Mavi Ejderha Odası",
		levelRange: "80-95",
		tier: "Zor",
		description:
			"Mavi Ejderha'nın yuvası. Lonca raid'leri için ideal. Mavi pul ve eternal stat taşları drop eder.",
		imageSrc: "/assets/hero-throne.jpg",
		bosses: ["Mavi Ejderha"],
		commonMobs: ["Ejderha Yavrusu", "Buz Goblini", "Mavi Bekçi"],
		drops: ["Mavi Pul", "Ejderha Tırnağı", "Mavi Stat Taşı"],
	},
	{
		id: 10,
		slug: "kirmizi-ejderha-kalesi",
		name: "Kırmızı Ejderha Kalesi (Razador)",
		levelRange: "85-100",
		tier: "Efsanevi",
		description:
			"Karanlığın efendisi Razador'un sığınağı. Lonca-bazlı raid gerektirir. Server'ın en prestijli boss'u, kırmızı zırh seti drop eder.",
		imageSrc: "/assets/female-warrior.jpg",
		bosses: ["Razador"],
		commonMobs: ["Kanlı Şövalye", "Alev Bekçi", "Karanlık Ruh"],
		drops: ["Razador Tacı", "Kanlı Pelerin", "Kırmızı Pul"],
	},
	{
		id: 11,
		slug: "nemere-gozlemevi",
		name: "Nemere Gözlemevi",
		levelRange: "90-105",
		tier: "Efsanevi",
		description:
			"Buz şamanı Nemere'nin gözlemevi. Donmuş zirve haritası, 7 aşamalı boss savaşı. Yüksek seviye PvE içeriği — Nemere Anahtarı ile girilir.",
		imageSrc: "/assets/antler-warrior.jpg",
		bosses: ["Nemere"],
		commonMobs: ["Buz Şamanı", "Donmuş Ruh", "Yeti Bekçi"],
		drops: ["Nemere Anahtarı", "Buz Cevheri", "Eternal Stat Taşı"],
	},
];
