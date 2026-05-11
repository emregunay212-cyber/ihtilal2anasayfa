"use client";

import React from "react";
import Image from "next/image";
import { FaCrown } from "react-icons/fa";

import { Modal } from "@/components/Modal";
import { ItemItem, ItemRarity, ItemEnhancement } from "@/mock/items";

interface ItemDetailModalProps {
	isOpen: boolean;
	onClose: () => void;
	item: ItemItem | null;
}

const rarityBadge: Record<ItemRarity, string> = {
	Normal: "border-disabledGray/40 text-disabledGray bg-disabledGray/10",
	Master: "border-gold/40 text-gold bg-gold/10",
	Mythic: "border-blood/40 text-blood bg-blood/10",
	Eternal: "border-goldLight/40 text-goldLight bg-goldLight/10",
};

const enhancementBadge: Record<ItemEnhancement, string> = {
	"+0": "border-border text-disabledGray bg-darkBg/60",
	"+5": "border-gold/30 text-gold bg-darkBg/60",
	"+9": "border-goldLight text-goldLight bg-goldLight/15 font-bold",
};

export function ItemDetailModal({
	isOpen,
	onClose,
	item,
}: ItemDetailModalProps) {
	if (!item) return null;

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			ariaLabel={`${item.name} item detayı`}
		>
			<aside className="relative w-full md:w-2/5 h-48 md:h-auto overflow-hidden border-r border-border bg-darkBg">
				<Image
					src={item.imageSrc}
					alt={item.name}
					fill
					sizes="(max-width: 768px) 100vw, 40vw"
					className="object-cover opacity-70"
				/>
				<div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-cardBg via-cardBg/40 to-transparent" />
				<div className="absolute top-4 left-4 flex flex-col gap-2">
					<span
						className={`text-[9px] uppercase tracking-[0.3em] px-2 py-1 border ${rarityBadge[item.rarity]}`}
					>
						{item.rarity}
					</span>
					<span
						className={`text-[10px] uppercase tracking-[0.3em] px-2 py-1 border ${enhancementBadge[item.enhancement]}`}
					>
						{item.enhancement}
					</span>
				</div>
			</aside>

			<div className="flex-1 p-6 md:p-8 overflow-y-auto">
				<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
					{item.category}
					{item.subcategory && ` · ${item.subcategory}`}
				</div>
				<h2 className="font-display text-2xl md:text-3xl font-bold text-bone leading-tight mb-3">
					{item.name}{" "}
					<span className="text-goldLight font-mono text-lg ml-1">
						{item.enhancement}
					</span>
				</h2>

				{item.classRestriction && (
					<div className="flex items-center gap-2 text-xs text-disabledGray mb-5 flex-wrap">
						<FaCrown size={10} className="text-gold/70" />
						<span>Sınıf:</span>
						{item.classRestriction.map((c) => (
							<span
								key={c}
								className="text-bone border border-border px-2 py-0.5 text-[10px] uppercase tracking-widest"
							>
								{c}
							</span>
						))}
					</div>
				)}

				<p className="text-disabledGray text-sm leading-7 mb-6">
					{item.description}
				</p>

				<div className="bg-darkBg border border-border p-4">
					<h3 className="text-[10px] uppercase tracking-[0.25em] text-gold mb-3">
						İstatistikler
					</h3>
					<ul className="space-y-2">
						{item.stats.map((stat, i) => (
							<li
								key={i}
								className="flex justify-between items-baseline border-b border-border/40 last:border-0 pb-2 last:pb-0"
							>
								<span className="text-disabledGray text-xs uppercase tracking-widest">
									{stat.label}
								</span>
								<span className="text-gold text-sm font-mono font-bold">
									{stat.value}
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Modal>
	);
}
