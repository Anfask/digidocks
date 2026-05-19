import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | DigiDocks',
    description: 'Read how DigiDocks and Safnex collect, store, and protect your data. Your privacy and security are our top priority.',
};

const sections = [
    {
        id: 'overview',
        title: '1. Overview',
        content: `DigiDocks is a product of Safnex and is a free worksheet branding and distribution platform designed for schools, educational hubs, and universities. All platform security is maintained by CyberDues.

We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and safeguard your personal information when you use DigiDocks.

By using DigiDocks, you agree to the data practices described in this policy.`,
    },
    {
        id: 'data-collection',
        title: '2. Information We Collect',
        content: `We collect only the information necessary to provide our services:

• Account Information: Name, email address, school or institution name, and password (encrypted) when you sign up.
• Usage Data: Worksheets downloaded, categories browsed, and frequency of visits — used to improve our platform.
• Device & Technical Data: IP address, browser type, and device information collected automatically via cookies and analytics.
• Uploaded Content: If you are an administrator, any worksheets, thumbnails, or images you upload to the platform.

We do NOT collect sensitive information such as financial data, national ID numbers, or health information.`,
    },
    {
        id: 'data-use',
        title: '3. How We Use Your Information',
        content: `Your data is used exclusively for:

• Providing and improving the DigiDocks platform and its features.
• Tracking your download history so you can access previously downloaded worksheets.
• Sending important system notifications such as account activity or security alerts.
• Internal analysis to understand how the platform is used and improve the user experience.
• Marketing communications from Safnex only — you may opt out at any time.

We do NOT use your data for third-party advertising or share it with external marketing agencies.`,
    },
    {
        id: 'third-party',
        title: '4. Third-Party Data Sharing',
        content: `We are firm in our commitment: we will NEVER sell, rent, lease, or share your personal data with any third-party organizations for commercial purposes.

Your personal information is never shared with:
• Advertisers or ad networks
• Data brokers or analytics resellers
• Other businesses or institutions outside of Safnex

The only exception is when legally required by applicable law or a valid court order, in which case we will notify you promptly unless prohibited from doing so.

Technical service providers (e.g., Firebase by Google for infrastructure) may process your data solely to operate DigiDocks and are bound by strict data processing agreements.`,
    },
    {
        id: 'security',
        title: '5. Data Security',
        content: `All security on DigiDocks is maintained by CyberDues, our dedicated cybersecurity partner. We implement industry-standard practices including:

• AES encryption for data at rest
• HTTPS/TLS encryption for all data in transit
• Firebase Authentication with secure token management
• Role-based access controls to protect admin and user data
• Regular security audits and vulnerability assessments by CyberDues

While we strive to protect your data, no system is 100% immune to breaches. In the unlikely event of a data breach, we will notify affected users promptly and take immediate corrective action.`,
    },
    {
        id: 'cookies',
        title: '6. Cookies & Tracking',
        content: `DigiDocks uses cookies and local storage to:

• Keep you logged in across sessions
• Remember your preferences (e.g., trial download count before registration)
• Analyze platform usage through anonymized analytics

You may disable cookies through your browser settings, but some features may not function correctly without them.

We do not use third-party tracking cookies for advertising purposes.`,
    },
    {
        id: 'rights',
        title: '7. Your Rights',
        content: `You have the following rights regarding your data:

• Access: Request a copy of the personal data we hold about you.
• Correction: Update or correct inaccurate information in your profile.
• Deletion: Request deletion of your account and associated data.
• Opt-Out: Unsubscribe from Safnex marketing communications at any time via email or account settings.

To exercise any of these rights, contact us at: privacy@safnex.com`,
    },
    {
        id: 'children',
        title: '8. Children\'s Privacy',
        content: `DigiDocks is intended for use by educators, administrators, and institutions. It is not directed at children under the age of 13.

We do not knowingly collect personal information from children under 13. If we become aware that a child has provided us with personal data, we will delete it promptly. If you believe a child's data has been collected, contact us immediately.`,
    },
    {
        id: 'changes',
        title: '9. Changes to This Policy',
        content: `We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make significant changes, we will notify users via:

• Email notification to your registered address
• A prominent banner on the DigiDocks platform

Continued use of DigiDocks after any changes constitutes your acceptance of the revised policy. We encourage you to review this page periodically.`,
    },
    {
        id: 'contact',
        title: '10. Contact Us',
        content: `For any questions, concerns, or requests related to your privacy, please contact:

Company: Safnex
Security Partner: CyberDues
Email: privacy@safnex.com
Address: Safnex Headquarters

You may also visit our Contact Us page for additional support options.`,
    },
];

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow">

                {/* Hero */}
                <section className="bg-gradient-to-br from-slate-800 via-slate-900 to-[#1e2a5e] text-white py-20 px-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 30% 70%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            Security by CyberDues
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Privacy Policy</h1>
                        <p className="text-slate-400 text-base">Last updated: March 2026 &nbsp;|&nbsp; Effective Date: March 2026</p>
                        <p className="text-slate-300 mt-4 text-sm leading-relaxed">
                            Your privacy is our highest priority. This policy explains exactly how DigiDocks (a Safnex product) handles your data.
                        </p>
                    </div>
                </section>

                <div className="max-w-6xl mx-auto px-6 py-16 flex gap-12">

                    {/* Table of Contents — Sticky Sidebar */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <div className="sticky top-28 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Contents</p>
                            <ul className="space-y-2">
                                {sections.map((s) => (
                                    <li key={s.id}>
                                        <a href={`#${s.id}`} className="text-sm text-slate-500 hover:text-[#4353B9] font-medium transition-colors block py-0.5">
                                            {s.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        {/* Trust badge */}
                        <div className="flex items-center gap-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mb-10">
                            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-emerald-800">We Never Sell Your Data</p>
                                <p className="text-xs text-emerald-600">DigiDocks is committed to never sharing your personal data with any third party for commercial purposes.</p>
                            </div>
                        </div>

                        <div className="space-y-10">
                            {sections.map((s) => (
                                <div key={s.id} id={s.id} className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm scroll-mt-32">
                                    <h2 className="text-xl font-extrabold text-slate-900 mb-4 pb-4 border-b border-slate-50">{s.title}</h2>
                                    <div className="text-slate-500 text-sm leading-loose whitespace-pre-line">{s.content}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 text-center text-sm text-slate-400">
                            Have questions? <Link href="/contact" className="text-[#4353B9] font-semibold hover:underline">Contact Us</Link>
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
