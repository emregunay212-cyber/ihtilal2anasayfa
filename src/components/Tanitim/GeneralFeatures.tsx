import React from "react";
import { FaCheck, FaStar } from "react-icons/fa";

import { generalFeatures } from "@/mock/generalFeatures";

export function GeneralFeatures() {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border">
			{generalFeatures.map((category) => (
				<div
					key={category.title}
					className="bg-darkBg p-6 md:p-8 flex flex-col gap-4"
				>
					<div>
						<h3 className="font-display text-xl md:text-2xl font-bold text-bone tracking-wide">
							{category.title}
						</h3>
						<div className="w-8 h-px bg-gold mt-2 mb-3" />
						{category.subtitle && (
							<p className="text-disabledGray text-xs uppercase tracking-[0.2em] mb-4">
								{category.subtitle}
							</p>
						)}
					</div>

					<ul className="flex flex-col gap-2">
						{category.items.map((item, i) => (
							<li
								key={i}
								className={`flex items-start gap-3 py-2 border-b border-border/40 last:border-0
								${item.highlight ? "text-gold" : "text-bone"}`}
							>
								<span className="mt-1 flex-shrink-0">
									{item.highlight ? (
										<FaStar size={9} className="text-goldLight" />
									) : (
										<FaCheck size={9} className="text-gold/60" />
									)}
								</span>
								<div className="flex-1 flex flex-wrap justify-between items-baseline gap-2 text-sm leading-6">
									<span>{item.label}</span>
									{item.value && (
										<span className="text-xs font-semibold text-gold/90 uppercase tracking-wider">
											{item.value}
										</span>
									)}
								</div>
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
