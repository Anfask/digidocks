import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Metadata } from 'next';

const FAQ_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Are DigiDocks worksheets really free?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, all educational worksheets on DigiDocks are 100% free to download and customize. We believe premium educational resources should be accessible to all schools and educators without a subscription.',
            },
        },
        {
            '@type': 'Question',
            name: 'How can I brand worksheets for my school?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our interactive worksheet customizer allows you to upload your school logo and name, which will be automatically formatted onto every printed PDF page.',
            },
        },
        {
            '@type': 'Question',
            name: 'What subjects do you cover?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'We currently offer comprehensive printable resources for Math, Science, English, Geography, EVS, and many more, across all grade levels.',
            },
        },
    ],
};

export const metadata: Metadata = {
    title: 'About DigiDocks – Free Educational Worksheets for Schools & Teachers',
    description: 'Learn how DigiDocks provides educators with 10,000+ free printable worksheets. Built for school branding, university resources, and home education.',
    alternates: { canonical: 'https://digidocks.com/about' }
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
            />
            <Navbar />

            <main id="main-content" className="flex-grow">

                {/* Hero Banner */}
                <section className="bg-gradient-to-br from-[#4353B9] via-[#4f62d4] to-[#6779e8] text-white py-24 px-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} aria-hidden="true" />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Our Vision</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
                            Empowering Education Worldwide, <br /> Free Worksheets for All
                        </h1>
                        <p className="text-white/80 text-lg font-light max-w-xl mx-auto">
                            DigiDocks is a free worksheet branding and customization platform built for <Link href="/categories" className="text-white underline font-bold">schools, hubs, and universities</Link>.
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-[#4353B9] text-sm font-bold uppercase tracking-widest">The Mission</span>
                        <h2 className="text-3xl font-extrabold text-slate-900 mt-3 mb-5 leading-snug">
                            Quality Educational Resources — 100% Free Forever.
                        </h2>
                        <p className="text-slate-500 leading-relaxed mb-5">
                            DigiDocks was created with one belief: <strong className="text-slate-700 underline decoration-[#4353B9]/30">great educational content should never be behind a paywall</strong>.
                            Whether you need <Link href="/category/math" className="text-indigo-600 font-semibold no-underline hover:underline">Math worksheets</Link>,
                            <Link href="/category/science" className="text-indigo-600 font-semibold no-underline hover:underline ml-1">Science resources</Link>, or
                            <Link href="/category/english" className="text-indigo-600 font-semibold no-underline hover:underline ml-1">English practice sheets</Link>, we have you covered.
                        </p>
                        <p className="text-slate-500 leading-relaxed">
                            Our platform handles the branding and layout, so teachers can focus on what they do best: teaching.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                        {[
                            { label: 'Schools Served', value: '500+' },
                            { label: 'Free Worksheets', value: '10,000+' },
                            { label: 'Monthly Reprints', value: '50,000+' },
                            { label: 'Active Regions', value: 'Global' },
                        ].map((stat) => (
                            <div key={stat.label} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 text-center hover:shadow-md transition-shadow">
                                <p className="text-3xl font-extrabold text-[#4353B9] mb-1">{stat.value}</p>
                                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQ Section for Snippets */}
                <section className="bg-white border-y border-slate-100 py-20 px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-14">
                            <span className="text-[#4353B9] text-sm font-bold uppercase tracking-widest">Learn More</span>
                            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">Common Questions</h2>
                        </div>
                        <div className="space-y-6">
                            {FAQ_SCHEMA.mainEntity.map((faq, i) => (
                                <div key={i} className="bg-[#F8FAFC] p-8 rounded-3xl border border-slate-100">
                                    <h3 className="text-[18px] font-extrabold text-slate-900 mb-2">{faq.name}</h3>
                                    <p className="text-slate-500 leading-relaxed">{faq.acceptedAnswer.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Partners / Developers Info */}
                <section className="max-w-5xl mx-auto px-6 py-20">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl font-extrabold text-slate-900">Supported by Global Tech Partners</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                            <h3 className="text-xl font-extrabold text-slate-900 mb-2">Safnex Infrastructure</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                DigiDocks is built and maintained by <strong className="text-slate-700">Safnex</strong>, focused on making high-performance digital tools for modern educational ecosystems.
                            </p>
                            <Link href="/" className="text-[#4353B9] text-xs font-bold uppercase tracking-widest hover:underline">Visit Safnex Website</Link>
                        </div>
                        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                            <h3 className="text-xl font-extrabold text-slate-900 mb-2">CyberDues Security</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                Our platform security and encrypted worksheet distribution are audited by <strong className="text-slate-700">CyberDues</strong>, ensuring safe downloads for schools.
                            </p>
                            <span className="text-[#4353B9] text-xs font-bold uppercase tracking-widest">Verified Security Partner</span>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="bg-gradient-to-r from-[#4353B9] to-[#5f6dd4] text-white py-16 px-6 text-center">
                    <h2 className="text-3xl font-extrabold mb-4">Empower Your Classroom Today</h2>
                    <p className="text-white/80 mb-8 text-base">Start browsing 10,000+ free printable worksheets for any subject.</p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/categories">
                            <button className="bg-white text-[#4353B9] px-8 py-3.5 rounded-full font-bold hover:bg-slate-100 transition-colors shadow-md">
                                Browse Subjects
                            </button>
                        </Link>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}

