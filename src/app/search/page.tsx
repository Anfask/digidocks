"use client";

import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SearchResultCard from '@/components/SearchResultCard';
import { LayoutGrid, List as ListIcon, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || "Math";

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
            <Navbar showSearch={true} searchQuery={query} />

            <main className="flex-grow container max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Breadcrumbs */}
                <div className="text-sm font-medium text-slate-400 mb-8 flex gap-2 items-center">
                    <Link href="/" className="hover:text-[#4353B9] transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-slate-600 font-bold">Search</span>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Sidebar Filters */}
                    <div className="w-full lg:w-64 flex-shrink-0">

                        {/* Grade Level */}
                        <div className="mb-10">
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="font-extrabold text-[#1a202c] tracking-tight uppercase text-sm">GRADE LEVEL</h3>
                                <button className="text-[#4353B9] font-bold text-xs hover:underline transition-all">Clear</button>
                            </div>
                            <div className="space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">Kindergarten</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-[#4353B9] bg-[#4353B9] flex items-center justify-center transition-colors">
                                        <Check size={14} className="text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-900 font-bold transition-colors">Elementary (1-5)</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">Middle School (6-8)</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">High School (9-12)</span>
                                </label>
                            </div>
                        </div>

                        {/* Topic */}
                        <div className="mb-10">
                            <h3 className="font-extrabold text-[#1a202c] tracking-tight uppercase text-sm mb-5">TOPIC</h3>
                            <div className="space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-[#4353B9] bg-[#4353B9] flex items-center justify-center transition-colors">
                                        <Check size={14} className="text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-900 font-bold transition-colors">Algebra</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">Geometry</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">Fractions</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center group-hover:border-[#4353B9] transition-colors"></div>
                                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">Calculus</span>
                                </label>
                            </div>
                        </div>

                        {/* Difficulty */}
                        <div className="mb-10">
                            <h3 className="font-extrabold text-[#1a202c] tracking-tight uppercase text-sm mb-5">DIFFICULTY</h3>
                            <div className="flex gap-2.5">
                                <button className="px-5 py-2 rounded-full border border-slate-200 text-slate-600 font-bold text-sm hover:border-slate-300 transition-colors bg-white hover:bg-slate-50">
                                    Easy
                                </button>
                                <button className="px-5 py-2 rounded-full border border-[#4353B9] text-[#4353B9] font-bold text-sm bg-indigo-50 transition-colors">
                                    Medium
                                </button>
                                <button className="px-5 py-2 rounded-full border border-slate-200 text-slate-600 font-bold text-sm hover:border-slate-300 transition-colors bg-white hover:bg-slate-50">
                                    Hard
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* Main Content */}
                    <div className="flex-1">

                        <h1 className="text-[3.5rem] leading-tight font-extrabold text-[#1a202c] mb-6 tracking-tight">
                            Found 128 results for <span className="text-[#4353B9] italic">&quot;{query}&quot;</span>
                        </h1>

                        {/* Top bar (Sort, Layout) */}
                        <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-200/50">
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-slate-500 font-medium">Sort by:</span>
                                <select className="bg-transparent font-extrabold text-slate-900 focus:outline-none cursor-pointer">
                                    <option>Most Relevant</option>
                                    <option>Newest</option>
                                    <option>Popular</option>
                                </select>
                            </div>

                            <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                                <button className="p-2.5 bg-indigo-50 text-[#4353B9] border-r border-slate-200 hover:bg-indigo-100 transition-colors">
                                    <LayoutGrid size={20} strokeWidth={2.5} />
                                </button>
                                <button className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                                    <ListIcon size={20} strokeWidth={2.5} />
                                </button>
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
                            <SearchResultCard title="Introduction to Fractions" subject="MATH" grade="GRADE 3-5" views="1.2k" previewType="lines" />
                            <SearchResultCard title="Linear Equations Basics" subject="MATH" grade="GRADE 6-8" views="850" previewType="shapes" />
                            <SearchResultCard title="Fun with Addition" subject="MATH" grade="GRADE K-2" views="2.1k" isLiked={true} previewType="shapes" />
                            <SearchResultCard title="Trigonometry Identities" subject="MATH" grade="GRADE 9-12" views="430" previewType="circles" />
                            <SearchResultCard title="Multiplication Mastery" subject="MATH" grade="GRADE 3-5" views="3.4k" previewType="lines" />
                            <SearchResultCard title="Area and Perimeter Quiz" subject="MATH" grade="GRADE 6-8" views="1.7k" previewType="shapes" />
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center items-center gap-3">
                            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 bg-white hover:bg-slate-50 hover:text-slate-600 transition-all font-medium transition-transform active:scale-95 shadow-sm">
                                <ChevronLeft size={20} />
                            </button>

                            <button className="w-12 h-12 rounded-full border border-transparent bg-[#4353B9] text-white flex items-center justify-center font-bold text-lg shadow-md hover:shadow-lg transition-transform active:scale-95">
                                1
                            </button>
                            <button className="w-12 h-12 rounded-full border border-transparent bg-transparent text-slate-600 hover:bg-slate-100 flex items-center justify-center font-bold text-lg transition-colors">
                                2
                            </button>
                            <button className="w-12 h-12 rounded-full border border-transparent bg-transparent text-slate-600 hover:bg-slate-100 flex items-center justify-center font-bold text-lg transition-colors">
                                3
                            </button>
                            <span className="px-1 text-slate-400 text-xl font-bold tracking-widest">...</span>
                            <button className="w-12 h-12 rounded-full border border-transparent bg-transparent text-slate-600 hover:bg-slate-100 flex items-center justify-center font-bold text-lg transition-colors">
                                12
                            </button>

                            <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 bg-white hover:bg-slate-50 transition-all font-bold transition-transform active:scale-95 shadow-sm">
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}

export default function SearchResultsPage() {
    return (
        <Suspense fallback={<div>Loading search results...</div>}>
            <SearchContent />
        </Suspense>
    );
}
