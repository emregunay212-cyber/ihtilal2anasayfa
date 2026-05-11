"use client";

import React from "react";
import * as FaIcons from "react-icons/fa";

import { Modal } from "@/components/Modal";
import { SystemItem, SystemCategory } from "@/mock/systems";

interface SystemModalProps {
	isOpen: boolean;
	onClose: () => void;
	system: SystemItem | null;
}

const categoryColor: Record<SystemCategory, string> = {
	Güvenlik: "text-blood border-blood/40",
	Ekonomi: "text-goldLight border-goldLight/40",
	PvP: "text-gold border-gold/40",
	QoL: "text-bone border-bone/40",
	Sosyal: "text-green border-green/40",
};

function getIcon(name: string): React.ComponentType<{ size?: number }> {
	const map = FaIcons as unknown as Record<
		string,
		React.ComponentType<{ size?: number }>
	>;
	return map[name] ?? FaIcons.FaCog;
}

export function SystemModal({ isOpen, onClose, system }: SystemModalProps) {
	if (!system) return null;
	const IconComponent = getIcon(system.iconName);

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			ariaLabel={`${system.name} sistem detayı`}
		>
			<div className="flex-1 p-6 md:p-10 overflow-y-auto">
				<div className="flex items-start gap-5 mb-6">
					<div className="w-16 h-16 flex items-center justify-center bg-darkBg border border-gold/40 text-gold flex-shrink-0">
						<IconComponent size={28} />
					</div>
					<div className="flex-1">
						<div className="flex items-center gap-2 mb-2 flex-wrap">
							<span
								className={`text-[9px] uppercase tracking-[0.3em] px-2 py-1 border ${
									categoryColor[system.category]
								}`}
							>
								{system.category}
							</span>
							{system.highlight && (
								<span className="text-[9px] uppercase tracking-[0.3em] px-2 py-1 border border-goldLight/40 text-goldLight bg-goldLight/10">
									★ {system.highlight}
								</span>
							)}
						</div>
						<h2 className="font-display text-2xl md:text-3xl font-bold text-bone leading-tight">
							{system.name}
						</h2>
						<p className="text-gold text-sm mt-2 italic">
							{system.shortDescription}
						</p>
					</div>
				</div>

				<div className="w-full h-px bg-border mb-6" />

				<div className="bg-darkBg border border-border p-5">
					<h3 className="text-[10px] uppercase tracking-[0.25em] text-gold mb-3">
						Detay
					</h3>
					<p className="text-disabledGray text-sm leading-7">
						{system.longDescription}
					</p>
				</div>
			</div>
		</Modal>
	);
}
