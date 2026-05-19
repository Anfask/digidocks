"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Send, CheckCircle, Loader2 } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        institution: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow">

                {/* Hero */}
                <section className="bg-gradient-to-br from-[#4353B9] via-[#4f62d4] to-[#6779e8] text-white py-20 px-6 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                    <div className="relative z-10 max-w-xl mx-auto">
                        <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Get In Touch</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
                        <p className="text-white/80 text-base leading-relaxed">
                            Have a question or need support? Our team at <strong className="text-white">Safnex</strong> is here to help — we typically respond within 24 hours.
                        </p>
                    </div>
                </section>

                <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-10">

                    {/* Contact Info Cards */}
                    <div className="space-y-5 lg:col-span-1">

                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                            <h2 className="text-lg font-extrabold text-slate-900 mb-5">Contact Information</h2>
                            <div className="space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-[#EEF0FA] rounded-xl flex items-center justify-center shrink-0">
                                        <Mail size={18} className="text-[#4353B9]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">General Support</p>
                                        <a href="mailto:contact@safnex.com" className="text-slate-700 font-semibold text-sm hover:text-[#4353B9] transition-colors">contact@safnex.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-[#EEF0FA] rounded-xl flex items-center justify-center shrink-0">
                                        <Mail size={18} className="text-[#4353B9]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Privacy Requests</p>
                                        <a href="mailto:privacy@safnex.com" className="text-slate-700 font-semibold text-sm hover:text-[#4353B9] transition-colors">privacy@safnex.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-[#EEF0FA] rounded-xl flex items-center justify-center shrink-0">
                                        <Mail size={18} className="text-[#4353B9]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Legal & Terms</p>
                                        <a href="mailto:legal@safnex.com" className="text-slate-700 font-semibold text-sm hover:text-[#4353B9] transition-colors">legal@safnex.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Security (Cyberduce)</p>
                                        <a href="mailto:security@cyberduce.com" className="text-slate-700 font-semibold text-sm hover:text-emerald-600 transition-colors">security@cyberduce.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Company Card */}
                        <div className="bg-[#4353B9] rounded-3xl p-6 text-white">
                            <h3 className="font-extrabold text-lg mb-1">Safnex</h3>
                            <p className="text-white/70 text-xs mb-4">Parent Company of DigiDocks</p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                DigiDocks is proudly built and operated by Safnex — a technology company dedicated to digital tools for education and organizations.
                            </p>
                            <div className="mt-5 pt-5 border-t border-white/20">
                                <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Security Partner</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-emerald-400 rounded-md flex items-center justify-center">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        </svg>
                                    </div>
                                    <span className="text-white font-bold text-sm">Cyberduce</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                            <h3 className="font-extrabold text-slate-900 text-base mb-4">Quick Links</h3>
                            <div className="space-y-2">
                                {[
                                    { href: '/about', label: 'About DigiDocks' },
                                    { href: '/privacy', label: 'Privacy Policy' },
                                    { href: '/terms', label: 'Terms of Service' },
                                ].map(link => (
                                    <Link key={link.href} href={link.href}
                                        className="flex items-center justify-between text-sm text-slate-600 hover:text-[#4353B9] font-medium py-2 border-b border-slate-50 last:border-0 transition-colors group">
                                        {link.label}
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        {submitted ? (
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-12 text-center h-full flex flex-col items-center justify-center">
                                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle size={40} className="text-emerald-500" />
                                </div>
                                <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Message Sent!</h2>
                                <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-8">
                                    Thank you for reaching out. Our team at Safnex will review your message and get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', institution: '', subject: '', message: '' }); }}
                                    className="bg-[#4353B9] text-white px-8 py-3 rounded-full font-bold hover:bg-[#34449F] transition-colors text-sm"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-10">
                                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Send Us a Message</h2>
                                <p className="text-slate-500 text-sm mb-8">Fill in the form below and we&apos;ll get back to you as soon as possible.</p>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Your full name"
                                                className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-2 focus:ring-[#4353B9]/10 outline-none text-slate-700 text-sm placeholder:text-slate-300 transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="you@institution.edu"
                                                className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-2 focus:ring-[#4353B9]/10 outline-none text-slate-700 text-sm placeholder:text-slate-300 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">School / Institution</label>
                                        <input
                                            type="text"
                                            name="institution"
                                            value={formData.institution}
                                            onChange={handleChange}
                                            placeholder="Your school or university name"
                                            className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-2 focus:ring-[#4353B9]/10 outline-none text-slate-700 text-sm placeholder:text-slate-300 transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Subject *</label>
                                        <select
                                            name="subject"
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-2 focus:ring-[#4353B9]/10 outline-none text-slate-700 text-sm transition-all appearance-none"
                                        >
                                            <option value="" disabled>Select a subject...</option>
                                            <option value="general">General Inquiry</option>
                                            <option value="support">Technical Support</option>
                                            <option value="privacy">Privacy / Data Request</option>
                                            <option value="security">Security Concern</option>
                                            <option value="partnerships">Partnerships / Collaboration</option>
                                            <option value="feedback">Feedback & Suggestions</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message *</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us how we can help you..."
                                            className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-2 focus:ring-[#4353B9]/10 outline-none text-slate-700 text-sm placeholder:text-slate-300 transition-all resize-none"
                                        />
                                    </div>

                                    <div className="bg-slate-50 rounded-2xl p-4 text-xs text-slate-500 leading-relaxed">
                                        🔒 Your message and contact information are handled securely by Safnex and protected under our <Link href="/privacy" className="text-[#4353B9] font-semibold hover:underline">Privacy Policy</Link>. We never share your data with third parties.
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-[#4353B9] hover:bg-[#34449F] disabled:opacity-70 text-white py-4 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                                    >
                                        {loading ? (
                                            <><Loader2 size={18} className="animate-spin" /> Sending...</>
                                        ) : (
                                            <><Send size={18} className="group-hover:translate-x-1 transition-transform" /> Send Message</>
                                        )}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
