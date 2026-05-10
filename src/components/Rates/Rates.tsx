import React from "react";

interface RateItem {
	label: string;
	value: string;
}

const rates: RateItem[] = [
	{ label: "EXP Oranı", value: "25x" },
	{ label: "Drop Oranı", value: "10x" },
	{ label: "Yang Oranı", value: "10x" },
	{ label: "Max Level", value: "105" },
	{ label: "Yapı", value: "Orta Emek" },
	{ label: "PvP Sistemi", value: "Açık" },
];

const serverInfo: ReadonlyArray<readonly [string, string]> = [
	["Yapı", "1-105 Orta Emek"],
	["Açılış", "15 Haziran 2026 · 20:00"],
	["Platform", "Windows 7 / 10 / 11"],
	["Dil", "Türkçe"],
	["Ekonomi", "Sıfırdan Dengeli"],
	["Anti-Hack", "Aktif"],
];

export function Rates() {
	return (
		<section
			id="rates"
			className="w-full bg-cardBg py-20 px-4 border-y border-border"
		>
			<div className="container mx-auto">
				<div className="text-center mb-14">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						Oranlar
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						Server <span className="text-gold">Yapısı</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
					<p className="text-disabledGray max-w-xl mx-auto text-sm leading-7 mt-5">
						Orta emek yapısı — fast levelup değil, ama bunaltıcı grindi de yok.
						Dengeli ilerleme ve gerçek değer kazanma.
					</p>
				</div>

				<div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
					{rates.map((rate, index) => (
						<div
							key={index}
							className="bg-darkBg py-7 px-4 text-center
							hover:bg-cardBg transition-colors duration-300"
						>
							<div className="font-display text-3xl md:text-4xl font-bold text-gold mb-2 tracking-wide">
								{rate.value}
							</div>
							<div className="text-disabledGray text-[10px] uppercase tracking-[0.3em]">
								{rate.label}
							</div>
						</div>
					))}
				</div>

				<div className="mt-12 max-w-3xl mx-auto bg-darkBg border border-border p-6 md:p-8">
					<h3 className="font-display text-bone font-semibold text-lg mb-5 flex items-center gap-2">
						<span className="w-1.5 h-1.5 rounded-full bg-goldLight inline-block animate-pulse-slow" />
						Server Bilgileri
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 text-sm">
						{serverInfo.map(([key, val]) => (
							<div
								key={key}
								className="flex justify-between items-center py-2.5 border-b border-border last:border-0 md:[&:nth-last-child(2)]:border-0"
							>
								<span className="text-disabledGray text-xs uppercase tracking-widest">
									{key}
								</span>
								<span className="text-bone font-semibold">{val}</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
