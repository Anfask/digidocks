import React from 'react';
import Link from 'next/link';

interface WorksheetGridCardProps {
    id: string;
    slug?: string; // SEO-friendly slug
    title: string;
    tag: string;
    tagColor?: string; // e.g. "bg-blue-100 text-blue-600"
    grade: string;
    icon?: React.ReactNode;
}

export default function WorksheetGridCard({ id, slug, title, tag, tagColor = "bg-blue-100 text-blue-600", grade, icon }: WorksheetGridCardProps) {
    // Priority: slug > id
    const href = `/worksheet/${slug || id}`;
    const editorHref = `/editor/${id}`;

    return (
        <div className="bg-white rounded-[24px] p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group border border-gray-100 h-full relative">
            {/* SEO-Friendly Preview Link */}
            <Link
                href={href}
                className="block w-full aspect-[4/5] rounded-[16px] mb-5 group-hover:bg-[#f1f5f9] transition-colors relative overflow-hidden bg-[#f8fafc] flex items-center justify-center"
                aria-label={`View details for ${title}`}
            >
                {/* Decorative Elements */}
                {tag === 'ARITHMETIC' && (
                    <div className="absolute inset-x-8 top-12 bottom-12 flex flex-col gap-4 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                        <div className="w-2/3 h-4 bg-slate-900 rounded-full"></div>
                        <div className="flex gap-4">
                            <div className="w-1/2 h-3 bg-slate-900 rounded-full"></div>
                            <div className="w-1/4 h-3 bg-slate-900 rounded-full"></div>
                        </div>
                        <div className="w-full h-3 bg-slate-900 rounded-full opacity-50"></div>
                        <div className="flex gap-2">
                            <div className="w-1/3 h-3 bg-slate-900 rounded-full"></div>
                            <div className="w-1/2 h-3 bg-slate-900 rounded-full"></div>
                        </div>
                    </div>
                )}

                {icon ? (
                    <div className="text-slate-200 z-10 w-12 h-12 flex items-center justify-center transition-transform group-hover:scale-110 duration-500">
                        {icon}
                    </div>
                ) : (
                    <div className="w-12 h-12 text-slate-100 z-10 group-hover:scale-110 transition-transform duration-500">
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><line x1="12" x2="12" y1="8" y2="16"></line><line x1="8" x2="16" y1="12" y2="12"></line></svg>
                    </div>
                )}
            </Link>

            <div className="flex flex-col flex-grow px-2">
                <div className="mb-3">
                    <span className={`inline-block px-3 py-1 rounded-lg uppercase text-[10px] font-black tracking-widest ${tagColor}`}>
                        {tag}
                    </span>
                </div>

                <Link href={href}>
                    <h3 className="font-extrabold text-slate-900 text-lg mb-6 flex-grow tracking-tight leading-snug group-hover:text-[#4353B9] transition-colors cursor-pointer">
                        {title}
                    </h3>
                </Link>

                <div className="flex items-center justify-between mt-auto pb-1 border-t border-slate-50 pt-4">
                    <span className="text-slate-400 text-xs font-bold tracking-wider uppercase">{grade}</span>
                    <Link
                        href={editorHref}
                        className="bg-[#4353B9] hover:bg-[#3442a0] text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 flex items-center gap-2"
                    >
                        Customize
                    </Link>
                </div>
            </div>
        </div>
    );
}
