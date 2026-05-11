import React from "react";

import {
	enhancementStats,
	enhancementCategoryOrder,
	EnhancementCategory,
	EnhancementStatItem,
} from "@/mock/enhancements";

export function EnhancementStats() {
	const groupedByCategory = enhancementCategoryOrder.map((cat) => ({
		category: cat,
		stats: enhancementStats.filter((s) => s.category === cat),
	}));

	return (
		<div className="space-y-10 max-w-5xl mx-auto">
			{groupedByCategory.map(({ category, stats }) => (
				<EnhancementCategoryBlock
					key={category}
					category={category}
					stats={stats}
				/>
			))}
		</div>
	);
}

interface CategoryBlockProps {
	category: EnhancementCategory;
	stats: EnhancementStatItem[];
}

function EnhancementCategoryBlock({ category, stats }: CategoryBlockProps) {
	return (
		<div className="bg-cardBg border border-border">
			<div className="px-5 py-4 border-b border-border bg-darkBg/40 flex items-center gap-3">
				<span className="w-1.5 h-1.5 rounded-full bg-goldLight animate-pulse-slow" />
				<h3 className="font-display text-bone font-semibold text-base tracking-wider uppercase">
					{category}
				</h3>
			</div>

			<div className="hidden md:grid grid-cols-12 px-5 py-3 border-b border-border bg-darkBg/40 text-[10px] uppercase tracking-[0.25em] text-disabledGray font-semibold">
				<div className="col-span-6">Efsun Adı</div>
				<div className="col-span-2 text-center">Base</div>
				<div className="col-span-2 text-center">Rare</div>
				<div className="col-span-2 text-center text-gold">Epic</div>
			</div>

			<ul>
				{stats.map((stat, i) => (
					<li
						key={i}
						className="grid grid-cols-2 md:grid-cols-12 gap-2 px-5 py-3 border-b border-border last:border-0
						hover:bg-darkBg/40 transition-colors duration-200"
					>
						<div className="col-span-2 md:col-span-6 text-bone text-sm font-semibold">
							{stat.name}
						</div>
						<div className="md:col-span-2 text-center text-disabledGray text-sm font-mono">
							<span className="md:hidden text-[9px] uppercase tracking-widest text-gold/60 mr-2">
								Base
							</span>
							{stat.baseValue}
						</div>
						<div className="md:col-span-2 text-center text-bone text-sm font-mono">
							<span className="md:hidden text-[9px] uppercase tracking-widest text-gold/60 mr-2">
								Rare
							</span>
							{stat.rareValue ?? "—"}
						</div>
						<div className="md:col-span-2 text-center text-gold text-sm font-mono font-bold">
							<span className="md:hidden text-[9px] uppercase tracking-widest text-gold/60 mr-2">
								Epic
							</span>
							{stat.epicValue ?? "—"}
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
