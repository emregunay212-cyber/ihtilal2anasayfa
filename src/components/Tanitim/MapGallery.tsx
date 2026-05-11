"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaSearchPlus } from "react-icons/fa";

import { maps, MapItem } from "@/mock/maps";
import { MapModal } from "./MapModal";

const tierBadge: Record<string, string> = {
	Kolay: "bg-green/20 text-green border-green/40",
	Orta: "bg-gold/20 text-gold border-gold/40",
	Zor: "bg-blood/20 text-blood border-blood/40",
	Efsanevi: "bg-goldLight/20 text-goldLight border-goldLight/40",
};

export function MapGallery() {
	const [selected, setSelected] = useState<MapItem | null>(null);

	return (
		<>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
				{maps.map((map) => (
					<button
						key={map.id}
						type="button"
						onClick={() => setSelected(map)}
						className="group relative text-left overflow-hidden border border-border
						hover:border-gold transition-all duration-300 bg-darkBg"
						aria-label={`${map.name} haritasını keşfet`}
					>
						<div className="relative aspect-[4/3] overflow-hidden">
							<Image
								src={map.imageSrc}
								alt={map.name}
								fill
								sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
								className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/40 to-transparent" />

							<div className="absolute top-3 right-3">
								<span
									className={`text-[9px] uppercase tracking-[0.25em] px-2 py-1 border ${
										tierBadge[map.tier] ?? ""
									}`}
								>
									{map.tier}
								</span>
							</div>

							<div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
								<div>
									<div className="text-[10px] uppercase tracking-[0.3em] text-gold/90 mb-1">
										Lv {map.levelRange}
									</div>
									<h3 className="font-display text-bone text-xl font-bold leading-tight">
										{map.name}
									</h3>
								</div>
								<span
									className="w-10 h-10 flex items-center justify-center border border-gold/60 text-gold
									group-hover:bg-gold group-hover:text-ink transition-all duration-300"
								>
									<FaSearchPlus size={13} />
								</span>
							</div>
						</div>

						<div className="p-4 border-t border-border">
							<p className="text-disabledGray text-xs leading-6 line-clamp-2">
								{map.description}
							</p>
							<div className="mt-3 text-[10px] uppercase tracking-[0.25em] text-gold/70 group-hover:text-gold transition-colors">
								Keşfedin →
							</div>
						</div>
					</button>
				))}
			</div>

			<MapModal
				isOpen={selected !== null}
				onClose={() => setSelected(null)}
				map={selected}
			/>
		</>
	);
}
