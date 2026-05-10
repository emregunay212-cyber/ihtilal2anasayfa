import React from "react";
import Link from "next/link";
import { FaChevronRight, FaHome } from "react-icons/fa";

interface BreadcrumbItem {
	label: string;
	url?: string;
}

interface PageHeaderProps {
	title: string;
	subtitle?: string;
	eyebrow?: string;
	breadcrumb: BreadcrumbItem[];
}

export function PageHeader({
	title,
	subtitle,
	eyebrow,
	breadcrumb,
}: PageHeaderProps) {
	return (
		<section className="relative w-full bg-cardBg border-b border-border overflow-hidden">
			{/* Atmospheric edge */}
			<div className="absolute inset-0 bg-gradient-to-b from-darkBg/50 via-transparent to-transparent pointer-events-none" />
			<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

			<div className="relative container mx-auto px-4 py-14 md:py-20">
				{/* Breadcrumb */}
				<nav
					aria-label="breadcrumb"
					className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-disabledGray mb-6"
				>
					<Link
						href="/"
						className="flex items-center gap-1.5 hover:text-gold transition-colors"
					>
						<FaHome size={10} />
						<span>Ana Sayfa</span>
					</Link>
					{breadcrumb.map((item, idx) => (
						<React.Fragment key={idx}>
							<FaChevronRight size={8} className="text-border" />
							{item.url ? (
								<Link
									href={item.url}
									className="hover:text-gold transition-colors"
								>
									{item.label}
								</Link>
							) : (
								<span className="text-bone">{item.label}</span>
							)}
						</React.Fragment>
					))}
				</nav>

				{eyebrow && (
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						{eyebrow}
					</div>
				)}
				<h1 className="font-display text-4xl md:text-5xl font-bold text-bone leading-tight">
					{title}
				</h1>
				<div className="w-12 h-px bg-gold mt-5" />
				{subtitle && (
					<p className="text-disabledGray text-sm leading-7 max-w-2xl mt-5">
						{subtitle}
					</p>
				)}
			</div>
		</section>
	);
}
