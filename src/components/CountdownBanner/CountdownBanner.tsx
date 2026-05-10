"use client";

import React, { useEffect, useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";

import { SERVER_OPENING_DATE } from "@/mock/contents";

interface TimeLeft {
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
	finished: boolean;
}

function diff(target: Date): TimeLeft {
	const now = new Date();
	const ms = target.getTime() - now.getTime();
	if (ms <= 0) {
		return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
	}
	const days = Math.floor(ms / (1000 * 60 * 60 * 24));
	const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
	const minutes = Math.floor((ms / (1000 * 60)) % 60);
	const seconds = Math.floor((ms / 1000) % 60);
	return { days, hours, minutes, seconds, finished: false };
}

const pad = (n: number) => String(n).padStart(2, "0");

interface CountdownBannerProps {
	variant?: "full" | "inline";
}

export function CountdownBanner({ variant = "full" }: CountdownBannerProps) {
	const target = new Date(SERVER_OPENING_DATE);
	const [time, setTime] = useState<TimeLeft>(() => diff(target));

	useEffect(() => {
		const id = setInterval(() => setTime(diff(target)), 1000);
		return () => clearInterval(id);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const cells: ReadonlyArray<readonly [string, string]> = [
		[pad(time.days), "Gün"],
		[pad(time.hours), "Saat"],
		[pad(time.minutes), "Dakika"],
		[pad(time.seconds), "Saniye"],
	];

	if (variant === "inline") {
		return (
			<div className="inline-flex items-center gap-3 text-bone">
				{cells.map(([value, label], i) => (
					<React.Fragment key={label}>
						<div className="text-center">
							<div className="font-display text-2xl font-bold text-gold leading-none">
								{value}
							</div>
							<div className="text-[8px] uppercase tracking-[0.3em] text-disabledGray mt-1">
								{label}
							</div>
						</div>
						{i < cells.length - 1 && (
							<span className="text-gold/40 font-display text-xl">:</span>
						)}
					</React.Fragment>
				))}
			</div>
		);
	}

	return (
		<section className="relative w-full bg-cardBg border-y border-gold/30 overflow-hidden">
			{/* Atmospheric edges */}
			<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
			<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

			<div className="container mx-auto px-4 py-10 md:py-14">
				<div className="text-center mb-7">
					<div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						<FaCalendarAlt size={10} />
						Açılışa Kalan Süre
					</div>
					{time.finished ? (
						<h2 className="font-display text-3xl md:text-5xl font-bold text-blood text-shadow-blood">
							SERVER AÇILDI · CEPHEYE GİT
						</h2>
					) : (
						<>
							<h2 className="font-display text-2xl md:text-4xl font-bold text-bone">
								<span className="text-blood">15 Haziran 2026</span> · 20:00
							</h2>
							<p className="text-disabledGray text-xs mt-2 tracking-wide">
								Kapılar açılıyor — sıfırdan dengeli ekonomi, taze başlangıç
							</p>
						</>
					)}
				</div>

				{!time.finished && (
					<div className="max-w-3xl mx-auto grid grid-cols-4 gap-px bg-border">
						{cells.map(([value, label]) => (
							<div
								key={label}
								className="bg-darkBg py-6 md:py-8 px-2 text-center"
							>
								<div className="font-display text-3xl md:text-5xl font-bold text-gold leading-none mb-2">
									{value}
								</div>
								<div className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-disabledGray">
									{label}
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
