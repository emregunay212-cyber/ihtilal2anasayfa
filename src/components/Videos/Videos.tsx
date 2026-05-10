"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPlay, FaVideo } from "react-icons/fa";

import {
	videos as mockVideos,
	videoCategories,
	VideoCategory,
	VideoItem,
} from "@/mock/videos";
import { useCMS } from "@/contexts/CMSContext";

type Filter = "Tümü" | VideoCategory;

const filters: Filter[] = ["Tümü", ...videoCategories];

interface DisplayVideo {
	id: string;
	title: string;
	category: VideoCategory;
	duration: string;
	thumbnail: string;
	url: string;
	source: "cms" | "mock";
}

function isExternal(url: string): boolean {
	return /^https?:\/\//.test(url);
}

function getYouTubeThumbnail(url: string): string | null {
	const match = url.match(
		/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\/\s]+)/,
	);
	return match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : null;
}

export function Videos() {
	const { media } = useCMS();
	const [activeFilter, setActiveFilter] = useState<Filter>("Tümü");

	const allVideos = useMemo<DisplayVideo[]>(() => {
		// CMS gallery videos take priority
		const cmsGalleryVideos: DisplayVideo[] = media
			.filter((m) => m.type === "video" && m.placement === "gallery")
			.map((m) => ({
				id: m.id,
				title: m.name,
				category: "Tanıtım" as VideoCategory,
				duration: "—",
				thumbnail: getYouTubeThumbnail(m.url) ?? "/assets/hero-throne.jpg",
				url: m.url,
				source: "cms",
			}));

		const mockMapped: DisplayVideo[] = mockVideos.map(
			(v: VideoItem): DisplayVideo => ({
				id: String(v.id),
				title: v.title,
				category: v.category,
				duration: v.duration,
				thumbnail: v.thumbnail,
				url: v.url,
				source: "mock",
			}),
		);

		// Show CMS first, then mocks (if CMS is empty, just show mocks as placeholders)
		return cmsGalleryVideos.length > 0
			? [...cmsGalleryVideos, ...mockMapped]
			: mockMapped;
	}, [media]);

	const filtered = useMemo<DisplayVideo[]>(() => {
		if (activeFilter === "Tümü") return allVideos;
		return allVideos.filter((v) => v.category === activeFilter);
	}, [activeFilter, allVideos]);

	return (
		<section
			id="videos"
			className="w-full bg-cardBg py-20 px-4 border-y border-border"
		>
			<div className="container mx-auto">
				<div className="text-center mb-10">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3 inline-flex items-center gap-2">
						<FaVideo size={11} />
						Galeri
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						Video <span className="text-gold">Arşivi</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
				</div>

				{/* Filter tabs */}
				<div className="flex justify-center flex-wrap gap-2 mb-10">
					{filters.map((filter) => (
						<button
							key={filter}
							type="button"
							onClick={() => setActiveFilter(filter)}
							className={`text-[10px] uppercase tracking-[0.25em] px-4 py-2 border
							transition-all duration-200
							${
								activeFilter === filter
									? "border-gold bg-gold/10 text-gold"
									: "border-border text-disabledGray hover:border-gold/40 hover:text-bone"
							}`}
						>
							{filter}
						</button>
					))}
				</div>

				{/* Video grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
					{filtered.map((video) => {
						const isLocalUpload =
							video.source === "cms" && !isExternal(video.url);
						return (
							<Link
								key={video.id}
								href={video.source === "cms" ? "#intro-video" : video.url}
								className="group relative block overflow-hidden border border-border
								hover:border-gold transition-all duration-300"
							>
								<div className="relative aspect-video overflow-hidden bg-darkBg">
									{isLocalUpload ? (
										<video
											src={video.url}
											className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
											preload="metadata"
											muted
										/>
									) : (
										<Image
											src={video.thumbnail}
											alt={video.title}
											width={640}
											height={360}
											className="w-full h-full object-cover opacity-70
											group-hover:opacity-100 group-hover:scale-105
											transition-all duration-500"
											unoptimized={isExternal(video.thumbnail)}
										/>
									)}
									<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/30 to-transparent" />

									<div className="absolute inset-0 flex items-center justify-center">
										<div
											className="w-14 h-14 rounded-full border-2 border-gold/70
											flex items-center justify-center text-gold
											group-hover:bg-gold group-hover:text-ink group-hover:scale-110
											transition-all duration-300"
										>
											<FaPlay size={16} className="ml-0.5" />
										</div>
									</div>

									<div className="absolute bottom-3 right-3 text-[10px] font-bold text-bone bg-ink/80 px-2 py-1 border border-border">
										{video.duration}
									</div>
									{video.source === "cms" && (
										<div className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 bg-gold text-ink font-bold">
											Yeni
										</div>
									)}
								</div>

								<div className="p-4 bg-darkBg">
									<div className="text-[9px] uppercase tracking-[0.3em] text-gold/70 mb-2">
										{video.category}
									</div>
									<h3 className="text-sm text-bone group-hover:text-goldLight transition-colors leading-snug font-semibold">
										{video.title}
									</h3>
								</div>
							</Link>
						);
					})}
				</div>
			</div>
		</section>
	);
}
