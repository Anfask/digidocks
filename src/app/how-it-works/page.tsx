"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Search, Palette, Download, Play, CheckCircle, Clock, Layout } from "lucide-react";

export default function HowItWorks() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Left Side: Content */}
                        <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                            <div className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest bg-indigo-50 text-[#4353B9] shadow-sm">
                                STREAMLINE YOUR PREP
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black text-[#1a202c] leading-[1.1] tracking-tight">
                                How <span className="text-[#4353B9]">DigiDocks</span> Works
                            </h1>
                            <p className="max-w-xl text-lg md:text-xl text-slate-500 leading-relaxed font-medium">
                                Transform your classroom materials into professional, branded resources in three simple steps. Designed by teachers, for teachers.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link
                                    href="/signup"
                                    className="bg-[#4353B9] hover:bg-[#34449F] text-white px-8 py-5 rounded-2xl font-black text-lg shadow-[0_20px_40px_-10px_rgba(67,83,185,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(67,83,185,0.4)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest text-center"
                                >
                                    Get Started Now
                                </Link>
                                <button className="group bg-white hover:bg-slate-50 text-[#1a202c] border-2 border-slate-100 px-8 py-5 rounded-2xl font-black text-lg transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-1 active:scale-95 shadow-sm hover:shadow-md uppercase tracking-widest">
                                    <div className="bg-indigo-50 p-2 rounded-full group-hover:bg-indigo-100 transition-colors">
                                        <Play size={20} className="fill-[#4353B9] text-[#4353B9]" />
                                    </div>
                                    Watch Demo
                                </button>
                            </div>
                        </div>

                        {/* Right Side: Image with floating element */}
                        <div className="flex-1 w-full max-w-2xl relative animate-in fade-in zoom-in-95 duration-1000 delay-200">
                            <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden shadow-[0_32px_96px_-16px_rgba(0,0,0,0.1)] bg-slate-100 p-3 ring-1 ring-slate-100">
                                <Image
                                    src="/how-it-works-hero.png"
                                    alt="How DigiDocks Works - Premium Desk Setup"
                                    width={800}
                                    height={600}
                                    className="object-cover rounded-[32px]"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent rounded-[40px]"></div>
                            </div>

                            {/* Floating Stats */}
                            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl border border-slate-50 hidden md:block animate-float">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                                        <CheckCircle size={28} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Efficiency Boost</p>
                                        <p className="text-2xl font-black text-slate-900">85% Faster</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The 3-Step Process Section */}
            <section className="py-24 md:py-32 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center space-y-6 max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <h2 className="text-4xl md:text-5xl font-black text-[#1a202c]">The 3-Step Process</h2>
                        <p className="text-lg text-slate-500 font-medium">
                            Our workflow is designed to get you from searching to printing in less than 2 minutes.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                        {[
                            {
                                step: "1",
                                title: "Choose Your Worksheet",
                                desc: "Browse thousands of curriculum-aligned resources across multiple subjects and grade levels.",
                                icon: <Search size={32} />,
                                color: "bg-indigo-100 text-[#4353B9]"
                            },
                            {
                                step: "2",
                                title: "Personalize with Branding",
                                desc: "Add your school logo, name, and choose your brand colors to make every document uniquely yours.",
                                icon: <Palette size={32} />,
                                color: "bg-indigo-100 text-[#4353B9]"
                            },
                            {
                                step: "3",
                                title: "Download & Print",
                                desc: "Generate and download your ready-to-use branded PDF instantly. Perfectly formatted every time.",
                                icon: <Download size={32} />,
                                color: "bg-indigo-100 text-[#4353B9]"
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group relative text-center space-y-8 p-10 bg-white rounded-[40px] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                                <div className={`w-20 h-20 mx-auto rounded-3xl ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                                    {item.icon}
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-black text-slate-900">
                                        <span className="text-[#4353B9] opacity-50 mr-2">{item.step}.</span>
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed font-medium">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        {/* Left Side: Features */}
                        <div className="flex-1 space-y-12 shrink-0">
                            <div className="space-y-6">
                                <h2 className="text-4xl md:text-5xl font-black text-[#1a202c]">
                                    Why Choose <span className="text-[#4353B9]">DigiDocks?</span>
                                </h2>
                                <p className="text-lg text-slate-500 font-medium max-w-xl">
                                    We bridge the gap between educational content and professional identity, empowering schools to maintain a consistent standard.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    {
                                        title: "Time Saving",
                                        desc: "Reduce preparation time with ready-to-use templates and automated branding.",
                                        icon: <Clock className="w-6 h-6" />,
                                        color: "bg-indigo-50 text-[#4353B9]"
                                    },
                                    {
                                        title: "Professional Appearance",
                                        desc: "Build your school's brand with consistent, high-quality worksheet designs.",
                                        icon: <Layout className="w-6 h-6" />,
                                        color: "bg-indigo-50 text-[#4353B9]"
                                    },
                                    {
                                        title: "Smart Formatting",
                                        desc: "Never worry about margins or font sizes again. Our system handles it all.",
                                        icon: <Sparkles className="w-6 h-6" />,
                                        color: "bg-indigo-50 text-[#4353B9]"
                                    }
                                ].map((feature, idx) => (
                                    <div key={idx} className="flex gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all group">
                                        <div className={`shrink-0 w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            {feature.icon}
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="font-black text-slate-900">{feature.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side: Image Grid */}
                        <div className="flex-1 w-full relative">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="aspect-square rounded-[32px] overflow-hidden shadow-lg transform translate-y-8">
                                        <Image src="/learning-grid-1.png" alt="Students" width={400} height={400} className="object-cover h-full" />
                                    </div>
                                    <div className="aspect-[4/5] rounded-[32px] overflow-hidden shadow-lg bg-indigo-100 flex items-center justify-center">
                                        <div className="bg-white p-6 rounded-3xl">
                                            <svg className="w-12 h-12 text-[#4353B9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="aspect-[5/3] rounded-[32px] overflow-hidden shadow-lg">
                                        <Image src="/learning-grid-3.png" alt="Teacher" width={400} height={240} className="object-cover h-full" />
                                    </div>
                                    <div className="aspect-square rounded-[32px] overflow-hidden shadow-lg">
                                        <Image src="/learning-grid-2.png" alt="Study Space" width={400} height={400} className="object-cover h-full" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative element */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-50/50 -z-10 rounded-full blur-[100px]"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-24 bg-[#4353B9] relative overflow-hidden">
                {/* Dots background pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-10">
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-6xl font-black text-white max-w-4xl mx-auto leading-tight">
                            Start Branding Your Worksheets Today
                        </h2>
                        <p className="text-xl text-indigo-100 font-medium max-w-2xl mx-auto opacity-80">
                            Join over 5,000 educators who have already streamlined their classroom workflow.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link
                            href="/categories"
                            className="bg-white text-[#4353B9] px-10 py-5 rounded-2xl font-black text-lg transition-all hover:scale-105 active:scale-95 shadow-xl uppercase tracking-widest text-center"
                        >
                            Browse Worksheets
                        </Link>
                        <button className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 px-10 py-5 rounded-2xl font-black text-lg transition-all active:scale-95 uppercase tracking-widest">
                            Talk to Sales
                        </button>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}

const Sparkles = ({ className, size = 24 }: { className?: string, size?: number }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
    </svg>
);
