"use client";

import React from "react";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AuthModals } from "@/components/AuthModal";

import {
	TanitimHero,
	SectionNav,
	TanitimSection,
	GeneralFeatures,
	EnhancementStats,
	MapGallery,
	QuestTable,
	ItemCatalog,
	SystemGrid,
	EventSchedule,
} from "@/components/Tanitim";

export default function TanitimPage() {
	return (
		<>
			<SiteHeader />

			<main>
				<TanitimHero />
				<SectionNav />

				<TanitimSection
					id="ozellikler"
					eyebrow="Genel Bakış"
					title={
						<>
							Server <span className="text-gold">Özellikleri</span>
						</>
					}
					subtitle="Yapı, sistem ve PvP içeriğinin tamamı. İhtilal 2'nin temel taşları."
					background="darkBg"
				>
					<GeneralFeatures />
				</TanitimSection>

				<TanitimSection
					id="efsun"
					eyebrow="İstatistikler"
					title={
						<>
							Efsun <span className="text-blood">Oranları</span>
						</>
					}
					subtitle="Karakter ve ekipman efsunlarının Base / Rare / Epic seviyeleri."
					background="cardBg"
				>
					<EnhancementStats />
				</TanitimSection>

				<TanitimSection
					id="haritalar"
					eyebrow="Dünya"
					title={
						<>
							Keşfedilecek <span className="text-gold">Haritalar</span>
						</>
					}
					subtitle="11 farklı harita, her biri kendine özgü boss, yaratık ve drop'larla. Karta tıkla, detayları gör."
					background="darkBg"
				>
					<MapGallery />
				</TanitimSection>

				<TanitimSection
					id="gorevler"
					eyebrow="Quest Sistemi"
					title={
						<>
							Görev <span className="text-goldLight">Listesi</span>
						</>
					}
					subtitle="Level 86-210 arası tamamlanması gereken ana ve yan görevler."
					background="cardBg"
				>
					<QuestTable />
				</TanitimSection>

				<TanitimSection
					id="donusumler"
					eyebrow="Ekipman"
					title={
						<>
							Dönüşümler &amp; <span className="text-gold">Item Katalogu</span>
						</>
					}
					subtitle="7 kategori, 4 tier (Normal · Master · Mythic · Eternal). Sınıfa özel ekipmanlar."
					background="darkBg"
				>
					<ItemCatalog />
				</TanitimSection>

				<TanitimSection
					id="sistemler"
					eyebrow="Mekanikler"
					title={
						<>
							Server <span className="text-blood">Sistemleri</span>
						</>
					}
					subtitle="Güvenlik, ekonomi, PvP ve QoL — 18 farklı sistem ile hayat kolaylığı."
					background="cardBg"
				>
					<SystemGrid />
				</TanitimSection>

				<TanitimSection
					id="etkinlikler"
					eyebrow="Takvim"
					title={
						<>
							Haftalık <span className="text-gold">Etkinlikler</span>
						</>
					}
					subtitle="15 farklı etkinlik. Günlük, haftalık ve sezonsal. PvP, lonca, boss ve daha fazlası."
					background="darkBg"
				>
					<EventSchedule />
				</TanitimSection>
			</main>

			<SiteFooter />
			<AuthModals />
		</>
	);
}
