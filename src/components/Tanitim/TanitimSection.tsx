import React from "react";

interface TanitimSectionProps {
	id: string;
	eyebrow: string;
	title: React.ReactNode;
	subtitle?: string;
	background?: "darkBg" | "cardBg";
	children: React.ReactNode;
}

export function TanitimSection({
	id,
	eyebrow,
	title,
	subtitle,
	background = "darkBg",
	children,
}: TanitimSectionProps) {
	const bgClass = background === "darkBg" ? "bg-darkBg" : "bg-cardBg";

	return (
		<section
			id={id}
			className={`scroll-mt-28 w-full ${bgClass} py-20 px-4 border-b border-border`}
		>
			<div className="container mx-auto">
				<div className="text-center mb-14">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-3">
						{eyebrow}
					</div>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-bone">
						{title}
					</h2>
					<div className="w-12 h-px bg-gold mx-auto mt-4" />
					{subtitle && (
						<p className="text-disabledGray max-w-2xl mx-auto text-sm leading-7 mt-5">
							{subtitle}
						</p>
					)}
				</div>
				{children}
			</div>
		</section>
	);
}
