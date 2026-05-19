import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'DigiDocks – Free Educational Worksheets',
        short_name: 'DigiDocks',
        description: 'Download 10,000+ free printable worksheets for schools, teachers, and universities.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#4353B9',
        icons: [
            {
                src: '/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
        categories: ['education', 'utilities'],
        lang: 'en',
        orientation: 'any',
    }
}
