"use client";

import React from "react";
import { FaUsers, FaUserShield, FaCalendarAlt, FaServer } from "react-icons/fa";

interface StatItem {
	icon: React.ReactNode;
	value: string;
	label: string;
}

const stats: StatItem[] = [
	{
		icon: <FaUserShield size={24} />,
		value: "3.842",
		label: "Pre-Register",
	},
	{
		icon: <FaUsers size={24} />,
		value: "12K+",
		label: "Topluluk Üyesi",
	},
	{
		icon: <FaCalendarAlt size={24} />,
		value: "15 Haz",
		label: "Resmi Açılış",
	},
	{
		icon: <FaServer size={24} />,
		value: "Hazır",
		label: "Server Durumu",
	},
];

export function ServerStats() {
	return (
		<section className="relative w-full bg-cardBg border-y border-border py-10">
			<div className="container mx-auto px-4">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
					{stats.map((stat, index) => (
						<div
							key={index}
							className="flex flex-col items-center gap-2 text-center group relative"
						>
							{index < 3 && (
								<span className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-12 w-px bg-border" />
							)}
							<div className="text-gold/70 group-hover:text-goldLight transition-colors duration-300">
								{stat.icon}
							</div>
							<span className="font-display text-3xl md:text-4xl font-bold text-bone tracking-wide">
								{stat.value}
							</span>
							<span className="text-[10px] text-disabledGray uppercase tracking-[0.25em]">
								{stat.label}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
