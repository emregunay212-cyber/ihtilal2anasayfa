"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
	FaBars,
	FaTimes,
	FaDownload,
	FaUser,
	FaSignOutAlt,
} from "react-icons/fa";

import { Menu } from "@/components/Menu";
import { Button } from "@/components/Button";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { useUserAuth } from "@/contexts/UserAuthContext";

import logoImg from "../../../public/assets/logo.png";

export function SiteHeader() {
	const router = useRouter();
	const [openMenu, setOpenMenu] = useState(false);
	const { open } = useAuthModal();
	const { account, isReady, logout } = useUserAuth();

	const handleMenuToggle = () => setOpenMenu((prev) => !prev);
	const handleLogout = () => {
		logout();
		router.push("/");
	};

	const isLoggedIn = isReady && !!account;

	return (
		<header className="sticky top-0 z-50 w-full bg-darkBg/85 backdrop-blur-md border-b border-border">
			<div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
				<Link
					href="/"
					aria-label="İhtilal2 Ana Sayfa"
					className="flex items-center gap-3 group flex-shrink-0"
				>
					<Image
						src={logoImg}
						alt="İhtilal2"
						width={48}
						height={48}
						priority
						className="h-10 w-auto md:h-12 group-hover:brightness-110 transition-all duration-200"
					/>
					<div className="hidden sm:flex flex-col leading-none">
						<span className="font-display text-lg font-bold text-bone tracking-wider">
							İHTİLAL<span className="text-blood ml-0.5">II</span>
						</span>
						<span className="text-[9px] uppercase tracking-[0.3em] text-gold/80 mt-1">
							PvP Server
						</span>
					</div>
				</Link>

				<div className="hidden lg:block flex-1">
					<Menu openMenu={false} />
				</div>

				<div className="flex items-center gap-2 flex-shrink-0">
					<Link
						href="/#download"
						className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-blood
						text-bone text-[11px] uppercase tracking-[0.2em] font-semibold
						rounded-sm border border-blood
						hover:bg-gold hover:text-ink hover:border-gold active:scale-[0.97]
						transition-all duration-200"
					>
						<FaDownload size={11} />
						İndir
					</Link>

					{isLoggedIn ? (
						<>
							<Link
								href="/panel"
								className="hidden sm:inline-flex items-center gap-2 px-4 py-2
								bg-gold/10 border border-gold/40 text-gold text-[11px] uppercase
								tracking-[0.2em] font-semibold rounded-sm
								hover:bg-gold hover:text-ink active:scale-[0.97]
								transition-all duration-200"
							>
								<FaUser size={11} />
								<span className="max-w-[100px] truncate">{account!.login}</span>
							</Link>
							<button
								type="button"
								onClick={handleLogout}
								aria-label="Çıkış"
								title="Çıkış Yap"
								className="hidden sm:inline-flex items-center justify-center w-9 h-9
								bg-transparent border border-bone/30 text-bone
								hover:border-blood hover:text-blood active:scale-[0.97]
								transition-all duration-200"
							>
								<FaSignOutAlt size={12} />
							</button>
						</>
					) : (
						<button
							type="button"
							onClick={() => open("login")}
							className="hidden sm:inline-flex items-center gap-2 px-4 py-2
							bg-transparent border border-bone/30 text-bone text-[11px] uppercase
							tracking-[0.2em] font-semibold rounded-sm
							hover:border-gold hover:text-gold active:scale-[0.97]
							transition-all duration-200"
						>
							Giriş Yap
						</button>
					)}

					<Button
						className="lg:hidden text-bone outline-none p-2"
						onClick={handleMenuToggle}
						ariaLabel="Menü"
					>
						{openMenu ? <FaTimes size={20} /> : <FaBars size={20} />}
					</Button>
				</div>
			</div>

			{openMenu && (
				<div className="lg:hidden border-t border-border">
					<Menu openMenu={openMenu} />
					<div className="flex flex-col gap-2 p-4 border-t border-border">
						{isLoggedIn ? (
							<>
								<Link
									href="/panel"
									onClick={() => setOpenMenu(false)}
									className="inline-flex items-center justify-center gap-2 px-4 py-2.5
									bg-gold/10 border border-gold/40 text-gold
									text-xs uppercase tracking-widest font-semibold rounded-sm"
								>
									<FaUser size={11} />
									Hesap Paneli ({account!.login})
								</Link>
								<button
									type="button"
									onClick={() => {
										setOpenMenu(false);
										handleLogout();
									}}
									className="inline-flex items-center justify-center gap-2 px-4 py-2.5
									border border-bone/30 text-bone
									text-xs uppercase tracking-widest font-semibold rounded-sm
									hover:border-blood hover:text-blood transition-colors"
								>
									<FaSignOutAlt size={11} />
									Çıkış Yap
								</button>
							</>
						) : (
							<div className="flex gap-2">
								<button
									type="button"
									onClick={() => {
										setOpenMenu(false);
										open("login");
									}}
									className="flex-1 px-4 py-2.5 border border-bone/30 text-bone
									text-xs uppercase tracking-widest font-semibold rounded-sm"
								>
									Giriş Yap
								</button>
								<button
									type="button"
									onClick={() => {
										setOpenMenu(false);
										open("register");
									}}
									className="flex-1 px-4 py-2.5 bg-blood text-bone
									text-xs uppercase tracking-widest font-semibold rounded-sm"
								>
									Kayıt Ol
								</button>
							</div>
						)}
					</div>
				</div>
			)}
		</header>
	);
}
