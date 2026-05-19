"use client";

import React from 'react';
import Link from 'next/link';
import { CheckCircle, HelpCircle } from 'lucide-react';

export default function EmailSentPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
            {/* Header */}
            <header className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-100 bg-white/50 backdrop-blur-sm">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-[#4353B9] text-white w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                        </svg>
                    </div>
                    <span className="font-extrabold text-xl text-slate-900 tracking-tight">DigiDocks</span>
                </Link>
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                    <HelpCircle size={24} />
                </button>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-[480px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">

                    {/* Decorative Top Section */}
                    <div className="h-48 bg-[#D1D5DB] relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10"></div>
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg relative z-10 border-4 border-white">
                            <div className="text-[#10B981]">
                                <CheckCircle size={40} strokeWidth={2.5} />
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 text-center">
                        <h1 className="text-2xl font-bold text-slate-900 mb-2">Email Sent!</h1>
                        <p className="text-slate-500 text-sm leading-relaxed mb-10 max-w-[320px] mx-auto">
                            We&apos;ve sent a password reset link to <span className="font-bold text-slate-900">name@university.edu</span>. Please check your inbox and follow the instructions to reset your password.
                        </p>

                        <Link href="/login" className="block w-full">
                            <button
                                className="w-full bg-[#4353B9] hover:bg-[#34449F] text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                            >
                                Back to Login
                            </button>
                        </Link>

                        <div className="mt-8 text-sm">
                            <p className="text-slate-400">
                                Didn&apos;t receive the email?{' '}
                                <button className="text-[#4353B9] font-bold hover:underline transition-all">
                                    Click here to resend
                                </button>
                            </p>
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
