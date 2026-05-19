"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Search, ChevronDown, AlignLeft, Triangle, TrendingUp, BarChart2, Calculator, Percent, Box, SquareTerminal } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import WorksheetGridCard from '@/components/WorksheetGridCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CATEGORY_SEO_MAP } from '@/lib/seo';

interface Worksheet {
    id: string;
    title: string;
    category: string;
    subcategory: string;
    tagColor?: string;
    grade_level: string;
    iconType?: string;
    slug?: string;
}

const MOCK_DATA: (Worksheet & { slug: string })[] = [
    { id: '1', slug: 'adding-mixed-fractions-math', title: 'Adding Mixed Fractions', category: 'Math', subcategory: 'ARITHMETIC', tagColor: 'bg-indigo-50 text-indigo-600', grade_level: 'Grade 4 - 6', iconType: 'lines' },
    { id: '2', slug: 'area-of-triangles-geometry', title: 'Area of Triangles', category: 'Math', subcategory: 'GEOMETRY', tagColor: 'bg-blue-50 text-blue-500', grade_level: 'Grade 6 - 8', iconType: 'triangle' },
    { id: '3', slug: 'linear-equations-algebra', title: 'Linear Equations', category: 'Math', subcategory: 'ALGEBRA', tagColor: 'bg-green-50 text-green-500', grade_level: 'Grade 8 - 10', iconType: 'trend' },
    { id: '4', slug: 'mean-median-mode-stats', title: 'Mean, Median, Mode', category: 'Math', subcategory: 'STATISTICS', tagColor: 'bg-amber-50 text-amber-500', grade_level: 'Grade 5 - 7', iconType: 'bar' },
    { id: '5', slug: 'long-division-intro-math', title: 'Long Division Intro', category: 'Math', subcategory: 'ARITHMETIC', tagColor: 'bg-indigo-50 text-indigo-600', grade_level: 'Grade 3 - 5', iconType: 'calc' },
    { id: '6', slug: 'percents-to-decimals-math', title: 'Percents to Decimals', category: 'Math', subcategory: 'NUMBERS', tagColor: 'bg-rose-50 text-rose-500', grade_level: 'Grade 6 - 7', iconType: 'percent' },
    { id: '7', slug: '3d-shape-volume-geometry', title: '3D Shape Volume', category: 'Math', subcategory: 'GEOMETRY', tagColor: 'bg-blue-50 text-blue-500', grade_level: 'Grade 7 - 9', iconType: 'box' },
    { id: '8', slug: 'simplifying-radicals-algebra', title: 'Simplifying Radicals', category: 'Math', subcategory: 'ALGEBRA', tagColor: 'bg-emerald-50 text-emerald-500', grade_level: 'Grade 9 - 11', iconType: 'radical' },
];

export default function CategoryPageClient({ slug }: { slug: string }) {
    const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
    const [loading, setLoading] = useState(true);

    const categoryName = slug.replace(/-/g, ' ');
    const displayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
    const seoData = CATEGORY_SEO_MAP[slug.toLowerCase()];

    useEffect(() => {
        async function fetchWorksheets() {
            try {
                const sheetsRef = collection(db, 'worksheets');
                const searchCategory = displayName;
                const q = query(sheetsRef, where('category', '==', searchCategory), limit(12));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Worksheet));
                    setWorksheets(items);
                } else {
                    setWorksheets(MOCK_DATA);
                }
            } catch (error: any) {
                if (error?.code === 'unavailable') {
                    console.warn("Firestore is offline, falling back to mock data.");
                } else {
                    console.error("Error fetching worksheets:", error);
                }
                setWorksheets(MOCK_DATA);
            } finally {
                setLoading(false);
            }
        }
        fetchWorksheets();
    }, [categoryName, displayName]);

    const getIcon = (type?: string) => {
        switch (type) {
            case 'lines': return <AlignLeft size={32} strokeWidth={1.5} />;
            case 'triangle': return <Triangle size={36} strokeWidth={1} />;
            case 'trend': return <TrendingUp size={36} strokeWidth={1.5} />;
            case 'bar': return <BarChart2 size={36} strokeWidth={1.5} />;
            case 'calc': return <Calculator size={36} strokeWidth={1.5} />;
            case 'percent': return <Percent size={40} strokeWidth={1} />;
            case 'box': return <Box size={36} strokeWidth={1.5} />;
            case 'radical': return <SquareTerminal size={36} strokeWidth={1.5} />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow" id="main-content">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">

                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="mb-6">
                        <ol className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                            <li><Link href="/" className="hover:text-[#4353B9] transition-colors">Home</Link></li>
                            <li><ChevronRight size={14} className="text-gray-400" /></li>
                            <li><Link href="/categories" className="hover:text-[#4353B9] transition-colors">Categories</Link></li>
                            <li><ChevronRight size={14} className="text-gray-400" /></li>
                            <li className="font-semibold text-gray-900">{displayName} Worksheets</li>
                        </ol>
                    </nav>

                    {/* Header */}
                    <div className="mb-10 w-full max-w-4xl">
                        <h1 className="text-[44px] md:text-[56px] font-extrabold text-[#0f172a] tracking-tight mb-4 capitalize leading-none">
                            {seoData?.h1 || `${displayName} Worksheets`}
                        </h1>
                        <p className="text-lg md:text-xl text-gray-500 max-w-[650px] font-normal leading-relaxed">
                            {seoData?.intro || `Create high-quality, custom practice sheets for your classroom or home study. Over 10,000+ combinations available.`}
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="bg-white rounded-[24px] p-2.5 shadow-sm border border-gray-100 flex flex-col xl:flex-row items-center gap-2 mb-12">
                        <form action="/search" method="GET" className="relative flex-grow w-full xl:w-auto flex items-center pl-4 border-b xl:border-b-0 xl:border-r border-gray-100 pb-2 xl:pb-0 h-10">
                            <Search size={20} className="text-gray-400" aria-hidden="true" />
                            <input
                                type="search"
                                name="q"
                                placeholder={`Search ${displayName} worksheets (e.g. Fractions, Equations)`}
                                className="w-full pl-3 pr-4 py-2 bg-transparent text-[15px] focus:outline-none placeholder-gray-400 text-gray-700 font-medium"
                                aria-label={`Search ${displayName} worksheets`}
                            />
                        </form>
                        <div className="flex gap-2 w-full xl:w-auto px-2 overflow-x-auto hide-scrollbars h-10 items-center shrink-0">
                            <button className="flex items-center gap-2 px-4 py-2 text-[14px] font-bold text-gray-700 hover:bg-gray-50 rounded-xl whitespace-nowrap bg-white border border-gray-200 shadow-sm transition-colors">
                                Sub-category <ChevronDown size={14} className="text-gray-400 ml-1" />
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 text-[14px] font-bold text-gray-700 hover:bg-gray-50 rounded-xl whitespace-nowrap bg-white border border-gray-200 shadow-sm transition-colors">
                                Grade Level <ChevronDown size={14} className="text-gray-400 ml-1" />
                            </button>
                        </div>
                        <button className="w-full xl:w-auto bg-[#3F51B5] hover:bg-[#303F9F] text-white font-bold text-[14px] px-8 py-3 rounded-xl xl:ml-auto flex items-center justify-center gap-2 transition-colors shadow-sm shrink-0">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                            Apply Filters
                        </button>
                    </div>

                    {/* Worksheet Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {loading ? (
                            [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                <div key={i} className="bg-white rounded-[24px] p-4 shadow-sm animate-pulse border border-gray-100 flex flex-col h-[400px]">
                                    <div className="bg-[#f8fafc] w-full aspect-[4/5] rounded-[16px] mb-5"></div>
                                    <div className="h-4 bg-gray-200 w-1/4 rounded mb-4"></div>
                                    <div className="h-6 bg-gray-200 w-3/4 rounded mb-2 flex-grow"></div>
                                    <div className="flex justify-between items-center bottom-0">
                                        <div className="h-4 bg-gray-200 w-1/3 rounded"></div>
                                        <div className="h-8 bg-gray-200 w-1/3 rounded-full"></div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            worksheets.map((sheet) => (
                                <WorksheetGridCard
                                    key={sheet.id}
                                    id={sheet.id}
                                    slug={sheet.slug}
                                    title={sheet.title}
                                    tag={sheet.subcategory}
                                    tagColor={sheet.tagColor}
                                    grade={sheet.grade_level}
                                    icon={getIcon(sheet.iconType)}
                                />
                            ))
                        )}
                    </div>

                    {/* Explore Other Subjects */}
                    <div className="mt-16 pt-12 border-t border-gray-100">
                        <h2 className="text-lg font-extrabold text-slate-800 mb-4">Explore Other Subjects</h2>
                        <div className="flex flex-wrap gap-3">
                            {['math', 'science', 'english', 'history', 'geography', 'evs', 'art', 'hindi'].filter(s => s !== slug).map(s => (
                                <Link
                                    key={s}
                                    href={`/category/${s}`}
                                    className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-600 hover:text-[#4353B9] hover:border-[#4353B9]/30 transition-colors capitalize"
                                >
                                    {s.charAt(0).toUpperCase() + s.slice(1)} Worksheets
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-center gap-2 mt-16 mb-10">
                        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors shadow-sm" aria-label="Previous page">
                            <ChevronRight size={18} className="rotate-180" />
                        </button>
                        {[1, 2, 3].map(n => (
                            <button key={n} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm ${n === 1 ? 'bg-[#3F51B5] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:text-[#3F51B5]'}`} aria-label={`Page ${n}`} aria-current={n === 1 ? 'page' : undefined}>
                                {n}
                            </button>
                        ))}
                        <span className="w-6 flex items-center justify-center text-gray-400 tracking-widest font-bold">...</span>
                        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-600 hover:text-[#3F51B5] transition-colors font-bold shadow-sm">12</button>
                        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors shadow-sm" aria-label="Next page">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
