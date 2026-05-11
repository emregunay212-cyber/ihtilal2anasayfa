"use client";

import React from "react";
import Image from "next/image";
import { FaCheck, FaArrowDown } from "react-icons/fa";

import heroBg from "../../../public/assets/hero-throne.jpg";
import { tanitimHeroBullets } from "@/mock/generalFeatures";
import { useAuthModal } from "@/contexts/AuthModalContext";

export function TanitimHero() {
	const { open } = useAuthModal();

	return (
		<section className="relative w-full min-h-[92vh] flex items-center overflow-hidden bg-darkBg">
			<Image
				src={heroBg}
				alt=""
				aria-hidden="true"
				placeholder="blur"
				priority
				className="absolute inset-0 w-full h-full object-cover opacity-40"
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-darkBg/60 via-darkBg/70 to-darkBg" />
			<div className="absolute inset-0 bg-gradient-to-r from-darkBg via-darkBg/60 to-transparent" />

			<div className="relative container mx-auto px-4 py-24">
				<div className="max-w-3xl">
					<div className="text-[10px] uppercase tracking-[0.5em] text-gold/80 mb-4">
						Tanıtım · 1-105 Orta Emek
					</div>
					<h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] text-bone mb-6">
						Fantastik Bir Evrende{" "}
						<span className="text-blood text-shadow-blood">Rekabete</span>{" "}
						<span className="text-gold text-shadow-gold">Hazır Mısın?</span>
					</h1>
					<div className="w-16 h-px bg-gold mb-7" />
					<p className="text-disabledGray text-base md:text-lg leading-8 max-w-2xl mb-10">
						İhtilal 2 sana geniş bir dünya ve sınırsız rekabet sunar.
						Karakterini yarat, canavarlarla savaş, geliş, diğer oyuncularla
						etkileşimde bulun ve rekabete atıl.
					</p>

					<ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12 max-w-2xl">
						{tanitimHeroBullets.map((bullet, i) => (
							<li
								key={i}
								className="flex items-start gap-3 text-sm text-bone leading-6"
							>
								<span className="mt-1 w-5 h-5 flex items-center justify-center border border-gold/60 text-gold flex-shrink-0">
									<FaCheck size={9} />
								</span>
								<span>{bullet}</span>
							</li>
						))}
					</ul>

					<div className="flex flex-col sm:flex-row gap-4">
						<button
							type="button"
							onClick={() => open("register")}
							className="inline-flex items-center justify-center gap-3 px-8 py-4
							bg-blood text-bone font-display font-semibold tracking-widest text-sm uppercase
							border border-blood hover:bg-bloodDark hover:border-gold transition-all duration-200
							animate-gold-glow"
						>
							Şimdi Ücretsiz Hesap Oluştur
						</button>
						<a
							href="#ozellikler"
							className="inline-flex items-center justify-center gap-3 px-8 py-4
							border border-gold/40 text-gold font-display font-semibold tracking-widest text-sm uppercase
							hover:bg-gold/10 hover:border-gold transition-all duration-200"
						>
							İçeriği Keşfet
							<FaArrowDown size={12} />
						</a>
					</div>
				</div>
			</div>

			<div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold/60 animate-pulse-slow">
				<FaArrowDown size={18} />
			</div>
		</section>
	);
}
