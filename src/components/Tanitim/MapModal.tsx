"use client";

import React from "react";
import Image from "next/image";
import { FaSkull, FaGem, FaUsers } from "react-icons/fa";

import { Modal } from "@/components/Modal";
import { MapItem } from "@/mock/maps";

interface MapModalProps {
	isOpen: boolean;
	onClose: () => void;
	map: MapItem | null;
}

const tierColor: Record<string, string> = {
	Kolay: "text-green",
	Orta: "text-gold",
	Zor: "text-blood",
	Efsanevi: "text-goldLight",
};

export function MapModal({ isOpen, onClose, map }: MapModalProps) {
	if (!map) return null;

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			ariaLabel={`${map.name} harita detayı`}
		>
			<aside className="relative w-full md:w-2/5 h-48 md:h-auto overflow-hidden border-r border-border">
				<Image
					src={map.imageSrc}
					alt={map.name}
					fill
					sizes="(max-width: 768px) 100vw, 40vw"
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-cardBg via-cardBg/40 to-transparent" />
				<div className="absolute bottom-0 left-0 right-0 p-6">
					<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">
						{map.levelRange} · {map.tier}
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone leading-tight">
						{map.name}
					</h2>
				</div>
			</aside>

			<div className="flex-1 p-6 md:p-8 overflow-y-auto">
				<div className="mb-6">
					<div
						className={`text-[10px] uppercase tracking-[0.3em] mb-2 ${
							tierColor[map.tier] ?? "text-gold"
						}`}
					>
						Zorluk: {map.tier}
					</div>
					<p className="text-disabledGray text-sm leading-7">
						{map.description}
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
					<DetailBlock
						title="Boss'lar"
						icon={<FaSkull size={11} className="text-blood" />}
						items={map.bosses}
					/>
					<DetailBlock
						title="Yaygın Yaratıklar"
						icon={<FaUsers size={11} className="text-gold/70" />}
						items={map.commonMobs}
					/>
					<DetailBlock
						title="Drop'lar"
						icon={<FaGem size={11} className="text-goldLight" />}
						items={map.drops}
					/>
				</div>
			</div>
		</Modal>
	);
}

interface DetailBlockProps {
	title: string;
	icon: React.ReactNode;
	items: string[];
}

function DetailBlock({ title, icon, items }: DetailBlockProps) {
	return (
		<div className="bg-darkBg border border-border p-4">
			<h3 className="text-[10px] uppercase tracking-[0.25em] text-disabledGray font-semibold mb-3 flex items-center gap-2">
				{icon}
				{title}
			</h3>
			<ul className="space-y-1.5">
				{items.map((item, i) => (
					<li key={i} className="text-bone text-xs leading-5">
						· {item}
					</li>
				))}
			</ul>
		</div>
	);
}
