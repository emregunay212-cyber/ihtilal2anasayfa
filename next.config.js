/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		// Allow data URLs and local /uploads paths
		remotePatterns: [],
		// Increase body size for uploads via API route
		dangerouslyAllowSVG: false,
	},
	// Increase route handler body size for video uploads (50 MB + buffer)
	experimental: {
		serverActions: {
			bodySizeLimit: "60mb",
		},
	},
};

module.exports = nextConfig;
