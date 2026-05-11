"use client";

import React, { useMemo, useState } from "react";
import * as FaIcons from "react-icons/fa";
import { FaClock, FaGift, FaLevelUpAlt } from "react-icons/fa";

import {
	scheduledEvents,
	EventType,
	ScheduledEventItem,
} from "@/mock/eventSchedule";

type Filter = EventType | "Tümü";

const filters: Filter[] = [
	"Tümü",
	"PvP",
	"Boss",
	"Lonca",
	"Toplu",
	"Quest",
	"Sezon",
];

const typeColor: Record<EventType, string> = {
	PvP: "border-blood/40 text-blood",
	Boss: "border-goldLight/40 text-goldLight",
	Lonca: "border-gold/40 text-gold",
	Toplu: "border-bone/40 text-bone",
	Quest: "border-green/40 text-green",
	Sezon: "border-disabledGray/40 text-disabledGray",
};

function getIcon(name: string): React.ComponentType<{ size?: number }> {
	const map = FaIcons as unknown as Record<
		string,
		React.ComponentType<{ size?: number }>
	>;
	return map[name] ?? FaIcons.FaCalendarAlt;
}

export function EventSchedule() {
	const [activeFilter, setActiveFilter] = useState<Filter>("Tümü");

	const filtered = useMemo<ScheduledEventItem[]>(() => {
		if (activeFilter === "Tümü") return scheduledEvents;
		return scheduledEvents.filter((e) => e.type === activeFilter);
	}, [activeFilter]);

	return (
		<div className="max-w-6xl mx-auto">
			<div className="flex flex-wrap gap-2 mb-10 justify-center">
				{filters.map((f) => (
					<button
						key={f}
						type="button"
						onClick={() => setActiveFilter(f)}
						className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border
						transition-all duration-200
						${
							activeFilter === f
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						{f}
					</button>
				))}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{filtered.map((event) => {
					const Icon = getIcon(event.iconName);
					return (
						<article
							key={event.id}
							className="bg-cardBg border border-border p-5 hover:border-gold/40 transition-colors duration-300 flex flex-col gap-3"
						>
							<div className="flex items-start gap-4">
								<div className="w-12 h-12 flex items-center justify-center bg-darkBg border border-gold/30 text-gold flex-shrink-0">
									<Icon size={20} />
								</div>
								<div className="flex-1 min-w-0">
									<div className="flex items-center gap-2 mb-1 flex-wrap">
										<span
											className={`text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 border ${
												typeColor[event.type]
											}`}
										>
											{event.type}
										</span>
										{event.minLevel && (
											<span className="text-[9px] uppercase tracking-[0.25em] text-disabledGray flex items-center gap-1">
												<FaLevelUpAlt size={9} />
												Lv {event.minLevel}+
											</span>
										)}
										{event.duration && (
											<span className="text-[9px] uppercase tracking-[0.25em] text-disabledGray flex items-center gap-1">
												<FaClock size={9} />
												{event.duration}
											</span>
										)}
									</div>
									<h3 className="font-display text-bone font-semibold text-base leading-tight">
										{event.name}
									</h3>
								</div>
							</div>

							<div className="bg-darkBg border border-border px-3 py-2 text-xs">
								<span className="text-[9px] uppercase tracking-[0.25em] text-gold/70 mr-2">
									Zaman
								</span>
								<span className="text-bone">{event.schedule}</span>
							</div>

							<p className="text-disabledGray text-xs leading-6">
								{event.description}
							</p>

							<div className="mt-auto flex items-center gap-2 text-xs text-goldLight">
								<FaGift size={10} />
								<span className="text-bone">Ödül:</span>
								<span>{event.reward}</span>
							</div>
						</article>
					);
				})}
			</div>

			{filtered.length === 0 && (
				<p className="text-center text-disabledGray text-sm py-10">
					Bu kategoride henüz etkinlik yok.
				</p>
			)}
		</div>
	);
}
