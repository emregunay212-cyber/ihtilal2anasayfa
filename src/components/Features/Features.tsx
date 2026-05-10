import React from "react";
import Image from "next/image";
import {
	FaFire,
	FaShieldAlt,
	FaDragon,
	FaGem,
	FaBalanceScale,
	FaStar,
} from "react-icons/fa";

import dragonWarrior from "../../../public/assets/dragon-warrior.jpg";

interface FeatureCard {
	icon: React.ReactNode;
	title: string;
	description: string;
}

const features: FeatureCard[] = [
	{
		icon: <FaFire size={28} />,
		title: "Modern PvP",
		description:
			"Lycan, Simya ve Kuşak saçmalıkları yok. Saf yetenek ve stratejiye dayalı, modernize edilmiş hasar formülleriyle eski usul PvP zevki.",
	},
	{
		icon: <FaDragon size={28} />,
		title: "Tek Kat Zindanlar",
		description:
			"Şeytan Kulesi, Catacomb, Nemere ve Razador modernize edilmiş tek kat zindan yapısıyla zamanını değil, gücünü sınayacak.",
	},
	{
		icon: <FaBalanceScale size={28} />,
		title: "Sıfırdan Ekonomi",
		description:
			"0 açılış, dengeli yang akışı ve sade itemleştirme. Hiç kimse pazardan baş koparmaz, her şey emekle kazanılır.",
	},
	{
		icon: <FaShieldAlt size={28} />,
		title: "Dengeli Sınıflar",
		description:
			"4 sınıf, 8 alt branş — hepsi modernize edilmiş yetenek ağacıyla dengeli. Hiçbir sınıf imkansız değil, hiçbiri ezici de.",
	},
	{
		icon: <FaGem size={28} />,
		title: "Orta Emek Yapısı",
		description:
			"Hızlı seviye atlama değil, sıkıcı grind de değil. 25x EXP, 10x drop ile dengeli ilerleme — her seviyenin bir anlamı var.",
	},
	{
		icon: <FaStar size={28} />,
		title: "Aktif Geliştirme",
		description:
			"7/24 GM ekibi, haftalık güncellemeler, topluluk odaklı geliştirme. Server canlı kalır, eski usul ölü değil.",
	},
];

export function Features() {
	return (
		<section id="features" className="relative w-full bg-darkBg">
			{/* Cinematic banner */}
			<div className="relative w-full h-72 md:h-96 overflow-hidden border-b border-border">
				<Image
					src={dragonWarrior}
					alt=""
					aria-hidden="true"
					placeholder="blur"
					className="absolute inset-0 w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/40 to-transparent" />
				<div className="absolute inset-0 bg-gradient-to-r from-darkBg/90 via-transparent to-darkBg/40" />

				<div className="relative h-full container mx-auto px-4 flex items-end pb-10">
					<div className="max-w-xl">
						<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
							İhtilal2 · Yapı
						</div>
						<h2 className="font-display text-4xl md:text-5xl font-bold text-bone leading-tight">
							Eski Usul. <span className="text-blood">Yeni Standart.</span>
						</h2>
						<div className="w-16 h-px bg-gold mt-4" />
					</div>
				</div>
			</div>

			<div className="py-20 px-4">
				<div className="container mx-auto">
					<p className="max-w-2xl mx-auto text-disabledGray text-sm leading-7 text-center mb-14">
						Şişirilmiş içerikler ve metaya boğulmuş bir oyun değil —
						sadeleştirilmiş, modernize edilmiş ve dengeli bir Metin2 deneyimi.
					</p>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
						{features.map((feature, index) => (
							<div
								key={index}
								className="group bg-darkBg p-8 flex flex-col gap-4
								hover:bg-cardBg transition-colors duration-300"
							>
								<div className="text-gold/70 group-hover:text-goldLight transition-colors duration-300">
									{feature.icon}
								</div>
								<h3 className="font-display text-bone font-semibold text-xl tracking-wide">
									{feature.title}
								</h3>
								<div className="w-8 h-px bg-blood/60 group-hover:bg-gold transition-colors duration-300" />
								<p className="text-disabledGray text-sm leading-7">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
