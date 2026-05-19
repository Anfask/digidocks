"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowLeft, Key } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SetNewPasswordPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you'd update the password via API
        router.push('/reset-password/success');
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center py-12 px-4">

            {/* Logo centered above card */}
            <div className="mb-12 flex flex-col items-center">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#4353B9] rounded-xl flex items-center justify-center text-white shadow-lg">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                    </div>
                    <span className="font-extrabold text-3xl text-slate-900 tracking-tight">DigiDocks</span>
                </Link>
            </div>

            <div className="w-full max-w-[520px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-500">
                <div className="p-10 md:p-14">
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Set New Password</h1>
                    <p className="text-slate-500 text-sm leading-relaxed mb-10 max-w-[340px]">
                        Your password must be at least 8 characters long and include a mix of letters and numbers.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* New Password */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                                New Password
                            </label>
                            <div className="relative group">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-4 focus:ring-[#4353B9]/5 transition-all outline-none text-slate-700 placeholder:text-slate-300 pr-12"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm New Password */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                                Confirm New Password
                            </label>
                            <div className="relative group">
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-[#4353B9] focus:ring-4 focus:ring-[#4353B9]/5 transition-all outline-none text-slate-700 placeholder:text-slate-300"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#4353B9] hover:bg-[#34449F] text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                        >
                            Reset Password
                            <Key size={18} className="rotate-45" />
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-50 flex justify-center">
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

            {/* Footer */}
            <footer className="mt-auto pt-16 text-center">
                <p className="text-xs font-medium text-slate-400 mb-2 whitespace-nowrap">
                    © 2026 DigiDocks. All rights reserved.
                </p>
                <p className="text-[10px] text-slate-300">
                    Secure, encrypted password reset process.
                </p>
            </footer>
        </div>
    );
}
