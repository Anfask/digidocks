/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable image optimization
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'firebasestorage.googleapis.com',
            },
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
            {
                protocol: 'https',
                hostname: '*.googleusercontent.com',
            },
        ],
        minimumCacheTTL: 86400, // 24h cache
    },

    // Enable compression
    compress: true,

    // Enable trailing slash for consistent canonical URLs
    trailingSlash: false,

    // Strict HTTP headers for performance and security
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
            {
                // Cache static assets aggressively
                source: '/(.*)\\.(ico|jpg|jpeg|png|svg|gif|webp|avif|woff|woff2|ttf|otf|eot)',
                headers: [
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                ],
            },

        ];
    },

    // Redirects for SEO-clean URLs
    async redirects() {
        return [
            {
                source: '/category',
                destination: '/categories',
                permanent: true,
            },
        ];
    },

    // Experimental features for performance
    experimental: {
        // optimizeCss: true, // Requires 'critters' package
    },
}

export default nextConfig;
