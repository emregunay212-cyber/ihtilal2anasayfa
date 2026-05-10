export interface GuildItem {
	rank: number;
	name: string;
	leader: string;
	emperor: "Şinsu" | "Çunco" | "Çinno";
	score: number;
	members: number;
}

export const topGuilds: GuildItem[] = [
	{
		rank: 1,
		name: "İhtilal",
		leader: "DarkKnight",
		emperor: "Şinsu",
		score: 14820,
		members: 48,
	},
	{
		rank: 2,
		name: "Kıyamet",
		leader: "ShadowBlade",
		emperor: "Çunco",
		score: 12640,
		members: 45,
	},
	{
		rank: 3,
		name: "Fırtına",
		leader: "IronFist",
		emperor: "Çinno",
		score: 10980,
		members: 42,
	},
	{
		rank: 4,
		name: "Kanlı Yemin",
		leader: "BloodOath",
		emperor: "Şinsu",
		score: 9450,
		members: 38,
	},
	{
		rank: 5,
		name: "Gece Kurtları",
		leader: "NightWolf",
		emperor: "Çunco",
		score: 8210,
		members: 36,
	},
];
