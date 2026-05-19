import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | DigiDocks',
    description: 'Read the Terms of Service for DigiDocks, a Safnex product. Understand your rights and responsibilities as a user of our educational platform.',
};

const terms = [
    {
        id: 'acceptance',
        title: '1. Acceptance of Terms',
        content: `By accessing or using DigiDocks ("the Platform"), you agree to be bound by these Terms of Service ("Terms"). DigiDocks is a product of Safnex and is made available free of charge to educators, schools, universities, and educational institutions.

If you do not agree to these Terms, please do not use the Platform. These Terms apply to all users, including guests, registered users, and administrators.`,
    },
    {
        id: 'service',
        title: '2. Description of Service',
        content: `DigiDocks is a free worksheet branding and distribution platform. The Platform allows users to:

• Browse and download educational worksheets for academic use
• Create institutional accounts to manage and distribute worksheets
• Brand worksheets with institutional identities
• Access resources across subjects, grades, and categories

DigiDocks is intended exclusively for educational purposes. Commercial resale of downloaded materials is strictly prohibited.`,
    },
    {
        id: 'accounts',
        title: '3. User Accounts',
        content: `To access certain features, you must create an account. You agree to:

• Provide accurate and truthful information during registration
• Keep your account credentials confidential and secure
• Immediately notify us of any unauthorized access (contact@safnex.com)
• Be responsible for all activity that occurs under your account

Safnex reserves the right to suspend or terminate accounts that violate these Terms or engage in fraudulent, abusive, or illegal activity.`,
    },
    {
        id: 'acceptable-use',
        title: '4. Acceptable Use',
        content: `You agree to use DigiDocks only for lawful, educational purposes. You must NOT:

• Upload, share, or distribute content that infringes intellectual property rights
• Use the Platform for commercial resale of worksheets or materials
• Attempt to hack, disrupt, or interfere with the Platform's infrastructure
• Impersonate other users, educators, or administrators
• Collect or harvest other users' personal data
• Use the Platform to distribute spam, malware, or offensive content

Violations may result in immediate account termination and, where appropriate, legal action.`,
    },
    {
        id: 'content',
        title: '5. Content & Intellectual Property',
        content: `All worksheets, designs, and resources on DigiDocks are the intellectual property of Safnex or respective content creators who have granted Safnex a usage license.

You are granted a limited, non-exclusive, non-transferable license to:
• Download and print worksheets for personal or institutional educational use
• Distribute worksheets to students within your educational institution

You may NOT:
• Sell or sublicense downloaded materials
• Claim authorship or ownership of DigiDocks content
• Redistribute materials on other platforms without written consent from Safnex`,
    },
    {
        id: 'admin',
        title: '6. Administrator Responsibilities',
        content: `If you access DigiDocks as an institutional administrator, you take on additional responsibilities:

• You must be an authorized representative of your institution
• Content you upload must be original or properly licensed
• You are responsible for ensuring worksheets uploaded comply with copyright laws
• You agree not to upload harmful, offensive, or inappropriate content

Safnex reserves the right to review, remove, or restrict any admin-uploaded content that violates these Terms without prior notice.`,
    },
    {
        id: 'privacy',
        title: '7. Privacy & Data',
        content: `Your use of DigiDocks is also governed by our Privacy Policy. Key commitments:

• We collect only the data necessary to operate the Platform
• We never sell or share your personal data with third parties for commercial purposes
• Safnex may use aggregated, anonymized usage data to improve the Platform
• Marketing communications from Safnex may be sent to your registered email (opt-out available)
• All platform security is maintained by CyberDues

Please read our full Privacy Policy at digidocks.com/privacy for complete details.`,
    },
    {
        id: 'disclaimers',
        title: '8. Disclaimers & Limitation of Liability',
        content: `DigiDocks is provided "as is" without warranties of any kind, express or implied. Safnex does not warrant that:

• The Platform will be error-free or uninterrupted
• Worksheets will be perfectly accurate for all curriculum standards
• Results will meet your specific requirements

To the maximum extent permitted by law, Safnex shall not be liable for:
• Loss of data or system downtime
• Indirect, incidental, or consequential damages
• Content accuracy or curriculum compliance issues

Your sole remedy for dissatisfaction is to stop using DigiDocks.`,
    },
    {
        id: 'modifications',
        title: '9. Modifications to Terms',
        content: `Safnex reserves the right to update these Terms at any time. When material changes are made, we will:

• Email registered users with a summary of changes
• Post a notice on the DigiDocks platform
• Update the "Last Updated" date at the top of this page

Continued use of the Platform after changes constitutes acceptance of the revised Terms.`,
    },
    {
        id: 'termination',
        title: '10. Termination',
        content: `Safnex may suspend or terminate your access to DigiDocks at any time if you violate these Terms. You may also delete your account at any time through your profile settings.

Upon termination:
• Your access to the Platform will cease
• Your account data will be retained for up to 30 days before deletion unless you request immediate deletion
• Downloaded worksheets already on your device remain available`,
    },
    {
        id: 'governing-law',
        title: '11. Governing Law',
        content: `These Terms are governed by the laws of the jurisdiction in which Safnex is incorporated. Any disputes arising from these Terms shall be resolved through binding arbitration or the appropriate courts in Safnex's jurisdiction.

If any provision of these Terms is found unenforceable, the remaining provisions will remain in full force and effect.`,
    },
    {
        id: 'contact',
        title: '12. Contact',
        content: `If you have questions about these Terms of Service, please contact:

Company: Safnex
Email: legal@safnex.com
Support: contact@safnex.com

You may also visit our Contact Us page for additional assistance.`,
    },
];

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow">

                {/* Hero */}
                <section className="bg-gradient-to-br from-[#1e1e2e] via-[#252540] to-[#1e2a5e] text-white py-20 px-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <span className="inline-block bg-[#4353B9]/40 text-blue-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Legal</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Terms of Service</h1>
                        <p className="text-slate-400 text-base">Last updated: March 2026 &nbsp;|&nbsp; Effective Date: March 2026</p>
                        <p className="text-slate-300 mt-4 text-sm leading-relaxed">
                            Please read these Terms carefully before using DigiDocks. By using the Platform, you agree to these Terms in full.
                        </p>
                    </div>
                </section>

                <div className="max-w-6xl mx-auto px-6 py-16 flex gap-12">

                    {/* Sticky Sidebar */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <div className="sticky top-28 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Contents</p>
                            <ul className="space-y-2">
                                {terms.map((s) => (
                                    <li key={s.id}>
                                        <a href={`#${s.id}`} className="text-xs text-slate-500 hover:text-[#4353B9] font-medium transition-colors block py-0.5">
                                            {s.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        {/* Key points */}
                        <div className="grid sm:grid-cols-3 gap-4 mb-10">
                            {[
                                { icon: '🎓', label: 'Educational Use Only', sub: 'DigiDocks is exclusively for educational purposes.' },
                                { icon: '🔒', label: 'Data Privacy', sub: 'Your data is never sold to third parties.' },
                                { icon: '💸', label: 'Always Free', sub: 'No hidden fees, subscriptions, or charges.' },
                            ].map((k) => (
                                <div key={k.label} className="bg-white border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
                                    <div className="text-2xl mb-2">{k.icon}</div>
                                    <p className="text-sm font-bold text-slate-800">{k.label}</p>
                                    <p className="text-xs text-slate-500 mt-1">{k.sub}</p>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-8">
                            {terms.map((s) => (
                                <div key={s.id} id={s.id} className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm scroll-mt-32">
                                    <h2 className="text-xl font-extrabold text-slate-900 mb-4 pb-4 border-b border-slate-50">{s.title}</h2>
                                    <div className="text-slate-500 text-sm leading-loose whitespace-pre-line">{s.content}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 text-center text-sm text-slate-400">
                            Questions about our Terms? <Link href="/contact" className="text-[#4353B9] font-semibold hover:underline">Contact Us</Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
