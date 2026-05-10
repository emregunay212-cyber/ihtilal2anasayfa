"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
	FaTachometerAlt,
	FaUser,
	FaKey,
	FaUsers,
	FaCoins,
	FaHeadset,
	FaSignOutAlt,
	FaArrowLeft,
} from "react-icons/fa";

import { useUserAuth } from "@/contexts/UserAuthContext";
import logoImg from "../../../public/assets/logo.png";

interface NavItem {
	href: string;
	label: string;
	icon: React.ReactNode;
}

const navItems: NavItem[] = [
	{ href: "/panel", label: "Panel", icon: <FaTachometerAlt size={14} /> },
	{
		href: "/panel/karakterler",
		label: "Karakterlerim",
		icon: <FaUsers size={14} />,
	},
	{
		href: "/panel/bilgilerim",
		label: "Hesap Bilgileri",
		icon: <FaUser size={14} />,
	},
	{ href: "/panel/sifre", label: "Şifre Değiştir", icon: <FaKey size={14} /> },
	{ href: "/panel/bakiye", label: "Bakiye", icon: <FaCoins size={14} /> },
	{
		href: "/panel/taleplerim",
		label: "Taleplerim",
		icon: <FaHeadset size={14} />,
	},
];

interface UserPanelShellProps {
	children: React.ReactNode;
	title: string;
	subtitle?: string;
}

export function UserPanelShell({
	children,
	title,
	subtitle,
}: UserPanelShellProps) {
	const { account, isReady, logout } = useUserAuth();
	const router = useRouter();
	const pathname = usePathname();

	useEffect(() => {
		if (isReady && !account) {
			router.replace("/");
		}
	}, [isReady, account, router]);

	if (!isReady) {
		return (
			<div className="flex items-center justify-center min-h-screen text-disabledGray text-sm">
				Yükleniyor...
			</div>
		);
	}

	if (!account) {
		return null; // redirecting
	}

	const handleLogout = () => {
		logout();
		router.replace("/");
	};

	return (
		<div className="flex min-h-screen bg-darkBg">
			<aside className="hidden md:flex flex-col w-64 bg-cardBg border-r border-border">
				<div className="p-6 border-b border-border">
					<Link href="/" className="flex items-center gap-3 group">
						<Image
							src={logoImg}
							alt="İhtilal2"
							width={40}
							height={40}
							className="h-10 w-auto"
						/>
						<div className="flex flex-col leading-none">
							<span className="font-display text-base font-bold text-bone tracking-wider">
								İHTİLAL<span className="text-blood ml-0.5">II</span>
							</span>
							<span className="text-[9px] uppercase tracking-[0.3em] text-gold/80 mt-1">
								Hesap Paneli
							</span>
						</div>
					</Link>
				</div>

				{/* User card */}
				<div className="px-4 py-5 border-b border-border">
					<div className="flex items-center gap-3 mb-3">
						<div className="w-10 h-10 bg-darkBg border border-gold/40 text-gold flex items-center justify-center font-display font-bold text-sm">
							{account.login.charAt(0).toUpperCase()}
						</div>
						<div className="min-w-0 flex-1">
							<div className="text-bone text-sm font-semibold truncate">
								{account.login}
							</div>
							<div className="text-[10px] text-gold/80 uppercase tracking-[0.2em]">
								{account.status === "OK" ? "Aktif" : account.status}
							</div>
						</div>
					</div>
					<div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-disabledGray border-t border-border pt-3">
						<span>Bakiye</span>
						<span className="text-gold font-bold">
							{account.cash.toLocaleString("tr-TR")} ₵
						</span>
					</div>
				</div>

				<nav className="flex-1 p-4">
					<ul className="flex flex-col gap-1">
						{navItems.map((item) => {
							const isActive =
								item.href === "/panel"
									? pathname === "/panel"
									: pathname?.startsWith(item.href);
							return (
								<li key={item.href}>
									<Link
										href={item.href}
										className={`flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold
										transition-colors duration-200 border-l-2
										${
											isActive
												? "bg-darkBg text-gold border-gold"
												: "text-disabledGray border-transparent hover:text-bone hover:bg-darkBg/60"
										}`}
									>
										<span className="text-gold/70">{item.icon}</span>
										{item.label}
									</Link>
								</li>
							);
						})}
					</ul>

					<div className="mt-6 pt-6 border-t border-border">
						<Link
							href="/"
							className="flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold
							text-disabledGray hover:text-bone transition-colors"
						>
							<FaArrowLeft size={11} className="text-gold/70" />
							Siteye Dön
						</Link>
					</div>
				</nav>

				<div className="p-4 border-t border-border">
					<button
						type="button"
						onClick={handleLogout}
						className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-[11px]
						uppercase tracking-[0.25em] font-semibold border border-border
						text-disabledGray hover:text-blood hover:border-blood transition-colors"
					>
						<FaSignOutAlt size={11} />
						Çıkış Yap
					</button>
				</div>
			</aside>

			<div className="flex-1 flex flex-col">
				{/* Mobile top bar */}
				<header className="md:hidden bg-cardBg border-b border-border p-4 flex items-center justify-between">
					<Link href="/" className="font-display text-bone font-bold">
						İHTİLAL<span className="text-blood">II</span>{" "}
						<span className="text-gold/80 text-[9px] uppercase tracking-[0.3em] ml-1">
							Panel
						</span>
					</Link>
					<button
						type="button"
						onClick={handleLogout}
						className="text-disabledGray hover:text-blood text-xs uppercase tracking-widest"
						aria-label="Çıkış"
					>
						<FaSignOutAlt size={14} />
					</button>
				</header>

				{/* Mobile bottom nav (horizontal scroll) */}
				<nav className="md:hidden bg-cardBg border-b border-border flex overflow-x-auto">
					{navItems.map((item) => {
						const isActive =
							item.href === "/panel"
								? pathname === "/panel"
								: pathname?.startsWith(item.href);
						return (
							<Link
								key={item.href}
								href={item.href}
								className={`flex-shrink-0 flex flex-col items-center gap-1 py-3 px-4 text-[9px] uppercase tracking-[0.2em] font-semibold
								border-b-2 transition-colors
								${
									isActive
										? "text-gold border-gold"
										: "text-disabledGray border-transparent hover:text-bone"
								}`}
							>
								{item.icon}
								{item.label}
							</Link>
						);
					})}
				</nav>

				<div className="bg-cardBg border-b border-border px-6 md:px-10 py-8">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">
						Hesap Paneli
					</div>
					<h1 className="font-display text-2xl md:text-3xl font-bold text-bone">
						{title}
					</h1>
					{subtitle && (
						<p className="text-disabledGray text-sm mt-2 leading-relaxed max-w-2xl">
							{subtitle}
						</p>
					)}
				</div>

				<main className="flex-1 p-6 md:p-10">{children}</main>
			</div>
		</div>
	);
}
