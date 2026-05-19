"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { login, loginWithGoogle } from '@/services/authService';

export default function LoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await login(formData.email, formData.password);
            router.push('/dashboard');
        } catch (err: unknown) {
            const error = err as Error;
            setError("Invalid email or password. Please try again.");
            console.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError(null);
        setIsLoading(true);
        try {
            await loginWithGoogle();
            router.push('/dashboard');
        } catch (err: unknown) {
            const error = err as Error;
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col lg:flex-row font-sans">
            
            {/* Left Panel: Branding & Testimonial */}
            <div className="w-full lg:w-[40%] bg-[#E5EAF5] p-10 sm:p-16 flex flex-col justify-between relative overflow-hidden shrink-0 lg:min-h-screen min-h-[450px]">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#D8DFEF] rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 group mb-16">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-100 bg-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-indigo-100">
                            <Image
                                src="/logo.png"
                                alt="DigiDocks Logo"
                                width={28}
                                height={28}
                                className="object-contain"
                            />
                        </div>
                        <span className="font-extrabold text-[#1a202c] text-2xl tracking-tighter">DigiDocks</span>
                    </Link>

                    <h1 className="text-4xl lg:text-[2.75rem] leading-[1.15] font-extrabold text-[#1a202c] mb-6 tracking-tight max-w-[360px]">
                        Welcome back, Educator.
                    </h1>
                    <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-[340px]">
                        Sign in to continue creating brilliant worksheets and managing your resources effortlessly.
                    </p>
                </div>

                <div className="relative z-10 bg-white/70 backdrop-blur-md rounded-[1.5rem] p-8 shadow-xl shadow-indigo-900/5 max-w-[400px] border border-white/40 mt-12 lg:mt-0">
                    <p className="text-[#1a202c] text-base font-medium leading-relaxed italic mb-6">
                        &quot;Everything I need in one place. Saving time while making better handouts for my kids is a win-win.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                            <Image
                                src="/teacher_avatar.png"
                                alt="User Avatar"
                                fill
                                sizes="48px"
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h4 className="font-bold text-[#1a202c] text-sm leading-tight">Marcus Thompson</h4>
                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Middle School Principal</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel: Login Form */}
            <div className="flex-1 bg-white p-8 sm:p-16 lg:p-24 flex flex-col justify-center items-center min-h-screen">
                <div className="max-w-[400px] w-full">
                    <div className="mb-10">
                        <h2 className="text-3xl font-extrabold text-[#1a202c] mb-2 tracking-tight">Log In</h2>
                        <p className="text-base text-slate-400 font-medium">Continue where you left off.</p>
                    </div>

                    {/* Google Social Login */}
                    <button
                        onClick={handleGoogleLogin}
                        disabled={isLoading}
                        className="w-full h-12 flex items-center justify-center gap-3 border border-slate-200 rounded-[0.75rem] hover:bg-slate-50 transition-all font-bold text-slate-700 text-sm shadow-sm mb-8 group active:scale-[0.98] disabled:opacity-50"
                    >
                        {isLoading ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 48 48">
                                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
                                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
                                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
                                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
                            </svg>
                        )}
                        Continue with Google
                    </button>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                            {error}
                        </div>
                    )}

                    {/* Divider */}
                    <div className="relative mb-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <div className="relative flex justify-center text-xs font-black tracking-[0.1em] uppercase">
                            <span className="bg-white px-4 text-slate-300 text-[10px]">OR WITH EMAIL</span>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide ml-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="name@school.edu"
                                className="w-full h-12 bg-[#F8FAFC] border border-slate-100 rounded-[0.75rem] px-5 text-slate-900 placeholder:text-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#3F51B5]/10 focus:border-[#3F51B5] transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Password</label>
                                <Link href="/forgot-password" title="Reset your password" className="text-xs font-bold text-[#3F51B5] hover:underline">Forgot password?</Link>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full h-12 bg-[#F8FAFC] border border-slate-100 rounded-[0.75rem] px-5 text-slate-900 placeholder:text-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#3F51B5]/10 focus:border-[#3F51B5] transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 bg-[#3F51B5] text-white rounded-[0.75rem] font-bold text-base hover:bg-[#303F9F] transition-all shadow-lg shadow-indigo-900/5 hover:shadow-indigo-900/10 active:scale-[0.98] mt-3 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="animate-spin" />
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Don&apos;t have an account? <Link href="/signup" className="text-[#3F51B5] font-bold hover:underline">Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}
