import React from "react";

/**
 * Subtle film grain overlay using SVG noise pattern.
 * Fixed positioned, pointer-events disabled, sits above content but below modals.
 */
export function NoiseOverlay() {
	const noiseSvg =
		"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.7 0 0 0 0 0.65 0 0 0 0 0.55 0 0 0 0.4 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>";

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-[60] opacity-[0.04] mix-blend-overlay"
			style={{ backgroundImage: `url("${noiseSvg}")` }}
		/>
	);
}
