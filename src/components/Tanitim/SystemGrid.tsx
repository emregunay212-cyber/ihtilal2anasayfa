"use client";

import React, { useState } from "react";
import * as FaIcons from "react-icons/fa";

import { systems, SystemItem, SystemCategory } from "@/mock/systems";
import { SystemModal } from "./SystemModal";

const categoryColor: Record<SystemCategory, string> = {
	Güvenlik: "text-blood",
	Ekonomi: "text-goldLight",
	PvP: "text-gold",
	QoL: "text-bone",
	Sosyal: "text-green",
};

function getIcon(name: string): React.ComponentType<{ size?: number }> {
	const map = FaIcons as unknown as Record<
		string,
		React.ComponentType<{ size?: number }>
	>;
	return map[name] ?? FaIcons.FaCog;
}

export function SystemGrid() {
	const [selected, setSelected] = useState<SystemItem | null>(null);

	return (
		<>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
				{systems.map((system) => {
					const Icon = getIcon(system.iconName);
					return (
						<button
							key={system.id}
							type="button"
							onClick={() => setSelected(system)}
							aria-label={`${system.name} detay`}
							className="group bg-darkBg p-6 flex flex-col gap-3 text-left
							hover:bg-cardBg transition-colors duration-300 relative"
						>
							{system.highlight && (
								<span className="absolute top-3 right-3 text-[8px] uppercase tracking-[0.25em] px-1.5 py-0.5 border border-goldLight/40 text-goldLight bg-goldLight/10">
									★ {system.highlight}
								</span>
							)}

							<div
								className={`${
									categoryColor[system.category]
								} group-hover:text-goldLight transition-colors duration-300`}
							>
								<Icon size={26} />
							</div>

							<div className="text-[9px] uppercase tracking-[0.3em] text-disabledGray group-hover:text-gold transition-colors">
								{system.category}
							</div>

							<h3 className="font-display text-bone font-semibold text-base leading-snug tracking-wide group-hover:text-goldLight transition-colors">
								{system.name}
							</h3>

							<div className="w-6 h-px bg-blood/60 group-hover:bg-gold transition-colors duration-300" />

							<p className="text-disabledGray text-xs leading-6 line-clamp-2">
								{system.shortDescription}
							</p>

							<div className="mt-auto text-[10px] uppercase tracking-[0.25em] text-gold/60 group-hover:text-gold transition-colors">
								Detay →
							</div>
						</button>
					);
				})}
			</div>

			<SystemModal
				isOpen={selected !== null}
				onClose={() => setSelected(null)}
				system={selected}
			/>
		</>
	);
}
