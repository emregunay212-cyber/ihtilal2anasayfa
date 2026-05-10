"use client";

import React, { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { AuthModals } from "@/components/AuthModal";

interface FaqItem {
	question: string;
	answer: string;
}

interface FaqCategory {
	title: string;
	items: FaqItem[];
}

const categories: FaqCategory[] = [
	{
		title: "Genel",
		items: [
			{
				question: "İhtilal2 ücretli mi?",
				answer:
					"Hayır. İhtilal2 tamamen ücretsizdir. Markette opsiyonel premium ürünler bulunur ama oyuna erişim için ödeme gerekmez.",
			},
			{
				question: "Hangi versiyonu kullanıyorsunuz?",
				answer:
					"Metin2 Turkey 2.x altyapısı üzerinde özel modifikasyonlar ve custom sistemlerle çalışıyoruz.",
			},
			{
				question: "Sunucu ne zaman açıldı?",
				answer:
					"İhtilal2, Mart 2026'da resmi olarak açıldı ve aktif geliştirme altındadır.",
			},
		],
	},
	{
		title: "Hesap & Kayıt",
		items: [
			{
				question: "Kayıt için ne gerekli?",
				answer:
					"Sadece bir kullanıcı adı, e-posta ve şifre. Hesap doğrulama anlık olarak yapılır.",
			},
			{
				question: "Şifremi unuttum, ne yapmalıyım?",
				answer:
					"Giriş ekranındaki 'Şifremi unuttum' linkini kullan. E-postana sıfırlama bağlantısı gönderilecektir.",
			},
			{
				question: "Hesabımı silebilir miyim?",
				answer:
					"Evet, hesap ayarlarından kalıcı silme talebi yapabilirsin. 14 gün bekleme süresi vardır.",
			},
			{
				question: "Birden fazla karakter açabilir miyim?",
				answer:
					"Bir hesap altında en fazla 4 karakter açabilirsin. Aynı oyuncu en fazla 3 hesap kullanabilir.",
			},
		],
	},
	{
		title: "Oyun İçi",
		items: [
			{
				question: "Maksimum seviye nedir?",
				answer:
					"Şu an için maksimum seviye 120'dir. Sezon ilerledikçe seviye artırımları yapılabilir.",
			},
			{
				question: "EXP ve drop oranları nedir?",
				answer:
					"EXP: 100x (1-90), 50x (90-105), 25x (105-120). Drop: normal mob 50x, boss 100x. Yang oranı 50x.",
			},
			{
				question: "Hangi sınıflar var?",
				answer:
					"Klasik 4 sınıf: Savaşçı, Sura, Ninja, Şaman. Her sınıf 2 alt branşa ayrılır.",
			},
			{
				question: "Lonca nasıl kurulur?",
				answer:
					"En az seviye 30 olman ve 200.000 yang ödemen gerekir. Lonca sembolü ve adı seçimi de zorunludur.",
			},
		],
	},
	{
		title: "Ödeme & Market",
		items: [
			{
				question: "Hangi ödeme yöntemleri var?",
				answer:
					"Kredi kartı, havale/EFT, Papara ve kripto para (Bitcoin, USDT) kabul edilmektedir.",
			},
			{
				question: "Bonus sistem nasıl çalışır?",
				answer:
					"Her ödemenin üzerine %10 ile %50 arası bonus eklenir. Yüksek tutarlarda bonus oranı artar.",
			},
			{
				question: "İade politikası nasıl?",
				answer:
					"Kullanılmamış market ürünleri için 7 gün içinde iade talebi yapılabilir.",
			},
		],
	},
	{
		title: "Teknik",
		items: [
			{
				question: "Hangi sistem gereksinimleri?",
				answer:
					"Windows 7/10/11, en az 4GB RAM, 5GB boş disk alanı, internet bağlantısı yeterli.",
			},
			{
				question: "Oyuna giremiyorum, ne yapmalıyım?",
				answer:
					"İstemciyi yönetici olarak çalıştır, antivirüs istisna ekle ve grafik sürücülerini güncelle. Hala sorun varsa Discord'dan destek al.",
			},
			{
				question: "Ping sorunu yaşıyorum?",
				answer:
					"Sunucularımız Almanya'da (Frankfurt) konumlanmıştır. Türkiye'den ortalama 35-50ms ping beklenir.",
			},
		],
	},
];

interface AccordionItemProps {
	item: FaqItem;
	categoryTitle: string;
	itemIndex: number;
}

function AccordionItem({ item, categoryTitle, itemIndex }: AccordionItemProps) {
	const [open, setOpen] = useState(false);
	const id = `faq-${categoryTitle}-${itemIndex}`;

	return (
		<li className="border-b border-border last:border-0">
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				aria-expanded={open}
				aria-controls={id}
				className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left
				hover:bg-darkBg/40 transition-colors group"
			>
				<span className="text-sm md:text-base text-bone font-semibold group-hover:text-gold transition-colors">
					{item.question}
				</span>
				<FaChevronDown
					size={12}
					className={`text-gold flex-shrink-0 transition-transform duration-300 ${
						open ? "rotate-180" : ""
					}`}
				/>
			</button>
			{open && (
				<div
					id={id}
					className="px-5 pb-5 pt-1 text-sm text-disabledGray leading-relaxed animate-fade-in"
				>
					{item.answer}
				</div>
			)}
		</li>
	);
}

export default function FAQPage() {
	return (
		<div className="relative flex flex-col w-full min-h-screen bg-darkBg text-bone">
			<SiteHeader />
			<PageHeader
				eyebrow="Yardım Merkezi"
				title="Sıkça Sorulan Sorular"
				subtitle="Server, hesap, oyun ve teknik konularda en sık sorulan soruların cevapları. Cevabını bulamazsan iletişim sayfasından bize ulaş."
				breadcrumb={[{ label: "SSS" }]}
			/>

			<main className="container mx-auto px-4 py-16">
				<div className="max-w-3xl mx-auto flex flex-col gap-10">
					{categories.map((category) => (
						<section key={category.title}>
							<div className="flex items-center gap-3 mb-5">
								<FaQuestionCircle className="text-gold" size={14} />
								<h2 className="font-display text-xl text-bone font-bold uppercase tracking-[0.2em]">
									{category.title}
								</h2>
								<div className="flex-1 h-px bg-border" />
								<span className="text-xs text-disabledGray">
									{category.items.length} soru
								</span>
							</div>
							<ul className="bg-cardBg border border-border">
								{category.items.map((item, idx) => (
									<AccordionItem
										key={idx}
										item={item}
										categoryTitle={category.title}
										itemIndex={idx}
									/>
								))}
							</ul>
						</section>
					))}
				</div>

				<div className="text-center mt-14">
					<p className="text-disabledGray text-sm mb-4">
						Cevabını bulamadın mı?
					</p>
					<a
						href="/iletisim"
						className="inline-flex items-center gap-2 px-6 py-3 border border-gold/40
						text-gold text-xs uppercase tracking-[0.25em] font-semibold
						hover:bg-gold hover:text-ink transition-all duration-200"
					>
						İletişime Geç
					</a>
				</div>
			</main>

			<SiteFooter />
			<AuthModals />
		</div>
	);
}
