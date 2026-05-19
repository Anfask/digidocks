import Link from 'next/link';

export default function EditorNavbar() {
    return (
        <nav className="h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-50 shrink-0">

            {/* Left side: Logo & Title */}
            <div className="flex items-center gap-3">
                <Link href="/" className="w-10 h-10 bg-[#3F51B5] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                    {/* Using a document icon representing the branding on the editor */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                    </svg>
                </Link>
                <div className="flex flex-col">
                    <h1 className="text-[#1a202c] font-black text-[17px] leading-tight flex items-center gap-2 tracking-tight">
                        Worksheet Editor
                    </h1>
                    <p className="text-gray-400 text-xs font-medium tracking-wide">
                        v2.4.0 • Science_Quiz_Template.pdf
                    </p>
                </div>
            </div>

            {/* Middle: Navigation Links (hidden on mobile mostly) */}
            <div className="hidden md:flex items-center gap-8 font-semibold text-[14px]">
                <button className="text-gray-600 hover:text-gray-900 transition-colors">File</button>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">Edit</button>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">View</button>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">Help</button>
                <div className="w-[1px] h-6 bg-gray-200 mx-2"></div>
            </div>

            {/* Right side: Actions */}
            <div className="flex items-center gap-3">
                <button className="hidden sm:flex items-center justify-center font-bold text-[14px] bg-[#f1f5f9] text-gray-700 hover:bg-[#e2e8f0] px-5 py-2 rounded-full transition-colors hidden md:block">
                    Share
                </button>
                <button className="w-10 h-10 rounded-full bg-[#E0E7FF] text-[#3F51B5] flex items-center justify-center font-bold font-sm border-[2px] border-white shadow-sm hover:scale-105 transition-transform">
                    JD
                </button>
            </div>

        </nav>
    );
}
