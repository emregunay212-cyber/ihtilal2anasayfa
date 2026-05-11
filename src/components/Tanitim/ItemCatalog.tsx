"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";

import {
	items,
	itemCategoryDescriptions,
	ItemCategory,
	ItemItem,
	ItemRarity,
	ItemEnhancement,
} from "@/mock/items";
import { ItemDetailModal } from "./ItemDetailModal";

const allCategories: ItemCategory[] = [
	"Silah",
	"Zırh",
	"Başlık",
	"Kalkan",
	"Bilezik",
	"Küpe",
	"Ayakkabı",
];

const rarityBorder: Record<ItemRarity, string> = {
	Normal: "border-border",
	Master: "border-gold/40",
	Mythic: "border-blood/40",
	Eternal: "border-goldLight/60",
};

const rarityText: Record<ItemRarity, string> = {
	Normal: "text-disabledGray",
	Master: "text-gold",
	Mythic: "text-blood",
	Eternal: "text-goldLight",
};

const enhancementText: Record<ItemEnhancement, string> = {
	"+0": "text-disabledGray",
	"+5": "text-gold",
	"+9": "text-goldLight font-bold",
};

export function ItemCatalog() {
	const [activeCategory, setActiveCategory] = useState<ItemCategory>("Silah");
	const [selected, setSelected] = useState<ItemItem | null>(null);

	const filteredItems = useMemo(
		() => items.filter((it) => it.category === activeCategory),
		[activeCategory],
	);

	return (
		<>
			<div className="flex flex-wrap gap-2 mb-8 justify-center">
				{allCategories.map((cat) => (
					<button
						key={cat}
						type="button"
						onClick={() => setActiveCategory(cat)}
						className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border
						transition-all duration-200
						${
							activeCategory === cat
								? "border-gold bg-gold/10 text-gold"
								: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
						}`}
					>
						{cat}
					</button>
				))}
			</div>

			<p className="max-w-2xl mx-auto text-disabledGray text-sm leading-7 text-center mb-10">
				{itemCategoryDescriptions[activeCategory]}
			</p>

			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
				{filteredItems.map((item) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setSelected(item)}
						aria-label={`${item.name} detay`}
						className={`group relative text-left bg-darkBg border ${rarityBorder[item.rarity]}
						hover:border-gold transition-all duration-300 overflow-hidden`}
					>
						<div className="relative aspect-square overflow-hidden">
							<Image
								src={item.imageSrc}
								alt={item.name}
								fill
								sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
								className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/30 to-transparent" />
							<div className="absolute top-2 right-2">
								<span
									className={`text-[8px] uppercase tracking-[0.2em] px-1.5 py-0.5 border ${rarityBorder[item.rarity]} ${rarityText[item.rarity]} bg-darkBg/80`}
								>
									{item.rarity}
								</span>
							</div>
							<div className="absolute bottom-2 right-2">
								<span
									className={`text-[10px] font-mono px-2 py-0.5 bg-darkBg/90 border border-border ${enhancementText[item.enhancement]}`}
								>
									{item.enhancement}
								</span>
							</div>
						</div>

						<div className="p-3">
							{item.subcategory && (
								<div className="text-[9px] uppercase tracking-[0.25em] text-gold/70 mb-1">
									{item.subcategory}
								</div>
							)}
							<h3 className="text-sm text-bone group-hover:text-goldLight transition-colors font-semibold leading-snug">
								{item.name}
							</h3>
							<div className="mt-2 text-[10px] text-disabledGray group-hover:text-gold transition-colors">
								Detay →
							</div>
						</div>
					</button>
				))}
			</div>

			{filteredItems.length === 0 && (
				<p className="text-center text-disabledGray text-sm py-10">
					Bu kategoride henüz item yok.
				</p>
			)}

			<ItemDetailModal
				isOpen={selected !== null}
				onClose={() => setSelected(null)}
				item={selected}
			/>
		</>
	);
}
