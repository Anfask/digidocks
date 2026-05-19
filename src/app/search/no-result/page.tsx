"use client";

import React, { Suspense } from 'react';
import Link from 'next/link';
import { ChevronRight, Frown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useSearchParams } from 'next/navigation';

function SearchNoResultContent() {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('q') || "Your Search";

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Navbar showSearch={true} searchQuery={searchQuery} />

            {/* Main Content Area */}
            <main className="flex-grow max-w-[1400px] w-full mx-auto px-6 lg:px-12 py-8 flex flex-col">
                {/* Breadcrumb - Spans full width */}
                <div className="flex items-center text-sm text-slate-500 mb-8 w-full">
                    <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span className="text-slate-900 font-medium">Search Results</span>
                </div>

                {/* Search Header - Spans full width */}
                <div className="mb-12 w-full">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-baseline gap-3">
                        &quot;{searchQuery}&quot;
                        <span className="text-xl font-normal text-slate-500">
                            0 Search Results
                        </span>
                    </h1>
                </div>

                {/* Content Section - Filters and Empty State */}
                <div className="flex flex-col lg:flex-row gap-8 flex-grow">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        {/* Grade Level Filter */}
                        <div className="mb-8">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                                GRADE LEVEL
                            </h3>
                            <div className="space-y-3">
                                {['All Grade', 'Pre-K', 'Kindergarten', '1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade', '6th Grade'].map((grade) => (
                                    <label key={grade} className="flex items-center group cursor-pointer">
                                        <div className="relative flex items-center justify-center w-5 h-5 mr-3">
                                            <input
                                                type="checkbox"
                                                defaultChecked={grade === 'All Grade'}
                                                className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-blue-600 checked:border-blue-600 transition-colors cursor-pointer"
                                            />
                                            <svg
                                                className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 group-hover:text-blue-600 transition-colors">
                                            {grade}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Topic Filter */}
                        <div className="mb-8">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                                TOPIC
                            </h3>
                            <div className="space-y-3">
                                {['All Subject', 'Maths', 'Grammar', 'Reading', 'Science', 'Handwriting', 'Vocabulary'].map((subject) => (
                                    <label key={subject} className="flex items-center group cursor-pointer">
                                        <div className="relative flex items-center justify-center w-5 h-5 mr-3">
                                            <input
                                                type="checkbox"
                                                defaultChecked={subject === 'All Subject'}
                                                className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-blue-600 checked:border-blue-600 transition-colors cursor-pointer"
                                            />
                                            <svg
                                                className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 group-hover:text-blue-600 transition-colors">
                                            {subject}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Difficulty Filter */}
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                                DIFFICULTY
                            </h3>
                            <div className="space-y-3">
                                {['All Difficulty', 'Easy', 'Medium', 'Hard'].map((difficulty) => (
                                    <label key={difficulty} className="flex items-center group cursor-pointer">
                                        <div className="relative flex items-center justify-center w-5 h-5 mr-3">
                                            <input
                                                type="checkbox"
                                                defaultChecked={difficulty === 'All Difficulty'}
                                                className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-blue-600 checked:border-blue-600 transition-colors cursor-pointer"
                                            />
                                            <svg
                                                className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 group-hover:text-blue-600 transition-colors">
                                            {difficulty}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Empty State Result */}
                    <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
                        <div className="relative mb-8">
                            {/* Decorative elements behind the icon */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-50 rounded-full blur-xl opacity-60"></div>

                            <div className="relative w-24 h-24 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center -rotate-6 transform transition-transform hover:rotate-0 duration-300">
                                <Frown className="w-12 h-12 text-blue-400" strokeWidth={1.5} />
                            </div>
                            <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-blue-600/10 rounded-full blur-md"></div>
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-3">Oops!</h2>
                        <p className="text-lg text-slate-500 mb-8 max-w-md">
                            We couldn&apos;t find any worksheet matching your search <span className="font-semibold text-slate-700">&quot;{searchQuery}&quot;</span>
                        </p>

                        <Link
                            href="/"
                            className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                        >
                            Go Back Home
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default function SearchNoResultPage() {
    return (
        <Suspense fallback={<div>Loading search results...</div>}>
            <SearchNoResultContent />
        </Suspense>
    );
}
