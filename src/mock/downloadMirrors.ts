export interface DownloadMirror {
	name: string;
	url: string;
	speed: "Hızlı" | "Orta" | "Yavaş";
	size: string;
}

export const downloadMirrors: DownloadMirror[] = [
	{ name: "Google Drive", url: "#", speed: "Hızlı", size: "4.2 GB" },
	{ name: "MediaFire", url: "#", speed: "Hızlı", size: "4.2 GB" },
	{ name: "Mega.nz", url: "#", speed: "Orta", size: "4.2 GB" },
	{ name: "Yandex Disk", url: "#", speed: "Orta", size: "4.2 GB" },
	{ name: "WeTransfer", url: "#", speed: "Yavaş", size: "4.2 GB" },
];
