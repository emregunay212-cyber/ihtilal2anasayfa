import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string;
	id: string;
	error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
	function Input({ label, id, error, className = "", ...rest }, ref) {
		return (
			<div className="flex flex-col gap-1.5 w-full">
				<label
					htmlFor={id}
					className="text-xs uppercase tracking-widest text-disabledGray font-semibold"
				>
					{label}
				</label>
				<input
					ref={ref}
					id={id}
					className={`
						w-full bg-transparent text-bone placeholder:text-disabledGray/50
						border-0 border-b border-border
						px-0 py-2.5 text-sm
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
				{error && (
					<span id={`${id}-error`} className="text-xs text-blood font-medium">
						{error}
					</span>
				)}
			</div>
		);
	},
);
