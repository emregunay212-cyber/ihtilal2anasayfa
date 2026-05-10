import React from "react";
import Image from "next/image";

import femaleWarrior from "../../../public/assets/female-warrior.jpg";
import logoImg from "../../../public/assets/logo.png";

interface AuthSidePanelProps {
	title: string;
	subtitle: string;
}

/**
 * Decorative left-side panel shown only on md+ screens inside auth modals.
 * Uses female-warrior asset with gradient overlay, brand logo on top, slogan at bottom.
 */
export function AuthSidePanel({ title, subtitle }: AuthSidePanelProps) {
	return (
		<aside className="hidden md:block relative w-[42%] flex-shrink-0 overflow-hidden">
			<Image
				src={femaleWarrior}
				alt=""
				aria-hidden="true"
				placeholder="blur"
				className="absolute inset-0 w-full h-full object-cover object-top"
			/>
			{/* Color grade overlay (warm dark) */}
			<div className="absolute inset-0 bg-gradient-to-br from-ink/40 via-ink/60 to-ink" />
			{/* Right edge fade into form */}
			<div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-cardBg to-transparent" />

			<div className="relative h-full flex flex-col justify-between p-8">
				{/* Top: brand logo */}
				<div className="flex items-center gap-3">
					<Image
						src={logoImg}
						alt="İhtilal2"
						width={48}
						height={48}
						className="h-12 w-auto"
					/>
					<div className="flex flex-col leading-none">
						<span className="font-display text-base font-bold text-bone tracking-wider">
							İHTİLAL<span className="text-blood ml-0.5">II</span>
						</span>
						<span className="text-[9px] uppercase tracking-[0.3em] text-gold/80 mt-1">
							PvP Server
						</span>
					</div>
				</div>

				{/* Bottom: slogan */}
				<div>
					<div className="space-y-3 mb-8">
						<div className="w-10 h-px bg-gold" />
						<h2 className="font-display text-3xl font-bold text-bone leading-tight">
							{title}
						</h2>
						<p className="text-sm text-disabledGray leading-relaxed max-w-xs">
							{subtitle}
						</p>
					</div>
					<div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold/80">
						<span className="w-1 h-1 rounded-full bg-gold animate-pulse-slow" />
						İhtilal2 · MMXXVI
					</div>
				</div>
			</div>
		</aside>
	);
}
