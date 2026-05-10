export type VideoCategory = "Tanıtım" | "Oynanış" | "Rehber" | "PvP";

export interface VideoItem {
	id: number;
	title: string;
	category: VideoCategory;
	duration: string; // "5:24"
	thumbnail: string; // /assets/* path
	url: string;
}

export const videoCategories: VideoCategory[] = [
	"Tanıtım",
	"Oynanış",
	"Rehber",
	"PvP",
];

export const videos: VideoItem[] = [
	{
		id: 1,
		title: "İhtilal2 Resmi Tanıtım Videosu",
		category: "Tanıtım",
		duration: "3:42",
		thumbnail: "/assets/hero-throne.jpg",
		url: "#",
	},
	{
		id: 2,
		title: "Yeni Sezon Tanıtımı",
		category: "Tanıtım",
		duration: "2:15",
		thumbnail: "/assets/dragon-warrior.jpg",
		url: "#",
	},
	{
		id: 3,
		title: "Kara Ejder Boss — Tam Oynanış",
		category: "Oynanış",
		duration: "8:54",
		thumbnail: "/assets/antler-warrior.jpg",
		url: "#",
	},
	{
		id: 4,
		title: "Sıfırdan 105 Lvl Hızlı Rehber",
		category: "Rehber",
		duration: "12:30",
		thumbnail: "/assets/four-classes.jpg",
		url: "#",
	},
	{
		id: 5,
		title: "PvP Turnuvası — Final Maçı",
		category: "PvP",
		duration: "6:18",
		thumbnail: "/assets/female-warrior.jpg",
		url: "#",
	},
	{
		id: 6,
		title: "Lonca Savaşı Highlights",
		category: "PvP",
		duration: "4:47",
		thumbnail: "/assets/ihtilal-marketplace.jpg",
		url: "#",
	},
];
