"use client";

import React from 'react';
import Link from 'next/link';
import { LogIn } from 'lucide-react';

export default function PasswordChangedSuccessPage() {
    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">

            {/* Logo centered above card */}
            <div className="mb-10 flex flex-col items-center">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#4353B9] rounded-xl flex items-center justify-center text-white shadow-lg">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                        </svg>
                    </div>
                    <span className="font-extrabold text-2xl text-slate-900 tracking-tight">DigiDocks</span>
                </Link>
            </div>

            <div className="w-full max-w-[480px] bg-white rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">

                {/* Reward / Success Header Section */}
                <div className="h-44 bg-[#F1F5F9] relative flex items-center justify-center overflow-hidden">
                    {/* Background blob shapes */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-200/40 rounded-full mix-blend-multiply filter blur-2xl"></div>
                    <div className="absolute top-10 -right-10 w-40 h-40 bg-slate-200/40 rounded-full mix-blend-multiply filter blur-2xl"></div>

                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl relative z-10 border-4 border-white animate-bounce-slow">
                        <div className="text-[#10B981]">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="p-10 md:p-14 text-center">
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Password Changed!</h1>
                    <p className="text-slate-500 text-sm leading-relaxed mb-10">
                        Your password has been successfully updated. You can now log in to your account with your new credentials.
                    </p>

                    <Link href="/login" className="block w-full">
                        <button
                            className="w-full bg-[#4353B9] hover:bg-[#34449F] text-white py-4 rounded-2xl font-extrabold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                        >
                            Log In Now
                            <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>

                    <div className="mt-10 pt-8 border-t border-slate-50 flex justify-center">
                        <p className="text-xs text-slate-400">
                            Didn&apos;t perform this action?{' '}
                            <button className="text-[#4353B9] font-bold hover:underline transition-all">
                                Contact Support
                            </button>
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer with Links */}
            <div className="mt-16 text-center">
                <p className="text-xs font-medium text-slate-400 mb-6">
                    © 2026 DigiDocks. All rights reserved.
                </p>
                <div className="flex justify-center gap-8">
                    <Link href="#" className="text-[11px] font-semibold text-slate-400 hover:text-[#4353B9] transition-all">Privacy Policy</Link>
                    <Link href="#" className="text-[11px] font-semibold text-slate-400 hover:text-[#4353B9] transition-all">Terms of Service</Link>
                    <Link href="#" className="text-[11px] font-semibold text-slate-400 hover:text-[#4353B9] transition-all">Help Center</Link>
                </div>
            </div>
        </div>
    );
}
