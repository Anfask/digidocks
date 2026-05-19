"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import {
    Search,
    Calculator,
    Microscope,
    BookOpen,
    Globe2,
    Palette,
    HelpCircle,
    Leaf,
    Languages,
    ScrollText
} from 'lucide-react';
import CategoryTopicCard from '@/components/CategoryTopicCard';

const CATEGORIES_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free Educational Worksheet Categories — DigiDocks',
    description: 'Browse all free printable worksheet categories including Math, Science, English, Geography, Arts and more.',
    numberOfItems: 9,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Mathematics Worksheets', url: 'https://digidocks.com/category/math' },
        { '@type': 'ListItem', position: 2, name: 'Science Worksheets', url: 'https://digidocks.com/category/science' },
        { '@type': 'ListItem', position: 3, name: 'English Worksheets', url: 'https://digidocks.com/category/english' },
        { '@type': 'ListItem', position: 4, name: 'History Worksheets', url: 'https://digidocks.com/category/history' },
        { '@type': 'ListItem', position: 5, name: 'Geography Worksheets', url: 'https://digidocks.com/category/geography' },
        { '@type': 'ListItem', position: 6, name: 'Art Worksheets', url: 'https://digidocks.com/category/art' },
        { '@type': 'ListItem', position: 7, name: 'EVS Worksheets', url: 'https://digidocks.com/category/evs' },
        { '@type': 'ListItem', position: 8, name: 'Hindi Worksheets', url: 'https://digidocks.com/category/hindi' },
        { '@type': 'ListItem', position: 9, name: 'General Knowledge Worksheets', url: 'https://digidocks.com/category/general-knowledge' },
    ],
};

export default function CategoriesPage() {
    const [query, setQuery] = useState("");

    // Search handled by the form action directly

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(CATEGORIES_SCHEMA) }}
            />
            <Navbar />

            <main id="main-content">
                <div className="container mx-auto px-4 pt-16 pb-24 max-w-7xl">

                    {/* Header Section */}
                    <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8 mb-16">
                        <div>
                            <div className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest bg-indigo-100 text-indigo-700 mb-4">
                                Educational Resources
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-black text-[#1a202c] tracking-tight mb-4 leading-tight">
                                Browse <span className="text-[#4353B9]">Subjects</span>
                            </h1>
                            <p className="text-xl text-slate-500 font-medium max-w-xl leading-relaxed">
                                Join 5,000+ educators using DigiDocks to download over 10,000 high-quality worksheets. Completely free, forever.
                            </p>
                        </div>

                        <form action="/search" method="GET" className="relative w-full lg:w-[420px]">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                            <input
                                type="search"
                                name="q"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search for subjects or topics..."
                                className="w-full pl-14 pr-6 py-5 rounded-3xl border border-slate-200 bg-white focus:outline-none focus:ring-4 focus:ring-[#4353B9]/10 focus:border-[#4353B9] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] text-slate-700 placeholder:text-slate-400 text-lg transition-all"
                            />
                        </form>
                    </div>

                    {/* Grid Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        <CategoryTopicCard
                            title="Mathematics"
                            description="Master arithmetic, algebra, geometry, and calculus with visual problems."
                            assetCount="2,450"
                            icon={<Calculator className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-blue-50"
                            iconColor="text-blue-600"
                            href="/category/math"
                            tags={['Algebra', 'Geometry', 'Calculus']}
                        />

                        <CategoryTopicCard
                            title="Science"
                            description="Biology, Chemistry, Physics and Earth Science experiments for all grades."
                            assetCount="1,820"
                            icon={<Microscope className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-emerald-50"
                            iconColor="text-emerald-600"
                            href="/category/science"
                            tags={['Biology', 'Physics', 'Chemistry']}
                        />

                        <CategoryTopicCard
                            title="English"
                            description="Grammar, reading comprehension, and creative writing skills."
                            assetCount="2,100"
                            icon={<BookOpen className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-purple-50"
                            iconColor="text-purple-600"
                            href="/category/english"
                            tags={['Grammar', 'Reading', 'Writing']}
                        />

                        <CategoryTopicCard
                            title="History"
                            description="Explore ancient civilizations, world wars, and modern world history."
                            assetCount="1,150"
                            icon={<ScrollText className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-orange-50"
                            iconColor="text-orange-600"
                            href="/category/history"
                            tags={['Ancient', 'Modern', 'US History']}
                        />

                        <CategoryTopicCard
                            title="Geography"
                            description="Cartography, climate studies, and global culture exploration."
                            assetCount="950"
                            icon={<Globe2 className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-indigo-50"
                            iconColor="text-indigo-600"
                            href="/category/geography"
                            tags={['Maps', 'Continents', 'Climate']}
                        />

                        <CategoryTopicCard
                            title="Art & Design"
                            description="Creative expression, color theory, and art history projects."
                            assetCount="800"
                            icon={<Palette className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-rose-50"
                            iconColor="text-rose-600"
                            href="/category/art"
                            tags={['Drawing', 'Colors', 'History']}
                        />

                        <CategoryTopicCard
                            title="EVS"
                            description="Environmental Science focusing on nature, animals, and the planet."
                            assetCount="700"
                            icon={<Leaf className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-[#ECFDF5]"
                            iconColor="text-[#059669]"
                            href="/category/evs"
                            tags={['Nature', 'Earth', 'Wildlife']}
                        />

                        <CategoryTopicCard
                            title="Hindi"
                            description="Hindi language grammar, script, and reading comprehension."
                            assetCount="650"
                            icon={<Languages className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-fuchsia-50"
                            iconColor="text-fuchsia-600"
                            href="/category/hindi"
                            tags={['Grammar', 'Script', 'Reading']}
                        />

                        <CategoryTopicCard
                            title="General Knowledge"
                            description="Trivia, current affairs, and global knowledge and fun facts."
                            assetCount="1,200"
                            icon={<HelpCircle className="w-7 h-7" strokeWidth={2.5} />}
                            iconBgColor="bg-slate-100"
                            iconColor="text-slate-600"
                            href="/category/general-knowledge"
                            tags={['Trivia', 'Facts', 'Civics']}
                        />

                    </div>

                    {/* Didnt find what you need? Section */}
                    <div className="mt-24 bg-white rounded-[3rem] p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 border border-slate-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.03)]">
                        <div className="max-w-2xl text-center lg:text-left space-y-4">
                            <h2 className="text-4xl font-black text-[#1a202c]">
                                Didn&apos;t find your category?
                            </h2>
                            <p className="text-xl text-slate-500 leading-relaxed font-medium">
                                Our educational specialists add new topics every week. Request a specific subject and we&apos;ll prioritize your needs.
                            </p>
                        </div>
                        <button className="bg-[#4353B9] text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-[#34449F] transition-all whitespace-nowrap shadow-[0_15px_30px_-10px_rgba(67,83,185,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(67,83,185,0.5)] hover:-translate-y-1 active:scale-95 w-full lg:w-auto uppercase tracking-widest">
                            Request Topic
                        </button>
                    </div>

                </div>

            </main>
            <Footer />
        </div>
    );
}
