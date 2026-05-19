import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/hooks/useAuth'
import { Toaster } from 'react-hot-toast'
import OfflineBanner from '@/components/OfflineBanner'

const figtree = Figtree({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',  // Prevent FOIT — improves CLS
    variable: '--font-figtree',
})

const BASE_URL = 'https://digidocks.com'

export const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),

    // ── Primary SEO ──────────────────────────────────────────────────
    title: {
        default: 'DigiDocks – Free Educational Worksheets for Teachers, Schools & Universities',
        template: '%s | DigiDocks',
    },
    description:
        'Download and customize 10,000+ free printable educational worksheets for Math, Science, English, and more. Designed for teachers, schools, and universities. No subscription — always free.',
    keywords: [
        'free educational worksheets',
        'printable worksheets for teachers',
        'school worksheets download',
        'math worksheets free',
        'science worksheets printable',
        'english worksheets for students',
        'worksheet download platform for schools',
        'free worksheets for universities',
        'DigiDocks worksheets',
        'educational resources for educators',
        'free classroom resources',
        'grade worksheets PDF',
    ],
    authors: [{ name: 'Safnex', url: BASE_URL }],
    creator: 'Safnex',
    publisher: 'Safnex',
    category: 'Education',

    // ── Robots ───────────────────────────────────────────────────────
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },

    // ── Canonical ────────────────────────────────────────────────────
    alternates: {
        canonical: BASE_URL,
        languages: {
            'en-US': `${BASE_URL}/en-US`,
            'en-GB': `${BASE_URL}/en-GB`,
            'x-default': BASE_URL,
        },
    },

    // ── Open Graph ───────────────────────────────────────────────────
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: BASE_URL,
        siteName: 'DigiDocks',
        title: 'DigiDocks – Free Educational Worksheets for Teachers & Schools',
        description:
            'Download 10,000+ free printable worksheets for Math, Science, English and more. Built for teachers, schools, and universities by Safnex.',
        images: [
            {
                url: `${BASE_URL}/og-image.png`,
                width: 1200,
                height: 630,
                alt: 'DigiDocks – Free Educational Worksheets Platform',
                type: 'image/png',
            },
        ],
    },

    // ── Twitter / X Cards ────────────────────────────────────────────
    twitter: {
        card: 'summary_large_image',
        site: '@digidocks',
        creator: '@safnex',
        title: 'DigiDocks – Free Educational Worksheets for Schools',
        description:
            'Download 10,000+ free printable worksheets for every subject and grade. Completely free — no subscription needed.',
        images: [`${BASE_URL}/og-image.png`],
    },

    // ── App / PWA Meta ───────────────────────────────────────────────
    applicationName: 'DigiDocks',
    appleWebApp: {
        capable: true,
        title: 'DigiDocks',
        statusBarStyle: 'default',
    },
    formatDetection: {
        telephone: false,
    },
    manifest: '/manifest.json',

    // ── Verification ─────────────────────────────────────────────────
    verification: {
        google: 'YOUR_GOOGLE_SITE_VERIFICATION_CODE', // Replace after Search Console setup
        // bing: 'YOUR_BING_VERIFICATION_CODE',
    },
}

// ── Global JSON-LD Schema ──────────────────────────────────────────────────
const globalSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': `${BASE_URL}/#organization`,
            name: 'Safnex',
            url: BASE_URL,
            logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/logo.png`,
                width: 512,
                height: 512,
            },
            description: 'Safnex is the parent company behind DigiDocks, a free educational worksheet platform for schools, universities, and educators.',
            sameAs: [],
        },
        {
            '@type': 'WebSite',
            '@id': `${BASE_URL}/#website`,
            url: BASE_URL,
            name: 'DigiDocks',
            description: 'Free educational worksheets for teachers, schools, and universities.',
            publisher: { '@id': `${BASE_URL}/#organization` },
            inLanguage: 'en-US',
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
            },
        },
        {
            '@type': 'WebApplication',
            '@id': `${BASE_URL}/#app`,
            name: 'DigiDocks',
            url: BASE_URL,
            applicationCategory: 'EducationApplication',
            operatingSystem: 'Web',
            offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                description: 'Completely free. No subscription required.',
            },
            featureList: [
                'Free worksheet downloads',
                'Math worksheets',
                'Science worksheets',
                'English worksheets',
                'School branding tools',
                'Multiple grade levels',
            ],
        },
    ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={figtree.variable}>
            <head>
                {/* Preconnect to external resources for performance */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link rel="preconnect" href="https://firebasestorage.googleapis.com" />

                {/* DNS Prefetch */}
                <link rel="dns-prefetch" href="https://www.google-analytics.com" />

                {/* Favicon set */}
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

                {/* Theme color for mobile browsers */}
                <meta name="theme-color" content="#4353B9" />

                {/* Global JSON-LD Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
                />
            </head>
            <body className={figtree.className}>
                <AuthProvider>
                    <Toaster position="top-right" />
                    <OfflineBanner />
                    {children}
                </AuthProvider>
            </body>
        </html>
    )
}
