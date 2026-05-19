import { MetadataRoute } from 'next'

const BASE_URL = 'https://digidocks.com'

// All subject categories for dynamic generation
const CATEGORIES = [
    'math',
    'science',
    'english',
    'history',
    'geography',
    'art',
    'music',
    'physical-education',
    'social-studies',
    'computer-science',
    'evs',
    'hindi',
]

// Static pages with their priorities and change frequencies
const STATIC_PAGES = [
    { path: '', priority: 1.0, changeFrequency: 'daily' as const },
    { path: '/categories', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/privacy', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/login', priority: 0.3, changeFrequency: 'monthly' as const },
    { path: '/signup', priority: 0.5, changeFrequency: 'monthly' as const },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const lastModified = new Date()

    // Static pages
    const staticRoutes: MetadataRoute.Sitemap = STATIC_PAGES.map(({ path, priority, changeFrequency }) => ({
        url: `${BASE_URL}${path}`,
        lastModified,
        changeFrequency,
        priority,
    }))

    // Dynamic category pages
    const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((slug) => ({
        url: `${BASE_URL}/category/${slug}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }))

    // TODO: Add dynamic worksheet pages from Firestore
    // const worksheets = await getAllWorksheets()
    // const worksheetRoutes = worksheets.map(ws => ({
    //   url: `${BASE_URL}/worksheet/${ws.id}`,
    //   lastModified: ws.created_at.toDate(),
    //   changeFrequency: 'monthly',
    //   priority: 0.7,
    // }))

    return [...staticRoutes, ...categoryRoutes]
}
