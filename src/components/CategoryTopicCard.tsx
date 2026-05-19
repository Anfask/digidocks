import React from 'react';
import Link from 'next/link';


export interface CategoryTopicProps {
    title: string;
    description: string;
    assetCount: string;
    icon: React.ReactNode;
    iconBgColor: string;
    iconColor: string;
    tags: string[];
    href: string;
}

export default function CategoryTopicCard({
    title,
    description,
    assetCount,
    icon,
    iconBgColor,
    iconColor,
    tags,
    href
}: CategoryTopicProps) {
    return (
        <Link href={href} className="block group">
            <div className="bg-white rounded-3xl p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 border border-gray-100/50 hover:-translate-y-1 h-full flex flex-col">
                <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${iconBgColor} ${iconColor} group-hover:scale-110 transition-transform duration-300`}>
                        {icon}
                    </div>
                    <span className="text-xs font-bold tracking-wider text-slate-400 uppercase pt-2">
                        {assetCount} ASSETS
                    </span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {title}
                </h3>

                <p className="text-slate-500 mb-8 flex-grow leading-relaxed">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="bg-slate-50 text-slate-600 text-xs font-medium px-4 py-2 rounded-full border border-slate-100"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}
