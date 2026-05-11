"use client";

import React, { useEffect, useState } from "react";

interface SectionLink {
	id: string;
	label: string;
}

const sections: SectionLink[] = [
	{ id: "ozellikler", label: "Genel Özellikler" },
	{ id: "efsun", label: "Efsun Oranları" },
	{ id: "haritalar", label: "Haritalar" },
	{ id: "gorevler", label: "Görevler" },
	{ id: "donusumler", label: "Dönüşümler" },
	{ id: "sistemler", label: "Sistemler" },
	{ id: "etkinlikler", label: "Etkinlikler" },
];

export function SectionNav() {
	const [activeId, setActiveId] = useState<string>("ozellikler");

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
				if (visible) setActiveId(visible.target.id);
			},
			{ rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.5, 1] },
		);

		sections.forEach((s) => {
			const el = document.getElementById(s.id);
			if (el) observer.observe(el);
		});

		return () => observer.disconnect();
	}, []);

	return (
		<nav
			aria-label="Tanıtım sayfası bölümleri"
			className="sticky top-[64px] md:top-[80px] z-40 bg-darkBg/95 backdrop-blur-sm border-b border-border"
		>
			<div className="container mx-auto px-4">
				<ul className="flex gap-1 overflow-x-auto py-3">
					{sections.map((s) => (
						<li key={s.id} className="flex-shrink-0">
							<a
								href={`#${s.id}`}
								className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border whitespace-nowrap inline-block
								transition-all duration-200
								${
									activeId === s.id
										? "border-gold bg-gold/10 text-gold"
										: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
								}`}
							>
								{s.label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
