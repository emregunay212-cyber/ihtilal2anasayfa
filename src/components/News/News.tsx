"use client";

import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";
import type { NewsItem } from "@/mock/news";

const categoryColors: Record<NewsItem["category"], string> = {
	Duyuru: "text-gold border-gold/40 bg-gold/5",
	Açılış: "text-blood border-blood/40 bg-blood/5",
	Etkinlik: "text-goldLight border-goldLight/40 bg-goldLight/5",
	Bakım: "text-disabledGray border-disabledGray/40 bg-disabledGray/5",
};

function formatDate(iso: string): string {
	const d = new Date(iso);
	return d.toLocaleDateString("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
}

export function News() {
	const { news } = useCMS();

	if (news.length === 0) {
		return (
			<section id="news" className="w-full bg-darkBg py-20 px-4">
				<div className="container mx-auto text-center text-disabledGray text-sm">
					Henüz haber yok.
				</div>
			</section>
		);
	}

	const [first, ...rest] = news;

	return (
		<section id="news" className="w-full bg-darkBg py-20 px-4">
			<div className="container mx-auto">
				<div className="flex items-end justify-between flex-wrap gap-4 mb-10">
					<div>
						<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
							Son Gelişmeler
						</div>
						<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
							Haberler & <span className="text-blood">Duyurular</span>
						</h2>
						<div className="w-12 h-px bg-gold mt-4" />
					</div>
					<Link
						href="#"
						className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em]
						text-disabledGray hover:text-gold transition-colors group"
					>
						Tüm Haberler
						<FaArrowRight
							size={11}
							className="group-hover:translate-x-1 transition-transform"
						/>
					</Link>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
					{/* Featured (largest) */}
					<Link
						href={first.url}
						className="group bg-cardBg p-8 flex flex-col gap-4
						hover:bg-darkBg transition-colors duration-300"
					>
						<div className="flex items-center gap-3 flex-wrap">
							<span
								className={`text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 border ${
									categoryColors[first.category]
								}`}
							>
								{first.category}
							</span>
							<span className="text-xs text-disabledGray">
								{formatDate(first.date)}
							</span>
						</div>
						<h3 className="font-display text-2xl md:text-3xl font-bold text-bone group-hover:text-goldLight transition-colors leading-tight">
							{first.title}
						</h3>
						<div className="w-10 h-px bg-gold/40 group-hover:bg-gold transition-colors" />
						<p className="text-disabledGray text-sm leading-7">
							{first.excerpt}
						</p>
						<span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mt-2">
							Devamını Oku
							<FaArrowRight
								size={10}
								className="group-hover:translate-x-1 transition-transform"
							/>
						</span>
					</Link>

					{/* List of remaining */}
					<div className="flex flex-col gap-px bg-border">
						{rest.slice(0, 4).map((item) => (
							<Link
								key={item.id}
								href={item.url}
								className="group bg-cardBg p-6 flex flex-col gap-2
								hover:bg-darkBg transition-colors duration-300"
							>
								<div className="flex items-center gap-3 flex-wrap">
									<span
										className={`text-[10px] uppercase tracking-[0.25em] px-2 py-0.5 border ${
											categoryColors[item.category]
										}`}
									>
										{item.category}
									</span>
									<span className="text-xs text-disabledGray">
										{formatDate(item.date)}
									</span>
								</div>
								<h4 className="font-display text-lg font-semibold text-bone group-hover:text-goldLight transition-colors leading-snug">
									{item.title}
								</h4>
								<p className="text-disabledGray text-xs leading-relaxed line-clamp-2">
									{item.excerpt}
								</p>
							</Link>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
