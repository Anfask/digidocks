import Link from 'next/link';
import Image from 'next/image';
import { FileText, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section
            className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-20 pb-28 md:pt-28 md:pb-36 border-b border-slate-100"
            style={{
                backgroundImage: 'radial-gradient(#e2e8f0 1.2px, transparent 1.2px), linear-gradient(to bottom, #f8fafc, #ffffff)',
                backgroundSize: '32px 32px, 100% 100%'
            }}
        >
            {/* Shifting Gradient Glow Mesh */}
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#3F51B5]/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-100/40 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left: Text & Action Content */}
                    <div className="flex-1 text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">

                        {/* Title */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black text-[#1a202c] leading-[1.08] tracking-tight">
                            Build Your <br />
                            <span className="bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] bg-clip-text text-transparent">Digital Classroom</span> <br />
                            with DigiDocks
                        </h1>

                        {/* Subheading Description */}
                        <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-500 leading-relaxed font-medium">
                            Discover the ultimate library of beautiful, high-quality, and free worksheets. Instantly download, customize, and print materials designed for teachers, schools, and tutors.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                            <Link
                                href="/categories"
                                className="group h-14 px-8 bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white rounded-2xl font-bold text-sm uppercase tracking-widest shadow-[0_12px_24px_-8px_rgba(63,81,181,0.4)] hover:shadow-[0_20px_32px_-8px_rgba(63,81,181,0.55)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5"
                            >
                                <span>Start Browsing</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                            </Link>
                            <Link
                                href="/how-it-works"
                                className="h-14 px-8 bg-white/60 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-2xl font-bold text-sm uppercase tracking-widest shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-300 flex items-center justify-center"
                            >
                                How It Works
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="pt-6 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <div className="flex -space-x-3">
                                <div className="relative w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-md">
                                    <Image src="/teacher_avatar.png" alt="Sarah Johnson" fill sizes="40px" className="object-cover" />
                                </div>
                                <div className="relative w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-md">
                                    <Image src="/alex_avatar.png" alt="Alex Rivera" fill sizes="40px" className="object-cover" />
                                </div>
                                <div className="relative w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-md">
                                    <Image src="/alex_rivera.png" alt="Alex Rivera Admin" fill sizes="40px" className="object-cover" />
                                </div>
                            </div>
                            <div className="text-center lg:text-left">
                                <p className="text-sm font-bold text-slate-500 leading-tight">
                                    Trusted by educators from <span className="text-[#1a202c] font-extrabold">Safnex</span> & <span className="text-[#1a202c] font-extrabold">Cyberduce</span>
                                </p>
                                <p className="text-xs text-slate-400 font-semibold mt-1">Helping classrooms achieve learning excellence 🌟</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Immersive Overlapping 3D Card Stack */}
                    <div className="flex-1 w-full max-w-2xl relative mt-12 lg:mt-0 animate-in fade-in zoom-in-95 duration-1000 delay-200">
                        {/* Decorative background glow behind cards */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-100/40 to-violet-100/30 rounded-[4rem] blur-3xl -z-10"></div>

                        {/* Stacking Card 2 (Bottom/Left Backing Card) */}
                        <div className="absolute -left-6 top-8 w-[45%] aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-white/60 bg-white/80 backdrop-blur-md transform -rotate-12 hover:-rotate-3 hover:scale-105 transition-all duration-500 hidden sm:block z-0">
                            <Image
                                src="/calculus_ws.png"
                                alt="Calculus Worksheet Preview"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover"
                            />
                        </div>

                        {/* Stacking Card 3 (Bottom/Right Backing Card) */}
                        <div className="absolute -right-6 -bottom-6 w-[45%] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-white/60 bg-white/80 backdrop-blur-md transform rotate-12 hover:rotate-3 hover:scale-105 transition-all duration-500 hidden sm:block z-20">
                            <Image
                                src="/chemistry_ws.png"
                                alt="Chemistry Worksheet Preview"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover"
                            />
                        </div>

                        {/* Main Featured Card */}
                        <div className="relative aspect-[4/3] w-full sm:w-[90%] mx-auto rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(63,81,181,0.12)] bg-slate-50 border border-slate-100/50 transform rotate-1 hover:rotate-0 transition-transform duration-700 z-10">
                            <Image
                                src="/hero-image.png"
                                alt="DigiDocks Premium Worksheet Interface"
                                fill
                                className="object-cover"
                                priority
                                fetchPriority="high"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-[32px] sm:rounded-[40px]"></div>
                        </div>

                        {/* Floating Micro-Badge */}
                        <div className="absolute -bottom-4 left-[10%] bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-slate-100/50 flex items-center gap-3.5 animate-bounce-slow z-30">
                            <div className="p-2.5 bg-indigo-50 text-[#3F51B5] rounded-xl">
                                <FileText size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Verified Content</p>
                                <p className="text-xs font-black text-[#1a202c]">10,000+ Worksheets</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
