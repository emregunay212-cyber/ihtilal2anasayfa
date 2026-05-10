import Link from "next/link";
import React from "react";
import {
	FaNewspaper,
	FaBook,
	FaBan,
	FaShoppingCart,
	FaHeadset,
	FaQuestionCircle,
	FaFileAlt,
	FaTrophy,
} from "react-icons/fa";

interface QuickLink {
	icon: React.ReactNode;
	label: string;
	url: string;
}

const links: QuickLink[] = [
	{ icon: <FaNewspaper size={16} />, label: "Haberler", url: "#news" },
	{ icon: <FaBook size={16} />, label: "Rehber", url: "#" },
	{ icon: <FaBan size={16} />, label: "Ban Listesi", url: "#" },
	{ icon: <FaShoppingCart size={16} />, label: "Market", url: "#" },
	{ icon: <FaHeadset size={16} />, label: "Destek", url: "#" },
	{ icon: <FaQuestionCircle size={16} />, label: "SSS", url: "#" },
	{ icon: <FaFileAlt size={16} />, label: "Kurallar", url: "#" },
	{ icon: <FaTrophy size={16} />, label: "Turnuvalar", url: "#" },
];

export function QuickLinks() {
	return (
		<section className="w-full bg-cardBg border-y border-border">
			<div className="container mx-auto px-4">
				<div className="grid grid-cols-4 md:grid-cols-8 gap-px bg-border">
					{links.map((link) => (
						<Link
							key={link.label}
							href={link.url}
							className="group flex flex-col items-center justify-center gap-2 py-5 px-2
							bg-cardBg hover:bg-darkBg transition-colors duration-200"
						>
							<span className="text-gold/60 group-hover:text-gold transition-colors duration-200">
								{link.icon}
							</span>
							<span className="text-[10px] uppercase tracking-[0.2em] text-disabledGray group-hover:text-bone transition-colors duration-200 text-center">
								{link.label}
							</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
