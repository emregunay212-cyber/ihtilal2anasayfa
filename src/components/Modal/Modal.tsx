"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { FaTimes } from "react-icons/fa";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
	ariaLabel: string;
}

const FOCUSABLE_SELECTOR =
	'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({ isOpen, onClose, children, ariaLabel }: ModalProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	// Body scroll lock
	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	// ESC + Tab focus trap
	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				onClose();
				return;
			}
			if (e.key !== "Tab") return;

			const root = containerRef.current;
			if (!root) return;
			const focusables = Array.from(
				root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
			).filter((el) => !el.hasAttribute("disabled"));
			if (focusables.length === 0) return;

			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			const active = document.activeElement as HTMLElement | null;

			if (e.shiftKey && active === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && active === last) {
				e.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [isOpen, onClose]);

	// Auto-focus first input
	useEffect(() => {
		if (!isOpen) return;
		const root = containerRef.current;
		if (!root) return;
		const firstInput = root.querySelector<HTMLElement>("input, button");
		firstInput?.focus();
	}, [isOpen]);

	const handleBackdropClick = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			if (e.target === e.currentTarget) onClose();
		},
		[onClose],
	);

	if (!isOpen) return null;

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label={ariaLabel}
			ref={containerRef}
			onClick={handleBackdropClick}
			className="fixed inset-0 z-[100] flex items-center justify-center
			bg-black/85 backdrop-blur-sm animate-fade-in p-0 md:p-6"
		>
			<div
				className="relative w-full md:max-w-4xl h-full md:h-auto md:max-h-[90vh]
				bg-cardBg border-0 md:border md:border-gold/40 md:rounded-md
				shadow-[0_0_60px_rgba(154,26,26,0.25)] overflow-hidden animate-scale-in
				flex flex-col md:flex-row"
			>
				<button
					type="button"
					onClick={onClose}
					aria-label="Kapat"
					className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center
					rounded-full bg-darkBg/60 text-disabledGray border border-border
					hover:text-gold hover:border-gold transition-colors duration-200"
				>
					<FaTimes size={14} />
				</button>
				{children}
			</div>
		</div>
	);
}
