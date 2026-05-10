export interface EventItem {
	day:
		| "Pazartesi"
		| "Salı"
		| "Çarşamba"
		| "Perşembe"
		| "Cuma"
		| "Cumartesi"
		| "Pazar";
	time: string; // "21:00"
	name: string;
	type: "PvP" | "Boss" | "Toplu" | "Lonca";
}

export const events: EventItem[] = [
	{ day: "Pazartesi", time: "21:00", name: "1v1 Arena Turnuvası", type: "PvP" },
	{ day: "Salı", time: "20:00", name: "Kara Ejder Boss Akını", type: "Boss" },
	{
		day: "Çarşamba",
		time: "21:00",
		name: "3v3 Lonca Karşılaşması",
		type: "Lonca",
	},
	{
		day: "Perşembe",
		time: "20:30",
		name: "Toplu EXP Etkinliği",
		type: "Toplu",
	},
	{
		day: "Cuma",
		time: "21:00",
		name: "Cehennem Şövalyesi Akını",
		type: "Boss",
	},
	{
		day: "Cumartesi",
		time: "21:00",
		name: "Bayrak Yakalama — Lonca Savaşı",
		type: "Lonca",
	},
	{
		day: "Pazar",
		time: "20:00",
		name: "Krallık Savaşı (Kingdom War)",
		type: "PvP",
	},
];
