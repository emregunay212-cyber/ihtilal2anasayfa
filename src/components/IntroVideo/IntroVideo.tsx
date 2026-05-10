"use client";

import React, { useRef, useState } from "react";
import {
	FaPlay,
	FaPause,
	FaVolumeMute,
	FaVolumeUp,
	FaExpand,
} from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";

function isExternalEmbed(url: string): boolean {
	return /^https?:\/\//.test(url);
}

function getYouTubeEmbedSrc(url: string): string | null {
	const match = url.match(
		/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\/\s]+)/,
	);
	return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function getVimeoEmbedSrc(url: string): string | null {
	const match = url.match(/vimeo\.com\/(\d+)/);
	return match ? `https://player.vimeo.com/video/${match[1]}` : null;
}

export function IntroVideo() {
	const { media } = useCMS();
	const intro = media.find(
		(m) => m.type === "video" && m.placement === "intro",
	);

	const videoRef = useRef<HTMLVideoElement>(null);
	const [playing, setPlaying] = useState(false);
	const [muted, setMuted] = useState(true);

	if (!intro) return null;

	const isEmbed = isExternalEmbed(intro.url);
	const ytSrc = isEmbed ? getYouTubeEmbedSrc(intro.url) : null;
	const vimeoSrc = isEmbed ? getVimeoEmbedSrc(intro.url) : null;
	const embedSrc = ytSrc ?? vimeoSrc;

	const togglePlay = () => {
		const v = videoRef.current;
		if (!v) return;
		if (v.paused) {
			v.play();
			setPlaying(true);
		} else {
			v.pause();
			setPlaying(false);
		}
	};

	const toggleMute = () => {
		const v = videoRef.current;
		if (!v) return;
		v.muted = !v.muted;
		setMuted(v.muted);
	};

	const goFullscreen = () => {
		const v = videoRef.current;
		if (!v) return;
		v.requestFullscreen?.();
	};

	return (
		<section
			id="intro-video"
			className="relative w-full bg-darkBg py-20 px-4 border-y border-border overflow-hidden"
		>
			{/* Atmospheric edges */}
			<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
			<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

			<div className="container mx-auto">
				<div className="text-center mb-10">
					<div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						<FaPlay size={9} />
						Tanıtım
					</div>
					<h2 className="font-display text-3xl md:text-5xl font-bold text-bone leading-tight">
						İhtilal2&apos;yi <span className="text-blood">Tanı</span>
					</h2>
					<div className="w-16 h-px bg-gold mx-auto mt-5" />
					<p className="text-disabledGray text-sm leading-7 mt-5 max-w-xl mx-auto">
						1-105 orta emek yapısı, modernize edilmiş PvP ve dengeli ekonomiyle
						gelen yeni nesil Metin2 deneyimini gör.
					</p>
				</div>

				{/* Video player */}
				<div className="max-w-5xl mx-auto">
					<div className="relative aspect-video bg-cardBg border border-gold/30 overflow-hidden group">
						{embedSrc ? (
							// External embed (YouTube / Vimeo)
							<iframe
								src={embedSrc}
								title={intro.name}
								className="absolute inset-0 w-full h-full"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								allowFullScreen
							/>
						) : isEmbed ? (
							// Other external link — fallback to anchor
							<a
								href={intro.url}
								target="_blank"
								rel="noreferrer"
								className="absolute inset-0 flex items-center justify-center bg-cardBg"
							>
								<div className="text-center">
									<FaPlay size={48} className="text-gold mx-auto mb-3" />
									<div className="text-bone font-semibold">{intro.name}</div>
									<div className="text-xs text-disabledGray mt-1">
										Yeni sekmede aç
									</div>
								</div>
							</a>
						) : (
							// Self-hosted video — full custom player
							<>
								<video
									ref={videoRef}
									src={intro.url}
									poster={undefined}
									muted={muted}
									playsInline
									className="absolute inset-0 w-full h-full object-cover"
									onClick={togglePlay}
									onPlay={() => setPlaying(true)}
									onPause={() => setPlaying(false)}
								/>

								{/* Play overlay (when paused) */}
								{!playing && (
									<button
										type="button"
										onClick={togglePlay}
										aria-label="Oynat"
										className="absolute inset-0 flex items-center justify-center bg-ink/40
										hover:bg-ink/30 transition-colors group/play"
									>
										<div
											className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-gold
											flex items-center justify-center text-gold bg-ink/60
											group-hover/play:bg-gold group-hover/play:text-ink
											group-hover/play:scale-110 transition-all duration-300"
										>
											<FaPlay size={28} className="ml-1" />
										</div>
									</button>
								)}

								{/* Custom controls (when playing) */}
								{playing && (
									<div
										className="absolute bottom-0 left-0 right-0 px-4 py-3
										bg-gradient-to-t from-ink to-transparent
										flex items-center gap-3
										opacity-0 group-hover:opacity-100 transition-opacity"
									>
										<button
											type="button"
											onClick={togglePlay}
											aria-label="Duraklat"
											className="w-9 h-9 rounded-full border border-gold/40 bg-ink/60
											flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-colors"
										>
											<FaPause size={11} />
										</button>
										<button
											type="button"
											onClick={toggleMute}
											aria-label={muted ? "Sesi aç" : "Sesi kapat"}
											className="w-9 h-9 rounded-full border border-gold/40 bg-ink/60
											flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-colors"
										>
											{muted ? (
												<FaVolumeMute size={11} />
											) : (
												<FaVolumeUp size={11} />
											)}
										</button>
										<div className="flex-1" />
										<button
											type="button"
											onClick={goFullscreen}
											aria-label="Tam ekran"
											className="w-9 h-9 rounded-full border border-gold/40 bg-ink/60
											flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-colors"
										>
											<FaExpand size={11} />
										</button>
									</div>
								)}
							</>
						)}
					</div>

					{/* Video info strip */}
					<div className="mt-4 flex items-center justify-between gap-3 flex-wrap text-xs">
						<div className="text-disabledGray">
							<span className="text-bone font-semibold">{intro.name}</span>
							<span className="mx-2">·</span>
							<span>İhtilal2 · MMXXVI</span>
						</div>
						<div className="text-[10px] uppercase tracking-[0.25em] text-gold/70">
							{embedSrc ? "External Embed" : "1080p · 60 FPS"}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
