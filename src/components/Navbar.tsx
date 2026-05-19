"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Image from 'next/image';

interface NavbarProps {
    searchQuery?: string;
    showSearch?: boolean;
}

export default function Navbar({ searchQuery = "", showSearch = false }: NavbarProps) {
    const [query, setQuery] = useState(searchQuery);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const router = useRouter();
    const { user, logout } = useAuth();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    const userInitials = user?.name
        ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
        : 'U';

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
            setIsMenuOpen(false);
        }
    };

    const navLinks = [
        { name: 'How It Works', href: '/how-it-works' },
        { name: 'Subjects', href: '/categories' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group shrink-0">
                        <div className="relative w-10 h-10 rounded-2xl overflow-hidden border border-slate-100 bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_8px_16px_-4px_rgba(67,83,185,0.15)]">
                            <Image
                                src="/logo.png"
                                alt="DigiDocks Logo"
                                width={32}
                                height={32}
                                className="object-contain"
                            />
                        </div>
                        <span className="font-black text-2xl text-slate-900 tracking-tight">Digi<span className="text-[#4353B9]">Docks</span></span>
                    </Link>

                    {/* Center search (optional) */}
                    {showSearch && (
                        <form onSubmit={handleSearch} className="flex-1 max-w-lg px-8 hidden md:block">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                                <input
                                    type="search"
                                    name="q"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search 10,000+ worksheets..."
                                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:ring-4 focus:ring-[#4353B9]/10 focus:border-[#4353B9] text-sm font-bold text-slate-700 placeholder:text-slate-400 outline-none transition-all"
                                />
                            </div>
                        </form>
                    )}

                    {/* Desktop Nav Links + CTA */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-bold text-slate-500 hover:text-[#4353B9] transition-colors tracking-wide"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                        <div className="h-6 w-[1px] bg-slate-200"></div>
                        <div className="flex items-center gap-4">
                            {mounted && user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="w-10 h-10 rounded-2xl overflow-hidden bg-indigo-100 flex items-center justify-center hover:ring-4 hover:ring-[#4353B9]/10 transition-all border border-slate-200"
                                    >
                                        {user.logo_url ? (
                                            <Image
                                                src={user.logo_url}
                                                alt="Profile"
                                                width={40}
                                                height={40}
                                                className="object-cover"
                                            />
                                        ) : (
                                            <span className="text-indigo-600 font-bold">{userInitials}</span>
                                        )}
                                    </button>

                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in zoom-in duration-200">
                                            <div className="px-4 py-3 border-b border-slate-50">
                                                <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                                                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                            </div>
                                            <Link
                                                href="/dashboard"
                                                onClick={() => setIsProfileOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#4353B9] transition-colors"
                                            >
                                                <UserIcon size={18} />
                                                Dashboard
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    setIsProfileOpen(false);
                                                    handleLogout();
                                                }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                                            >
                                                <LogOut size={18} />
                                                Log Out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link href="/login" className="text-sm font-black text-slate-900 hover:text-[#4353B9] transition-colors px-3 py-1">
                                        Log In
                                    </Link>
                                    <Link
                                        href="/signup"
                                        className="bg-[#4353B9] hover:bg-[#34449F] text-white px-7 py-3 rounded-2xl font-black transition-all shadow-[0_10px_20px_-5px_rgba(67,83,185,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(67,83,185,0.4)] hover:-translate-y-0.5 active:scale-95 text-xs uppercase tracking-widest text-center"
                                    >
                                        Join Free
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 animate-in slide-in-from-top duration-300">
                    <form onSubmit={handleSearch} className="relative mb-4">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                        <input
                            type="search"
                            name="q"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search worksheets..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-transparent focus:bg-white text-sm font-bold text-slate-700 outline-none"
                        />
                    </form>
                    <div className="flex flex-col space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="px-4 py-3 font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col gap-3">
                            {mounted && user ? (
                                <>
                                    <Link
                                        href="/dashboard"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center py-4 font-bold text-slate-900 bg-slate-50 rounded-xl"
                                    >
                                        View Dashboard
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            handleLogout();
                                        }}
                                        className="w-full py-4 font-bold text-rose-600 border border-rose-100 rounded-xl"
                                    >
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center py-4 font-black text-slate-900"
                                    >
                                        Log In
                                    </Link>
                                    <Link
                                        href="/signup"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full bg-[#4353B9] text-white py-4 rounded-xl font-black uppercase tracking-widest text-center"
                                    >
                                        Join DigiDocks Free
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
