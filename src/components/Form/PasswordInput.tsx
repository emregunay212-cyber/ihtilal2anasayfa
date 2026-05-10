"use client";

import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

interface PasswordInputProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
	label: string;
	id: string;
	error?: string;
}

export const PasswordInput = React.forwardRef<
	HTMLInputElement,
	PasswordInputProps
>(function PasswordInput({ label, id, error, className = "", ...rest }, ref) {
	const [visible, setVisible] = useState(false);

	return (
		<div className="flex flex-col gap-1.5 w-full">
			<label
				htmlFor={id}
				className="text-xs uppercase tracking-widest text-disabledGray font-semibold"
			>
				{label}
			</label>
			<div className="relative">
				<input
					ref={ref}
					id={id}
					type={visible ? "text" : "password"}
					className={`
						w-full bg-transparent text-bone placeholder:text-disabledGray/50
						border-0 border-b border-border
						px-0 py-2.5 pr-8 text-sm
						focus:outline-none focus:border-gold
						transition-colors duration-200
						disabled:opacity-50
						${error ? "border-blood" : ""}
						${className}
					`}
					aria-invalid={!!error}
					aria-describedby={error ? `${id}-error` : undefined}
					{...rest}
				/>
				<button
					type="button"
					onClick={() => setVisible((v) => !v)}
					tabIndex={-1}
					aria-label={visible ? "Şifreyi gizle" : "Şifreyi göster"}
					className="absolute right-0 top-1/2 -translate-y-1/2 text-disabledGray
					hover:text-gold transition-colors duration-200 p-1"
				>
					{visible ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
				</button>
			</div>
			{error && (
				<span id={`${id}-error`} className="text-xs text-blood font-medium">
					{error}
				</span>
			)}
		</div>
	);
});
