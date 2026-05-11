import { Option } from "@/interfaces/Option";

export const menuOptions: Option[] = [
	{ id: 1, url: "/", name: "Ana Sayfa", arialabel: "ana sayfa" },
	{
		id: 2,
		url: "/tanitim",
		name: "Tanıtım",
		arialabel: "server tanıtım sayfası",
	},
	{
		id: 3,
		url: "#features",
		name: "Özellikler",
		arialabel: "server özellikleri",
	},
	{ id: 4, url: "#rates", name: "Oranlar", arialabel: "exp ve drop oranları" },
	{ id: 5, url: "#ranking", name: "Sıralama", arialabel: "oyuncu sıralaması" },
	{ id: 6, url: "/market", name: "Market", arialabel: "market" },
	{ id: 7, url: "/iletisim", name: "Destek", arialabel: "destek" },
	{ id: 8, url: "#download", name: "İndir", arialabel: "oyunu indir" },
];
