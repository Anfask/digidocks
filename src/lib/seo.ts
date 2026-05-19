/**
 * SEO Utilities for DigiDocks
 * Centralise all metadata, schema generation, and SEO helpers.
 */

export const BASE_URL = 'https://digidocks.com'
export const SITE_NAME = 'DigiDocks'
export const ORG_NAME = 'Safnex'

// ── Category SEO Data ─────────────────────────────────────────────────────
// Extend this map to add/update category-specific SEO without touching pages

export interface CategorySEO {
    title: string
    description: string
    keywords: string[]
    h1: string
    intro: string
}

export const CATEGORY_SEO_MAP: Record<string, CategorySEO> = {
    math: {
        title: 'Free Math Worksheets – Printable Exercises for All Grades',
        description:
            'Download free math worksheets for Grade 1 to Grade 12. Topics include arithmetic, algebra, geometry, fractions, decimals and calculus. Printable PDF.',
        keywords: [
            'free math worksheets', 'printable math exercises', 'algebra worksheets',
            'geometry worksheets', 'arithmetic worksheets', 'fractions worksheets',
            'math worksheets grade 5', 'calculus worksheets',
        ],
        h1: 'Free Math Worksheets',
        intro: 'Explore 2,000+ free printable math worksheets covering arithmetic, algebra, geometry, statistics, and more — for every grade level.',
    },
    science: {
        title: 'Free Science Worksheets – Biology, Chemistry & Physics',
        description:
            'Download free printable science worksheets for schools and universities. Covers biology, chemistry, physics, earth science and environmental science.',
        keywords: [
            'free science worksheets', 'biology worksheets printable', 'chemistry worksheets',
            'physics worksheets free', 'earth science worksheets', 'science worksheets grade 6',
        ],
        h1: 'Free Science Worksheets',
        intro: 'Explore 1,500+ free science worksheets covering biology, chemistry, physics, earth science, and environmental science.',
    },
    english: {
        title: 'Free English Worksheets – Grammar, Reading & Writing',
        description:
            'Download free printable English worksheets for grammar, reading comprehension, vocabulary, and writing skills. Perfect for ESL and native speakers.',
        keywords: [
            'free english worksheets', 'grammar worksheets printable', 'reading comprehension worksheets',
            'vocabulary worksheets', 'writing worksheets', 'ESL worksheets', 'english grade 3 worksheets',
        ],
        h1: 'Free English & Grammar Worksheets',
        intro: 'Explore 1,800+ free English worksheets covering grammar, reading comprehension, vocabulary, and creative writing.',
    },
    history: {
        title: 'Free History Worksheets – World & US History Printables',
        description:
            'Download free history worksheets covering ancient civilizations, world wars, US history, medieval times and modern history for all grade levels.',
        keywords: [
            'free history worksheets', 'world history worksheets', 'US history worksheets',
            'ancient civilization worksheets', 'printable history activities',
        ],
        h1: 'Free History Worksheets',
        intro: 'Explore free history worksheets covering ancient civilizations, world wars, modern history, and more.',
    },
    geography: {
        title: 'Free Geography Worksheets – Maps, Countries & More',
        description:
            'Download free printable geography worksheets on maps, continents, countries, capitals, climate and physical geography for schools.',
        keywords: [
            'free geography worksheets', 'map worksheets printable', 'continents worksheets',
            'countries capitals worksheets', 'physical geography worksheets',
        ],
        h1: 'Free Geography Worksheets',
        intro: 'Explore free geography worksheets on maps, continents, countries, capitals, and physical geography.',
    },
    art: {
        title: 'Free Art Worksheets – Drawing, Color Theory & Art History',
        description:
            'Download free art worksheets for drawing, color theory, art history, and creative projects. Perfect for K-12 art classes.',
        keywords: [
            'free art worksheets', 'drawing worksheets', 'color theory worksheets',
            'art history worksheets', 'creative arts worksheets for schools',
        ],
        h1: 'Free Art Worksheets',
        intro: 'Explore free art worksheets covering drawing, color theory, art history, and creative projects.',
    },
    evs: {
        title: 'Free EVS Worksheets – Environmental Science for Kids',
        description:
            'Download free Environmental Science (EVS) worksheets for primary school students. Covers nature, animals, plants, weather and our planet.',
        keywords: [
            'free EVS worksheets', 'environmental science worksheets', 'EVS grade 2 worksheets',
            'nature worksheets for kids', 'primary school EVS activities',
        ],
        h1: 'Free EVS (Environmental Science) Worksheets',
        intro: 'Explore free EVS worksheets covering nature, animals, plants, weather, and environmental awareness for young learners.',
    },
    hindi: {
        title: 'Free Hindi Worksheets – Grammar, Reading & Writing',
        description:
            'Download free Hindi language worksheets for grammar, reading, and writing practice. Suitable for primary and secondary school students.',
        keywords: [
            'free hindi worksheets', 'hindi grammar worksheets', 'hindi reading worksheets',
            'hindi writing practice', 'hindi worksheets for schools',
        ],
        h1: 'Free Hindi Language Worksheets',
        intro: 'Explore free Hindi worksheets covering grammar, reading comprehension, and writing practice for all levels.',
    },
    'general-knowledge': {
        title: 'Free General Knowledge Worksheets – GK Trivia & Facts',
        description:
            'Download free general knowledge worksheets for kids and students. Topics include world trivia, current affairs, science facts, and civics.',
        keywords: [
            'free general knowledge worksheets', 'GK worksheets for kids', 'world trivia worksheets',
            'current affairs worksheets', 'printable GK activities', 'civics worksheets free',
        ],
        h1: 'Free General Knowledge (GK) Worksheets',
        intro: 'Explore free General Knowledge worksheets covering world trivia, current affairs, science facts, and global awareness.',
    },
}

// ── Helper: Generate Category Page Metadata ──────────────────────────────
export function generateCategoryMetadata(slug: string) {
    const seo = CATEGORY_SEO_MAP[slug.toLowerCase()]
    if (!seo) {
        const title = slug.replace(/-/g, ' ')
        const displayTitle = title.charAt(0).toUpperCase() + title.slice(1)
        return {
            title: `Free ${displayTitle} Worksheets – Printable & Free`,
            description: `Download free ${displayTitle} worksheets for all grade levels. Printable PDF resources for teachers, schools, and universities — always free.`,
            alternates: { canonical: `${BASE_URL}/category/${slug}` },
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: { canonical: `${BASE_URL}/category/${slug}` },
        openGraph: {
            title: seo.title,
            description: seo.description,
            url: `${BASE_URL}/category/${slug}`,
            type: 'website' as const,
        },
        twitter: {
            card: 'summary_large_image' as const,
            title: seo.title,
            description: seo.description,
        },
    }
}

// ── Helper: Generate Worksheet Schema ────────────────────────────────────
export function generateWorksheetSchema(worksheet: {
    id: string
    title: string
    category: string
    description?: string
    thumbnail_url?: string
    downloads?: number
    created_at?: string
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'DigitalDocument',
        '@id': `${BASE_URL}/worksheet/${worksheet.id}`,
        name: worksheet.title,
        description: worksheet.description || `Free printable ${worksheet.title} worksheet for teachers and students.`,
        about: { '@type': 'Thing', name: worksheet.category },
        publisher: { '@type': 'Organization', name: ORG_NAME, url: BASE_URL },
        inLanguage: 'en',
        isAccessibleForFree: true,
        educationalUse: ['Homework', 'Practice', 'ClassActivity'],
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        ...(worksheet.thumbnail_url && { thumbnailUrl: worksheet.thumbnail_url }),
        ...(worksheet.downloads && {
            interactionStatistic: {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/DownloadAction',
                userInteractionCount: worksheet.downloads,
            }
        }),
    }
}

// ── Helper: Generate Category BreadcrumbList Schema───────────────────────
export function generateBreadcrumbSchema(crumbs: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: crumb.name,
            item: crumb.url,
        })),
    }
}

// ── Helper: Generate FAQ Schema ──────────────────────────────────────────
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    }
}
