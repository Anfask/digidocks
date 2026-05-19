"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, ArrowRight, ArrowLeft, HelpCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd trigger the email send here
        router.push('/forgot-password/sent');
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
            {/* Header */}
            <header className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-100 bg-white/50 backdrop-blur-sm">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-slate-100 bg-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                        <Image
                            src="/logo.png"
                            alt="DigiDocks Logo"
                            width={22}
                            height={22}
                            className="object-contain"
                        />
                    </div>
                    <span className="font-extrabold text-xl text-slate-900 tracking-tight">DigiDocks</span>
                </Link>
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                    <HelpCircle size={24} />
                </button>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-[480px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-500">

                    {/* Decorative Top Section */}
                    <div className="h-48 bg-[#E2E8F0] relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20"></div>
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg relative z-10 border-4 border-white">
                            <div className="text-[#4353B9]">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 2v6h-6"></path>
                                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                                    <path d="M3 22v-6h6"></path>
                                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                                    <rect x="9" y="10" width="6" height="8" rx="1"></rect>
                                    <path d="M12 14v2"></path>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 text-center">
                        <h1 className="text-2xl font-bold text-slate-900 mb-2">Forgot Password</h1>
                        <p className="text-slate-500 text-sm leading-relaxed mb-8">
                            Enter your registered email address below and we&apos;ll send you a secure link to reset your account password.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6 text-left">
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#4353B9] transition-colors">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        placeholder="name@university.edu"
                                        className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-4 focus:ring-[#4353B9]/5 transition-all outline-none text-slate-700 placeholder:text-slate-300"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#4353B9] hover:bg-[#34449F] text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                            >
                                Send Reset Link
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                        <div className="mt-10 pt-8 border-t border-gray-50 flex justify-center">
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#4353B9] transition-colors"
                            >
                                <ArrowLeft size={16} />
                                Back to Login
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full py-8 px-6 text-center">
                <div className="flex justify-center gap-6 mb-4">
                    <Link href="#" className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">Privacy Policy</Link>
                    <Link href="#" className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">Terms of Service</Link>
                    <Link href="#" className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">Contact Support</Link>
                </div>
                <p className="text-xs text-slate-300">© 2026 DigiDocks. All rights reserved.</p>
            </footer>
        </div>
    );
}
