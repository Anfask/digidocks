import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    const year = new Date().getFullYear();

    const topCategories = [
        { name: 'Math Worksheets', href: '/category/math' },
        { name: 'English Worksheets', href: '/category/english' },
        { name: 'Science Worksheets', href: '/category/science' },
        { name: 'Geography Worksheets', href: '/category/geography' },
        { name: 'History Exercises', href: '/category/history' },
    ];

    return (
        <footer className="bg-white border-t border-slate-100 pt-16 pb-12 mt-auto" role="contentinfo" aria-label="Main navigation footer">
            <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">

                    {/* Brand Column */}
                    <div className="space-y-4 lg:col-span-2 max-w-sm">
                        <Link href="/" className="flex items-center gap-2.5 group mb-4">
                            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-slate-100 bg-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                                <Image
                                    src="/logo.png"
                                    alt="DigiDocks Logo"
                                    width={26}
                                    height={26}
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-extrabold text-[#1a202c] tracking-tight text-lg">DigiDocks</span>
                        </Link>
                        <p className="text-slate-500 text-sm leading-relaxed pr-8">
                            Empowering educators and parents with free, high-quality, and customizable educational worksheets for students worldwide.
                        </p>
                        <div className="flex flex-col gap-2 pt-2">
                            <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">Developed By</p>
                            <a href="https://safnex.com" target="_blank" rel="noopener" className="text-sm font-bold text-slate-700 hover:text-[#4353B9] transition-colors">Safnex</a>
                            <p className="text-xs text-slate-400 font-medium tracking-wide uppercase pt-2">Security Maintained By</p>
                            <a href="https://cyberduce.com" target="_blank" rel="noopener" className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors">Cyberduce</a>
                        </div>
                    </div>

                    {/* Top Clusters (Direct linking for authority) */}
                    <div className="space-y-6">
                        <h4 className="font-bold text-slate-900 text-sm">Top Categories</h4>
                        <ul className="space-y-3">
                            {topCategories.map((cat) => (
                                <li key={cat.href}>
                                    <Link href={cat.href} className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/categories" className="text-[#4353B9] text-sm font-bold hover:underline">
                                    Browse All →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-6">
                        <h4 className="font-bold text-slate-900 text-sm">Resources</h4>
                        <ul className="space-y-3">
                            <li><Link href="/how-it-works" className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">How It Works</Link></li>
                            <li><Link href="/about" className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">About Us</Link></li>
                            <li><Link href="/contact" className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">Help Center</Link></li>
                            <li><Link href="/privacy" className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="text-slate-500 hover:text-[#4353B9] text-sm transition-colors block">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Global Outreach */}
                    <div className="space-y-6">
                        <h4 className="font-bold text-slate-900 text-sm">Global Outreach</h4>
                        <p className="text-slate-500 text-[13px] leading-relaxed">
                            Providing localized educational tools for over 25+ countries.
                        </p>
                        <div className="flex flex-wrap gap-4 text-2xl" aria-label="Supported countries">
                            <span className="cursor-default" title="United States">🇺🇸</span>
                            <span className="cursor-default" title="United Kingdom">🇬🇧</span>
                            <span className="cursor-default" title="Canada">🇨🇦</span>
                            <span className="cursor-default" title="India">🇮🇳</span>
                            <span className="cursor-default" title="Australia">🇦🇺</span>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-100 pt-8">
                    <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
                        <p className="text-slate-400 text-xs">
                            © {year} DigiDocks | A Safnex Project | All rights reserved.
                        </p>
                        <p className="text-[10px] text-slate-300">
                            DigiDocks is not affiliated with any school board unless specified. All content is free for educational use.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="text-slate-400 hover:text-[#4353B9] text-[13px] transition-colors">Privacy</Link>
                        <Link href="/terms" className="text-slate-400 hover:text-[#4353B9] text-[13px] transition-colors">Terms</Link>
                        <Link href="/contact" className="text-slate-400 hover:text-[#4353B9] text-[13px] transition-colors">Support</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
