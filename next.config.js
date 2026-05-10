/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "*.public.blob.vercel-storage.com",
			},
		],
		dangerouslyAllowSVG: false,
	},
	experimental: {
		serverActions: {
			bodySizeLimit: "60mb",
		},
		// Bundle these only on server runtime — avoids webpack issues with undici
		serverComponentsExternalPackages: ["@vercel/blob", "@vercel/postgres"],
	},
};

module.exports = nextConfig;
