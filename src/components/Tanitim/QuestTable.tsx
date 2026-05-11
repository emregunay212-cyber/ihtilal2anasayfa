"use client";

import React, { useState } from "react";
import { FaScroll, FaGift, FaInfoCircle } from "react-icons/fa";

import { questGroups, questNotes, QuestType } from "@/mock/quests";

const typeColor: Record<QuestType, string> = {
	Ana: "text-blood border-blood/40 bg-blood/10",
	Yan: "text-gold border-gold/40 bg-gold/10",
	Günlük: "text-bone border-bone/40 bg-bone/10",
	"Yeni Seri": "text-goldLight border-goldLight/40 bg-goldLight/10",
};

export function QuestTable() {
	const [activeRange, setActiveRange] = useState<string>(questGroups[0].range);
	const activeGroup =
		questGroups.find((g) => g.range === activeRange) ?? questGroups[0];

	return (
		<div className="max-w-5xl mx-auto">
			<div className="flex flex-wrap gap-2 mb-8 justify-center">
				{questGroups.map((g) => (
					<button
						key={g.range}
						type="button"
						onClick={() => setActiveRange(g.range)}
						className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border
						transition-all duration-200
						${
							activeRange === g.range
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						{g.range}
					</button>
				))}
			</div>

			<div className="bg-cardBg border border-border overflow-hidden">
				<div className="hidden md:grid grid-cols-12 px-5 py-3 border-b border-border bg-darkBg/40 text-[10px] uppercase tracking-[0.25em] text-disabledGray font-semibold">
					<div className="col-span-1 text-center">Lv</div>
					<div className="col-span-4">Görev</div>
					<div className="col-span-3">Hedef</div>
					<div className="col-span-3">Ödül</div>
					<div className="col-span-1 text-center">Tip</div>
				</div>

				<ul>
					{activeGroup.quests.map((q, i) => (
						<li
							key={i}
							className="grid grid-cols-2 md:grid-cols-12 gap-3 px-5 py-4 border-b border-border last:border-0
							hover:bg-darkBg/40 transition-colors"
						>
							<div className="md:col-span-1 md:text-center font-mono text-gold font-bold text-lg">
								<span className="md:hidden text-[9px] uppercase tracking-widest text-disabledGray mr-2">
									Lv
								</span>
								{q.level}
							</div>
							<div className="md:col-span-4 flex items-center gap-2 text-bone text-sm font-semibold">
								<FaScroll size={11} className="text-gold/60 flex-shrink-0" />
								{q.name}
							</div>
							<div className="md:col-span-3 text-disabledGray text-sm leading-6">
								{q.target}
							</div>
							<div className="md:col-span-3 flex items-center gap-2 text-goldLight text-sm">
								<FaGift size={11} className="flex-shrink-0" />
								{q.reward}
							</div>
							<div className="md:col-span-1 md:text-center">
								<span
									className={`text-[9px] uppercase tracking-widest px-2 py-1 border ${
										typeColor[q.type]
									}`}
								>
									{q.type}
								</span>
							</div>
						</li>
					))}
				</ul>
			</div>

			<div className="mt-8 bg-darkBg border border-border p-5">
				<h3 className="text-[10px] uppercase tracking-[0.25em] text-gold mb-3 flex items-center gap-2">
					<FaInfoCircle size={11} />
					Önemli Notlar
				</h3>
				<ul className="space-y-2">
					{questNotes.map((note, i) => (
						<li
							key={i}
							className="text-disabledGray text-xs leading-6 flex items-start gap-2"
						>
							<span className="text-gold/60">·</span>
							{note}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
