import type { Metadata } from 'next'
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AdBanner from '@/components/AdBanner';
import CategoryRow from '@/components/CategoryRow';
import Footer from '@/components/Footer';
import { BASE_URL, SITE_NAME } from '@/lib/seo';
import { CheckCircle2, Zap, Shield, Globe } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Free Educational Worksheets for Teachers & Schools – DigiDocks',
    description:
        'Download 10,000+ premium, printable worksheets for Math, Science, English, EVS, and Hindi. Trusted by educators globally. 100% free with no hidden feeds.',
    alternates: {
        canonical: BASE_URL,
    },
    openGraph: {
        title: `${SITE_NAME} – Free Premium Educational Resources`,
        description: 'Empowering schools and teachers with over 10,000+ expert-crafted worksheets. Completely free, high-quality resources.',
        url: BASE_URL,
        type: 'website',
    },
}

// JSON-LD for Homepage — ItemList of popular categories
const homepageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Top Educational Worksheet Subjects',
    description: 'Explore our most popular worksheet categories for K-12 education.',
    numberOfItems: 10,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Math Worksheets', url: `${BASE_URL}/category/math` },
        { '@type': 'ListItem', position: 2, name: 'Science Worksheets', url: `${BASE_URL}/category/science` },
        { '@type': 'ListItem', position: 3, name: 'English Worksheets', url: `${BASE_URL}/category/english` },
        { '@type': 'ListItem', position: 4, name: 'History Worksheets', url: `${BASE_URL}/category/history` },
        { '@type': 'ListItem', position: 5, name: 'Geography Worksheets', url: `${BASE_URL}/category/geography` },
        { '@type': 'ListItem', position: 6, name: 'EVS Worksheets', url: `${BASE_URL}/category/evs` },
        { '@type': 'ListItem', position: 7, name: 'Hindi Worksheets', url: `${BASE_URL}/category/hindi` },
        { '@type': 'ListItem', position: 8, name: 'Art & Design Worksheets', url: `${BASE_URL}/category/art` },
        { '@type': 'ListItem', position: 9, name: 'General Knowledge Worksheets', url: `${BASE_URL}/category/general-knowledge` },
    ],
}

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
            />

            <Navbar />

            <main id="main-content">
                <Hero />

                {/* Trust Signals Section */}
                <section className="bg-slate-50 py-16 border-y border-slate-100">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: <Zap className="w-8 h-8 text-blue-600" />, title: 'Instant Download', desc: 'No signup required. Get PDF worksheets in one click.' },
                                { icon: <Shield className="w-8 h-8 text-emerald-600" />, title: 'Verified Content', desc: 'Expert-reviewed materials following global curriculums.' },
                                { icon: <Globe className="w-8 h-8 text-purple-600" />, title: 'Global Reach', desc: 'Used by schools in over 50+ countries worldwide.' },
                                { icon: <CheckCircle2 className="w-8 h-8 text-orange-600" />, title: '100% Free', desc: 'Our mission is to democratize education resources.' }
                            ].map((feature, idx) => (
                                <div key={idx} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 transition-hover duration-300 hover:shadow-md">
                                    <div className="flex-shrink-0">{feature.icon}</div>
                                    <div>
                                        <h3 className="font-black text-slate-800 text-lg mb-1">{feature.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="container mx-auto px-4 mt-8">
                    <AdBanner placement="hero_banner" />
                </div>

                {/* Content Rows */}
                <div className="space-y-16 pb-20 pt-8 overflow-hidden">
                    <CategoryRow
                        category="math"
                        title="Master Mathematics"
                        description="Engaging arithmetic, algebra, and geometry worksheets for all grade levels."
                        tagColor="bg-blue-100 text-blue-600"
                    />

                    <CategoryRow
                        category="science"
                        title="Science & Discovery"
                        description="Explore biology, chemistry, and physics through visual experiments."
                        tagColor="bg-emerald-100 text-emerald-700"
                    />

                    <CategoryRow
                        category="english"
                        title="Language & Grammar"
                        description="Professional resources for reading comprehension and writing skills."
                        tagColor="bg-purple-100 text-purple-600"
                    />

                    <CategoryRow
                        category="hindi"
                        title="हिंदी भाषा (Hindi)"
                        description="Creative worksheets for Hindi grammar, script, and comprehension."
                        tagColor="bg-fuchsia-100 text-fuchsia-700"
                    />
                </div>

                {/* About/EEAT Section */}
                <section className="bg-[#1a202c] text-white py-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4353B9]/10 skew-x-12 transform translate-x-1/2"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight tracking-tight">
                                    The Premium Hub for <span className="text-[#4353B9]">Digital Workspace</span> Resources
                                </h2>
                                <p className="text-xl text-slate-400 mb-10 leading-relaxed font-medium">
                                    DigiDocks (by Safnex) provides high-quality, free printable resources for schools, educators, and universities. Our mission is to simplify classroom preparation by offering professionally designed worksheets across all major subjects.
                                </p>
                                <ul className="space-y-6">
                                    {[
                                        'No Login Required for Quick Access',
                                        'High-Resolution PDF Prints',
                                        'Aligned with Unified Curriculum Standards',
                                        'Secure Platform by CyberDues Technologies'
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-lg font-bold">
                                            <CheckCircle2 className="text-[#4353B9] w-6 h-6" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-[3rem] border border-white/10 shadow-2xl">
                                <div className="text-center space-y-2 mb-10">
                                    <div className="text-6xl font-black text-[#4353B9]">10K+</div>
                                    <div className="text-xl font-bold text-slate-300">Worksheets Available</div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    {[
                                        { label: 'Users Worldwide', value: '5K+' },
                                        { label: 'Subjects Covered', value: '12+' },
                                        { label: 'Success Rate', value: '99%' },
                                        { label: 'Free Forever', value: '100%' }
                                    ].map((stat, idx) => (
                                        <div key={idx} className="p-6 bg-white/5 rounded-2xl text-center border border-white/5">
                                            <div className="text-3xl font-black mb-1">{stat.value}</div>
                                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
