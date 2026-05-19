import Link from 'next/link';
import Image from 'next/image';

interface WorksheetCardProps {
    id: string;
    slug?: string;
    title: string;
    subcategory?: string;
    image_url?: string;
    tagColor?: string;
    grade?: string;
    pages?: number;
}

export default function WorksheetCard({ id, slug, title, subcategory, image_url, tagColor, grade = 'Grade x-y', pages = 1 }: WorksheetCardProps) {
    const landingHref = `/worksheet/${slug || id}`;
    const editorHref = `/editor/${id}`;

    return (
        <div className="group min-w-[280px] w-[280px] sm:min-w-[320px] sm:w-[320px] snap-start flex flex-col transition-all duration-300">
            {/* Image Container / Link to Landing Page */}
            <div className="relative h-[400px] w-full bg-[#f1f4f8] rounded-[32px] overflow-hidden mb-6 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]">
                {/* Landing Page Link - covers the whole area */}
                <Link
                    href={landingHref}
                    className="absolute inset-0 z-0"
                    aria-label={`View details and preview of ${title}`}
                >
                    {image_url ? (
                        <Image
                            src={image_url}
                            alt={`${title} worksheet preview`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-12 text-slate-200">
                            <svg className="w-16 h-16 opacity-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5z" /><polyline points="10 2 10 10 13 7 16 10 16 2" /></svg>
                            <p className="mt-4 text-[10px] font-bold uppercase tracking-widest opacity-20">Premium Worksheet</p>
                        </div>
                    )}
                </Link>

                {/* Customize Button Overlay on Hover - higher z-index */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px] z-10 pointer-events-none group-hover:pointer-events-auto">
                    <Link
                        href={editorHref}
                        className="bg-white text-[#1a202c] px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl transform translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-105 active:scale-95"
                    >
                        Customize & Download
                    </Link>
                </div>
            </div>

            {/* Content Meta */}
            <div className="px-1 text-left">
                <Link href={landingHref} className="inline-block">
                    <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase mb-3 ${tagColor || 'bg-blue-100 text-blue-600'}`}>
                        {subcategory || 'MATH'}
                    </span>
                </Link>

                <Link href={landingHref}>
                    <h3 className="text-xl font-extrabold text-[#1a202c] tracking-tight leading-snug group-hover:text-[#4353B9] transition-colors cursor-pointer line-clamp-2">
                        {title}
                    </h3>
                </Link>

                <p className="text-slate-400 text-sm font-bold mt-1.5 uppercase tracking-wide">
                    {grade} • {pages} {pages === 1 ? 'Page' : 'Pages'}
                </p>
            </div>
        </div>
    );
}
