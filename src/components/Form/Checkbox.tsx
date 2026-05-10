import React from "react";
import { FaCheck } from "react-icons/fa";

interface CheckboxProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
	label: React.ReactNode;
	id: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
	function Checkbox({ label, id, className = "", checked, ...rest }, ref) {
		return (
			<label
				htmlFor={id}
				className="flex items-start gap-2.5 cursor-pointer group select-none"
			>
				<span className="relative flex-shrink-0 mt-0.5">
					<input
						ref={ref}
						id={id}
						type="checkbox"
						checked={checked}
						className="sr-only peer"
						{...rest}
					/>
					<span
						className={`
							w-4 h-4 rounded-sm border border-border bg-darkBg
							flex items-center justify-center
							peer-checked:bg-gold peer-checked:border-gold
							peer-focus-visible:ring-2 peer-focus-visible:ring-gold/50
							group-hover:border-gold/60
							transition-colors duration-200
							${className}
						`}
					>
						{checked && <FaCheck size={9} className="text-ink" />}
					</span>
				</span>
				<span className="text-xs text-disabledGray leading-relaxed group-hover:text-bone/80 transition-colors">
					{label}
				</span>
			</label>
		);
	},
);
