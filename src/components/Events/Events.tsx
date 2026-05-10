"use client";

import React from "react";
import {
	FaCalendarAlt,
	FaSkull,
	FaFire,
	FaUsers,
	FaShieldAlt,
} from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";
import type { EventItem } from "@/mock/events";

const typeMeta: Record<
	EventItem["type"],
	{ icon: React.ReactNode; color: string }
> = {
	PvP: {
		icon: <FaFire size={12} />,
		color: "text-blood border-blood/40 bg-blood/5",
	},
	Boss: {
		icon: <FaSkull size={12} />,
		color: "text-gold border-gold/40 bg-gold/5",
	},
	Toplu: {
		icon: <FaUsers size={12} />,
		color: "text-goldLight border-goldLight/40 bg-goldLight/5",
	},
	Lonca: {
		icon: <FaShieldAlt size={12} />,
		color: "text-bone border-bone/30 bg-bone/5",
	},
};

export function Events() {
	const { events } = useCMS();

	return (
		<section
			id="events"
			className="w-full bg-cardBg py-20 px-4 border-y border-border"
		>
			<div className="container mx-auto">
				<div className="text-center mb-12">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3 inline-flex items-center gap-2">
						<FaCalendarAlt size={11} />
						Bu Hafta
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						Etkinlik <span className="text-gold">Takvimi</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
				</div>

				{events.length === 0 ? (
					<div className="max-w-4xl mx-auto bg-darkBg border border-border p-10 text-center text-disabledGray text-sm">
						Henüz etkinlik yok.
					</div>
				) : (
					<div className="max-w-4xl mx-auto bg-darkBg border border-border">
						{events.map((event, index) => {
							const meta = typeMeta[event.type];
							return (
								<div
									key={index}
									className="group grid grid-cols-12 gap-3 items-center px-5 md:px-8 py-4
									border-b border-border last:border-0 hover:bg-cardBg transition-colors duration-200"
								>
									<div className="col-span-3 md:col-span-2 text-[10px] uppercase tracking-[0.2em] text-disabledGray group-hover:text-gold transition-colors">
										{event.day}
									</div>
									<div className="col-span-2 md:col-span-2 font-display text-base md:text-lg font-bold text-bone">
										{event.time}
									</div>
									<div className="col-span-5 md:col-span-6 text-sm text-bone">
										{event.name}
									</div>
									<div className="col-span-2">
										<span
											className={`hidden md:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em]
											px-2 py-1 border ${meta.color}`}
										>
											{meta.icon}
											{event.type}
										</span>
									</div>
								</div>
							);
						})}
					</div>
				)}

				<p className="text-center text-xs text-disabledGray mt-6 tracking-wide">
					Tüm saatler <span className="text-gold">GMT+3 (Türkiye)</span> zaman
					dilimindedir.
				</p>
			</div>
		</section>
	);
}
