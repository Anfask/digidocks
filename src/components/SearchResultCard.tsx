"use client";

import Link from 'next/link';
import React, { useState } from 'react';
import { Eye, Heart } from 'lucide-react';

interface SearchResultCardProps {
    title: string;
    subject: string;
    grade: string;
    views: string;
    isLiked?: boolean;
    previewType?: 'lines' | 'shapes' | 'circles';
}

export default function SearchResultCard({ title, subject, grade, views, isLiked = false, previewType = 'lines' }: SearchResultCardProps) {
    const [liked, setLiked] = useState(isLiked);

    return (
        <div className="bg-white rounded-[24px] p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group border border-slate-100/80">
            {/* Preview Box */}
            <div className="relative w-full aspect-[4/3] rounded-[16px] mb-5 overflow-hidden">
                {/* Main Link - covers the background */}
                <Link
                    href="/editor/1"
                    className="absolute inset-0 bg-[#f4f6fa] flex flex-col justify-center items-center group-hover:bg-[#eef1f6] transition-colors z-0"
                    aria-label={`View details for ${title}`}
                >
                    <div className="w-[85%] h-[80%] bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex flex-col gap-3 relative opacity-90 text-center">
                        {previewType === 'lines' && (
                            <>
                                <div className="w-1/2 h-3 bg-slate-200 rounded-full"></div>
                                <div className="w-3/4 h-2 bg-slate-100 rounded-full"></div>
                                <div className="w-full h-12 bg-[#f4f6fa] rounded-md mt-2"></div>
                            </>
                        )}
                        {previewType === 'shapes' && (
                            <>
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                                    <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                                </div>
                                <div className="w-full h-16 bg-[#f4f6fa] rounded-md mt-auto"></div>
                            </>
                        )}
                        {previewType === 'circles' && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full border-4 border-[#e2e8f0] flex items-center justify-center">
                                    <div className="w-6 h-6 rounded-full bg-[#cbd5e1]"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </Link>

                {/* Heart Icon - Sibling to Link, with higher z-index */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setLiked(!liked);
                    }}
                    className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                >
                    <Heart size={16} fill={liked ? "#ef4444" : "transparent"} className={liked ? "text-red-500" : "text-slate-400"} />
                </button>
            </div>

            {/* Details */}
            <div className="flex flex-col flex-grow px-2">
                <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-md uppercase text-[10px] font-bold tracking-wider">
                        {subject}
                    </span>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-md uppercase text-[10px] font-bold tracking-wider">
                        {grade}
                    </span>
                </div>

                <Link href="/editor/1">
                    <h3 className="font-extrabold text-[#1a202c] text-[1.1rem] mb-6 flex-grow tracking-tight leading-snug group-hover:text-[#4353B9] transition-colors">
                        {title}
                    </h3>
                </Link>

                <div className="flex items-center justify-between mt-auto pb-1">
                    <div className="flex items-center gap-1.5 text-slate-400">
                        <Eye size={16} strokeWidth={2.5} />
                        <span className="text-sm font-semibold tracking-wide">{views}</span>
                    </div>
                    <Link
                        href="/editor/1"
                        className="border border-[#4353B9] text-[#4353B9] hover:bg-[#4353B9] hover:text-white text-sm font-bold px-5 py-2 rounded-full transition-all active:scale-95 shadow-sm"
                    >
                        Customize
                    </Link>
                </div>
            </div>
        </div>
    );
}
