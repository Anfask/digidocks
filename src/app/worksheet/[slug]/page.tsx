import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { BASE_URL, generateWorksheetSchema, generateBreadcrumbSchema } from '@/lib/seo';

interface WorksheetData {
    id: string;
    title: string;
    grade: string;
    category: string;
    categorySlug: string;
    description: string;
    learningObjectives: string[];
    downloads: number;
    updatedAt: string;
}

// In a real app, this would fetch from Firebase/DB
async function getWorksheetData(slug: string): Promise<WorksheetData | null> {
    // Mock data based on common slugs
    const worksheets: Record<string, WorksheetData> = {
        'adding-mixed-fractions-math': {
            id: '1',
            title: 'Adding Mixed Fractions Mastery',
            grade: 'Grade 4 - 6',
            category: 'Math',
            categorySlug: 'math',
            description: 'Learn how to add mixed fractions with like and unlike denominators. This worksheet provides step-by-step guidance and plenty of practice problems.',
            learningObjectives: ['Add mixed numbers with common denominators', 'Find least common multiples for unlike denominators', 'Simplify sums to simplest form', 'Convert improper fractions to mixed numbers'],
            downloads: 1540,
            updatedAt: '2024-03-10',
        },
        'area-of-triangles-geometry': {
            id: '2',
            title: 'Calculating the Area of Triangles',
            grade: 'Grade 6 - 8',
            category: 'Math',
            categorySlug: 'math',
            description: 'Master the formula for the area of a triangle (A = 1/2 * b * h). Includes various triangle types including right, acute, and obtuse.',
            learningObjectives: ['Identify base and height in different triangles', 'Apply the area formula correctly', 'Solve real-world geometric problems', 'Understand the relationship between rectangles and triangles'],
            downloads: 980,
            updatedAt: '2024-03-12',
        },
        'fraction-multiplication-grade-5': {
            id: '1',
            title: 'Multiplying Fractions Practice Workbook',
            grade: 'Grade 5',
            category: 'Math',
            categorySlug: 'math',
            description: 'A comprehensive practice sheet for mastering fraction multiplication. Includes 20 problems with varying difficulty levels and visual aids.',
            learningObjectives: [
                'Understand how to multiply two fractions',
                'Simplify resulting fractions to lowest terms',
                'Apply fraction multiplication to word problems',
                'Visualize multiplication through area models'
            ],
            downloads: 1240,
            updatedAt: '2024-03-01',
        },
        // Fallback IDs
        '1': { id: '1', title: 'Adding Mixed Fractions', category: 'Math', categorySlug: 'math', grade: 'Grade 4 - 6', downloads: 1540, updatedAt: '2024-03-10', description: 'Comprehensive adding mixed fractions worksheet.', learningObjectives: [] },
        '2': { id: '2', title: 'Area of Triangles', category: 'Math', categorySlug: 'math', grade: 'Grade 6 - 8', downloads: 980, updatedAt: '2024-03-12', description: 'Comprehensive area of triangles worksheet.', learningObjectives: [] },
    };

    const data = worksheets[slug];
    if (!data) return null;
    return data;
}

export async function generateMetadata({ params }: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params;
    const data = await getWorksheetData(slug);
    if (!data) return { title: 'Worksheet Not Found' };

    const title = `${data.title} (${data.grade}) | Free Printable PDF`;
    const description = `Download the free ${data.title} for ${data.grade} students. Printable, customizable, and high-quality educational resources from DigiDocks.`;

    return {
        title,
        description,
        alternates: { canonical: `${BASE_URL}/worksheet/${slug}` },
        openGraph: {
            title,
            description,
            url: `${BASE_URL}/worksheet/${slug}`,
            images: [`${BASE_URL}/api/og?title=${encodeURIComponent(data.title)}`],
        }
    };
}

export default async function WorksheetLandingPage({ params }: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;
    const data = await getWorksheetData(slug);

    if (!data) {
        // Fallback for demo purposes if slug doesn't match
        // In production, we would use notFound();
    }

    // Default data if slug matches or for demo
    const displayData = data || {
        id: 'demo',
        title: slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        grade: 'Grade 1-8',
        category: 'General',
        categorySlug: 'categories',
        description: 'Download and customize this high-quality educational worksheet. Perfect for classroom activities, homework assignments, and distance learning.',
        learningObjectives: [
            'Master core subject concepts through guided practice',
            'Develop critical thinking and problem-solving skills',
            'Reinforce classroom learning with engaging exercises',
            'Track student progress with measurable outcomes'
        ],
        downloads: 850,
        updatedAt: '2024-03-05',
    };

    const jsonLd = generateWorksheetSchema({
        id: displayData.id,
        title: displayData.title,
        category: displayData.category,
        description: displayData.description,
        downloads: displayData.downloads
    });

    const breadcrumbLd = generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Categories', url: `${BASE_URL}/categories` },
        { name: displayData.category, url: `${BASE_URL}/category/${displayData.categorySlug}` },
        { name: displayData.title, url: `${BASE_URL}/worksheet/${slug}` },
    ]);

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />

            <Navbar />

            <main className="flex-grow pt-8 pb-20 px-6" id="main-content">
                <div className="max-w-6xl mx-auto">

                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/categories" className="hover:text-primary transition-colors">Categories</Link>
                        <span>/</span>
                        <Link href={`/category/${displayData.categorySlug}`} className="hover:text-primary transition-colors">{displayData.category}</Link>
                        <span>/</span>
                        <span className="text-slate-600 font-medium truncate">{displayData.title}</span>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Left: Preview Section */}
                        <div className="lg:col-span-7">
                            <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 p-4 aspect-[4/5.5] relative overflow-hidden group">
                                <div className="absolute inset-0 bg-slate-50 flex items-center justify-center">
                                    {/* Mock Worksheet Content */}
                                    <div className="w-[85%] h-[90%] bg-white shadow-sm border border-slate-200 p-8 flex flex-col gap-6">
                                        <div className="h-4 w-1/3 bg-slate-100 rounded-full" />
                                        <div className="h-8 w-1/2 bg-slate-200 rounded-full" />
                                        <div className="space-y-3 pt-4">
                                            {[...Array(10)].map((_, i) => (
                                                <div key={i} className="flex gap-4">
                                                    <div className="h-4 w-4 bg-slate-100 rounded" />
                                                    <div className="h-4 flex-grow bg-slate-50 rounded" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100">
                                    <Link href={`/editor/${displayData.id}`} className="bg-primary text-white font-extrabold px-10 py-5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all text-lg flex items-center gap-3">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        Edit & Download
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Right: Content Section */}
                        <div className="lg:col-span-5 flex flex-col">
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full w-fit mb-6">
                                {displayData.category} • {displayData.grade}
                            </div>

                            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
                                {displayData.title}
                            </h1>

                            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">{displayData.downloads.toLocaleString()}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Downloads</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Education Safe</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verified</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-500 text-lg leading-relaxed mb-10">
                                {displayData.description}
                            </p>

                            <div className="bg-white rounded-3xl border border-slate-100 p-8 mb-10 shadow-sm">
                                <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-3">
                                    <span className="w-1.5 h-6 bg-primary rounded-full" />
                                    Learning Objectives
                                </h2>
                                <ul className="space-y-4">
                                    {displayData.learningObjectives.map((obj: string, i: number) => (
                                        <li key={i} className="flex gap-4 items-start text-sm text-slate-500">
                                            <svg className="mt-1 shrink-0 text-emerald-500" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                            {obj}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-auto flex flex-col gap-4">
                                <Link href={`/editor/${displayData.id}`} className="bg-primary text-white font-extrabold px-8 py-5 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all active:scale-[0.98] text-center text-lg">
                                    Customize for Your Classroom
                                </Link>
                                <p className="text-center text-xs text-slate-400">
                                    Free for schools and universities. No credit card required.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* SEO-focused Related Section */}
                    <section className="mt-32 border-t border-slate-100 pt-16">
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">More {displayData.category} Worksheets</h2>
                                <p className="text-slate-500">Expand your lesson plans with related resources.</p>
                            </div>
                            <Link href={`/category/${displayData.categorySlug}`} className="text-primary font-bold hover:underline mb-1">View All Categories →</Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* In a real app, map through related worksheets */}
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-lg transition-all">
                                    <div className="aspect-video bg-slate-50 rounded-2xl mb-6" />
                                    <h3 className="font-bold text-slate-900 mb-2">Advanced {displayData.category} Practice {i}</h3>
                                    <Link href="#" className="text-primary text-sm font-bold">Preview Worksheet →</Link>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
