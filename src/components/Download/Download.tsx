"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
	FaDownload,
	FaWindows,
	FaDiscord,
	FaCheckCircle,
} from "react-icons/fa";

import { useAuthModal } from "@/contexts/AuthModalContext";
import { downloadMirrors } from "@/mock/downloadMirrors";
import fourClasses from "../../../public/assets/four-classes.jpg";

const speedColor: Record<string, string> = {
	Hızlı: "text-green",
	Orta: "text-gold",
	Yavaş: "text-disabledGray",
};

export function Download() {
	const { open } = useAuthModal();

	return (
		<section id="download" className="relative w-full overflow-hidden">
			<Image
				src={fourClasses}
				alt=""
				aria-hidden="true"
				placeholder="blur"
				className="absolute inset-0 w-full h-full object-cover opacity-15"
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-darkBg via-darkBg/95 to-darkBg" />
			<div className="absolute inset-0 bg-darkBg/70" />

			<div className="relative py-20 md:py-28 px-4">
				<div className="container mx-auto text-center">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						Oyuna Başla
					</div>
					<h2 className="font-display text-4xl md:text-5xl font-bold text-bone mb-3">
						Hemen <span className="text-blood">Oyna</span>
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4 mb-6" />
					<p className="text-disabledGray max-w-xl mx-auto text-sm leading-7 mb-12">
						İstemciyi indir, kayıt ol ve dakikalar içinde savaşa katıl. Tamamen
						ücretsiz.
					</p>

					<div className="flex flex-col sm:flex-row justify-center gap-3 mb-14 max-w-md mx-auto">
						<Link
							href="#mirrors"
							className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-blood
							text-bone font-semibold uppercase tracking-widest text-sm rounded-sm
							border border-blood hover:bg-gold hover:text-ink hover:border-gold
							active:scale-[0.98] transition-all duration-200 flex-1"
						>
							<FaDownload size={16} />
							İstemciyi İndir
						</Link>
						<button
							type="button"
							onClick={() => open("register")}
							className="inline-flex items-center justify-center gap-3 px-8 py-4
							bg-transparent border border-bone/30 text-bone font-semibold
							uppercase tracking-widest text-sm rounded-sm
							hover:border-gold hover:text-gold active:scale-[0.98]
							transition-all duration-200 flex-1"
						>
							<FaWindows size={16} />
							Kayıt Ol
						</button>
					</div>

					{/* Mirror list */}
					<div id="mirrors" className="max-w-3xl mx-auto mb-14">
						<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-4">
							İndirme Sunucuları
						</div>
						<div className="bg-cardBg/80 backdrop-blur border border-border">
							<div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-disabledGray border-b border-border">
								<span className="col-span-1">#</span>
								<span className="col-span-5 text-left">Sunucu</span>
								<span className="col-span-2 hidden md:block text-center">
									Hız
								</span>
								<span className="col-span-2 hidden md:block text-center">
									Boyut
								</span>
								<span className="col-span-6 md:col-span-2 text-right">
									İndir
								</span>
							</div>
							{downloadMirrors.map((mirror, index) => (
								<div
									key={mirror.name}
									className="grid grid-cols-12 px-5 py-4 items-center border-b border-border last:border-0
									hover:bg-darkBg/60 transition-colors group"
								>
									<div className="col-span-1 text-disabledGray font-display text-sm">
										{index + 1}
									</div>
									<div className="col-span-5 text-left">
										<div className="text-bone text-sm font-semibold">
											{mirror.name}
										</div>
										<div className="md:hidden text-xs text-disabledGray mt-0.5">
											<span className={speedColor[mirror.speed]}>
												{mirror.speed}
											</span>
											{" · "}
											<span>{mirror.size}</span>
										</div>
									</div>
									<div
										className={`hidden md:block col-span-2 text-center text-xs uppercase tracking-widest font-semibold ${
											speedColor[mirror.speed]
										}`}
									>
										{mirror.speed}
									</div>
									<div className="hidden md:block col-span-2 text-center text-disabledGray text-xs">
										{mirror.size}
									</div>
									<div className="col-span-6 md:col-span-2 flex justify-end">
										<Link
											href={mirror.url}
											className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]
											text-gold border border-gold/40 px-3 py-1.5
											hover:bg-gold hover:text-ink transition-all duration-200"
										>
											<FaDownload size={10} />
											İndir
										</Link>
									</div>
								</div>
							))}
						</div>

						{/* Verification hint */}
						<div className="mt-4 flex items-center justify-center gap-2 text-xs text-disabledGray">
							<FaCheckCircle size={11} className="text-green" />
							<span>
								MD5: <span className="text-bone font-mono">a3f8c91...</span> ·
								Tüm sürümler doğrulandı
							</span>
						</div>
					</div>

					<div className="max-w-2xl mx-auto bg-cardBg/80 backdrop-blur border border-border p-8">
						<h3 className="font-display text-bone font-semibold mb-3 flex items-center justify-center gap-2 text-lg">
							<FaDiscord className="text-[#5865F2]" size={20} />
							Topluluğa Katıl
						</h3>
						<p className="text-disabledGray text-sm mb-6 leading-relaxed">
							Discord sunucumuza katılarak GM ekibiyle iletişime geç,
							duyurulardan haberdar ol ve diğer oyuncularla tanış.
						</p>
						<Link
							href="#"
							className="inline-flex items-center gap-2 px-6 py-3 bg-[#5865F2]
							rounded-sm text-white text-xs uppercase tracking-widest font-semibold
							hover:brightness-110 active:scale-[0.98] transition-all duration-200"
						>
							<FaDiscord size={14} />
							Discord&apos;a Katıl
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
