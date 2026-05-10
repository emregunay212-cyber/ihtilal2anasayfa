import React from "react";

/**
 * Soft radial dark gradient that frames the viewport edges.
 * Adds atmosphere without hurting readability.
 */
export function Vignette() {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-[55]"
			style={{
				background:
					"radial-gradient(ellipse at center, transparent 50%, rgba(10, 7, 7, 0.6) 100%)",
			}}
		/>
	);
}
