import React from "react";
import {
	FaShieldAlt,
	FaSkull,
	FaUsers,
	FaExchangeAlt,
	FaBan,
} from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface RuleSection {
	icon: React.ReactNode;
	title: string;
	rules: string[];
}

const sections: RuleSection[] = [
	{
		icon: <FaShieldAlt size={18} />,
		title: "Genel Kurallar",
		rules: [
			"Hesap bilgilerini kimseyle paylaşma. Çalınan hesaplar için iade yapılmaz.",
			"Çoklu hesap (multi-account) bir oyuncuya en fazla 3 karakter ile sınırlıdır.",
			"GM ekibine küfür ve hakaret kalıcı yasakla sonuçlanır.",
			"Resmi olmayan üçüncü parti yazılım kullanımı yasaktır.",
			"Sunucu içi reklam ve farklı sunucu pazarlaması yasaktır.",
		],
	},
	{
		icon: <FaSkull size={18} />,
		title: "PvP Kuralları",
		rules: [
			"Aynı oyuncuyu sürekli öldürerek ilerlemesini engellemek (kill-stealing) banlanır.",
			"PvP arena dışında 100+ seviye fark olan oyunculara saldırmak yasaktır.",
			"Lonca savaşları sırasında ekstra dış müdahale (luare) hile sayılır.",
			"PvP turnuva sırasında AFK kalmak diskalifiyeye yol açar.",
		],
	},
	{
		icon: <FaUsers size={18} />,
		title: "Lonca & Topluluk",
		rules: [
			"Lonca savaşı sırasında düşman lonca üyelerine küfür yasaktır.",
			"Lonca lideri 14 gün giriş yapmazsa imparatorluk geçişi yapılabilir.",
			"Çoklu lonca üyeliği (alt karakterle) yasaktır.",
			"Topluluk içi tartışma ve yorum kuralları Discord'da geçerlidir.",
		],
	},
	{
		icon: <FaExchangeAlt size={18} />,
		title: "Ticaret & Market",
		rules: [
			"Hesap satışları sadece resmi market üzerinden yapılır.",
			"Oyun içi para (yang) gerçek para karşılığı sadece resmi yetkililerle alınıp satılabilir.",
			"Sahtekarlık (scam) tespiti durumunda kalıcı yasak ve hesap dondurulması uygulanır.",
			"Ticaret sırasında karşı oyuncuyu yanıltıcı bilgi vermek yasaktır.",
		],
	},
	{
		icon: <FaBan size={18} />,
		title: "Hile & Yasaklar",
		rules: [
			"Bot, makro, hız hilesi ve oyun dosyalarına müdahale anında kalıcı banla sonuçlanır.",
			"Dupe (item çoğaltma) tespit edilirse hesap silinir.",
			"Sunucuya zarar verecek (DDoS, exploit) saldırılar yasal işlem ile cevaplanır.",
			"Kural ihlali bildiren oyunculara teşekkür mahiyetinde ödül sunulur.",
		],
	},
];

export default function RulesPage() {
	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Adil Oyun"
				title="Oyun Kuralları"
				subtitle="İhtilal2'de adil ve eğlenceli bir oyun deneyimi için tüm oyuncularımızın aşağıdaki kurallara uyması beklenir. Kurallar son güncellenme tarihi: 5 Mayıs 2026."
				breadcrumb={[{ label: "Oyun Kuralları" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				<div className="max-w-4xl mx-auto flex flex-col gap-px bg-border">
					{sections.map((section, idx) => (
						<section
							key={section.title}
							className="bg-cardBg p-6 md:p-10 hover:bg-darkBg/40 transition-colors"
						>
							<div className="flex items-start gap-4 mb-6">
								<div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gold/40 text-gold">
									{section.icon}
								</div>
								<div>
									<div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">
										Bölüm {idx + 1}
									</div>
									<h2 className="font-display text-2xl text-bone font-bold">
										{section.title}
									</h2>
								</div>
							</div>

							<ol className="flex flex-col gap-3 ml-2">
								{section.rules.map((rule, ruleIdx) => (
									<li
										key={ruleIdx}
										className="flex gap-4 text-sm text-disabledGray leading-relaxed"
									>
										<span className="font-display text-gold/70 font-bold flex-shrink-0 w-7">
											{idx + 1}.{ruleIdx + 1}
										</span>
										<span>{rule}</span>
									</li>
								))}
							</ol>
						</section>
					))}
				</div>

				<p className="text-center text-xs text-disabledGray mt-12 max-w-2xl mx-auto leading-relaxed">
					Kuralların ihlali durumunda GM ekibimiz olayı detaylı inceleyip karar
					verir. İtiraz için <span className="text-gold">Destek</span>{" "}
					sayfasından bize ulaşabilirsin.
				</p>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
