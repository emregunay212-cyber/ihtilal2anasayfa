import { Option } from "@/interfaces/Option";

export const menuOptions: Option[] = [
	{ id: 1, url: "/", name: "Ana Sayfa", arialabel: "ana sayfa" },
	{
		id: 2,
		url: "#features",
		name: "Özellikler",
		arialabel: "server özellikleri",
	},
	{ id: 3, url: "#rates", name: "Oranlar", arialabel: "exp ve drop oranları" },
	{ id: 4, url: "#ranking", name: "Sıralama", arialabel: "oyuncu sıralaması" },
	{ id: 5, url: "#", name: "Market", arialabel: "market" },
	{ id: 6, url: "#", name: "Destek", arialabel: "destek" },
	{ id: 7, url: "#download", name: "İndir", arialabel: "oyunu indir" },
];
