import Link from "next/link";
import React from "react";
import { menuOptions } from "@/mock/menuOptions";

interface MenuProps {
	openMenu: boolean;
}

export const Menu = ({ openMenu }: MenuProps) => {
	return (
		<nav
			className={`
				flex-col gap-2 p-4 bg-darkBg border-b border-border
				lg:flex lg:flex-row lg:items-center lg:gap-8 lg:p-0 lg:bg-transparent lg:border-0
				${openMenu ? "flex" : "hidden lg:flex"}
			`}
		>
			<ul className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-9">
				{menuOptions.map((option) => (
					<li key={option.id}>
						<Link
							href={option.url}
							aria-label={option.arialabel}
							className="text-disabledGray hover:text-gold font-medium text-xs
							uppercase tracking-[0.25em] transition-colors duration-200
							py-2 lg:py-0 block"
						>
							{option.name}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
};
