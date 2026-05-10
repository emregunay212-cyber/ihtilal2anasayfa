"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
	FaTachometerAlt,
	FaNewspaper,
	FaImages,
	FaCalendarAlt,
	FaTrophy,
	FaHeadset,
	FaUsers,
	FaSignOutAlt,
	FaExternalLinkAlt,
} from "react-icons/fa";

import { useCMS } from "@/contexts/CMSContext";

import { useAdminAuth } from "@/contexts/AdminAuthContext";
import logoImg from "../../../public/assets/logo.png";

interface NavItem {
	href: string;
	label: string;
	icon: React.ReactNode;
	badgeKey?: "destek";
}

const navItems: NavItem[] = [
	{ href: "/admin", label: "Panel", icon: <FaTachometerAlt size={14} /> },
	{
		href: "/admin/hesaplar",
		label: "Hesaplar",
		icon: <FaUsers size={14} />,
	},
	{
		href: "/admin/haberler",
		label: "Haberler",
		icon: <FaNewspaper size={14} />,
	},
	{
		href: "/admin/etkinlikler",
		label: "Etkinlikler",
		icon: <FaCalendarAlt size={14} />,
	},
	{
		href: "/admin/siralama",
		label: "Sıralama",
		icon: <FaTrophy size={14} />,
	},
	{ href: "/admin/medya", label: "Medya", icon: <FaImages size={14} /> },
	{
		href: "/admin/destek",
		label: "Destek",
		icon: <FaHeadset size={14} />,
		badgeKey: "destek",
	},
];

interface AdminShellProps {
	children: React.ReactNode;
	title: string;
	subtitle?: string;
}

export function AdminShell({ children, title, subtitle }: AdminShellProps) {
	const { session, isReady, logout } = useAdminAuth();
	const { tickets } = useCMS();
	const router = useRouter();
	const pathname = usePathname();

	const openTicketCount = tickets.filter((t) => t.status === "open").length;

	// Redirect to login if not authenticated
	useEffect(() => {
		if (isReady && !session) {
			router.replace("/admin/login");
		}
	}, [isReady, session, router]);

	if (!isReady) {
		return (
			<div className="flex items-center justify-center min-h-screen text-disabledGray text-sm">
				Yükleniyor...
			</div>
		);
	}

	if (!session) {
		return null; // redirecting
	}

	const handleLogout = () => {
		logout();
		router.replace("/admin/login");
	};

	return (
		<div className="flex min-h-screen">
			{/* Sidebar */}
			<aside className="hidden md:flex flex-col w-64 bg-cardBg border-r border-border">
				<div className="p-6 border-b border-border">
					<Link href="/admin" className="flex items-center gap-3 group">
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
								Admin Panel
							</span>
						</div>
					</Link>
				</div>

				<nav className="flex-1 p-4">
					<div className="text-[10px] uppercase tracking-[0.3em] text-disabledGray mb-3 px-3">
						Yönetim
					</div>
					<ul className="flex flex-col gap-1">
						{navItems.map((item) => {
							const isActive =
								item.href === "/admin"
									? pathname === "/admin"
									: pathname?.startsWith(item.href);
							const badge =
								item.badgeKey === "destek" && openTicketCount > 0
									? openTicketCount
									: null;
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
										<span className="flex-1">{item.label}</span>
										{badge !== null && (
											<span className="bg-blood text-bone text-[9px] px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
												{badge}
											</span>
										)}
									</Link>
								</li>
							);
						})}
					</ul>

					<div className="mt-8 pt-8 border-t border-border">
						<div className="text-[10px] uppercase tracking-[0.3em] text-disabledGray mb-3 px-3">
							Site
						</div>
						<Link
							href="/"
							target="_blank"
							className="flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold
							text-disabledGray hover:text-bone transition-colors"
						>
							<FaExternalLinkAlt size={11} className="text-gold/70" />
							Siteyi Görüntüle
						</Link>
					</div>
				</nav>

				{/* User info + logout */}
				<div className="p-4 border-t border-border">
					<div className="bg-darkBg border border-border p-3 mb-2">
						<div className="text-[9px] uppercase tracking-[0.3em] text-disabledGray mb-1">
							Oturum
						</div>
						<div className="text-bone text-sm font-semibold">
							{session.username}
						</div>
					</div>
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

			{/* Main content */}
			<div className="flex-1 flex flex-col">
				{/* Top bar (mobile only — sidebar collapsed) */}
				<header className="md:hidden bg-cardBg border-b border-border p-4 flex items-center justify-between">
					<Link href="/admin" className="font-display text-bone font-bold">
						İHTİLAL<span className="text-blood">II</span>{" "}
						<span className="text-gold/80 text-[9px] uppercase tracking-[0.3em] ml-1">
							Admin
						</span>
					</Link>
					<button
						type="button"
						onClick={handleLogout}
						className="text-disabledGray hover:text-blood text-xs uppercase tracking-widest"
					>
						<FaSignOutAlt size={14} />
					</button>
				</header>

				{/* Mobile bottom nav */}
				<nav className="md:hidden bg-cardBg border-b border-border flex">
					{navItems.map((item) => {
						const isActive =
							item.href === "/admin"
								? pathname === "/admin"
								: pathname?.startsWith(item.href);
						return (
							<Link
								key={item.href}
								href={item.href}
								className={`flex-1 flex flex-col items-center gap-1 py-3 text-[9px] uppercase tracking-[0.2em] font-semibold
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

				{/* Page header */}
				<div className="bg-cardBg border-b border-border px-6 md:px-10 py-8">
					<div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">
						Yönetim Paneli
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

				{/* Page content */}
				<main className="flex-1 p-6 md:p-10 overflow-x-hidden">{children}</main>
			</div>
		</div>
	);
}
