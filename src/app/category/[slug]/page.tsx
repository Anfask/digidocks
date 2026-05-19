/**
 * SERVER COMPONENT — handles dynamic SEO metadata for category pages.
 * The actual interactive UI lives in CategoryPageClient.tsx.
 */
import { Metadata } from 'next'
import { generateCategoryMetadata, generateBreadcrumbSchema, BASE_URL, CATEGORY_SEO_MAP } from '@/lib/seo'
import CategoryPageClient from './CategoryPageClient'

interface Props {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// ── Dynamic Metadata ─────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    return generateCategoryMetadata(slug)
}

// ── Static Params for SSG ─────────────────────────────────────────────────
export async function generateStaticParams() {
    return Object.keys(CATEGORY_SEO_MAP).map(slug => ({ slug }))
}

// ── Page ─────────────────────────────────────────────────────────────────
export default async function CategoryPage({ params }: Props) {
    const { slug } = await params
    const categoryName = slug.replace(/-/g, ' ')
    const displayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1)

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Categories', url: `${BASE_URL}/categories` },
        { name: `${displayName} Worksheets`, url: `${BASE_URL}/category/${slug}` },
    ])

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <CategoryPageClient slug={slug} />
        </>
    )
}
