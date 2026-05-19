"use client";

import React from 'react';
import {
    Search,
    Bell,
    Settings,
    Plus
} from 'lucide-react';
import Link from 'next/link';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { CloudOff } from 'lucide-react';

export default function AdminNavbar() {
    const isOnline = useOnlineStatus();

    return (
        <header className="h-[100px] w-full bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center px-12 z-40 sticky top-0">
            {/* Status Pulse */}
            {!isOnline && (
                <div className="absolute top-[100%] left-0 right-0 h-1 bg-rose-500/20 overflow-hidden">
                    <div className="h-full bg-rose-500 w-1/3 animate-[shimmer_2s_infinite]" style={{ backgroundSize: '200% 100%' }}></div>
                </div>
            )}
            {/* Search Bar */}
            <div className="flex-1 max-w-xl pr-12">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none transition-colors group-focus-within:text-[#4353B9]">
                        <Search className="h-4.5 w-4.5 text-slate-400 group-focus-within:text-[#4353B9] transition-colors" />
                    </div>
                    <input
                        type="search"
                        placeholder="Search data, users, or reports..."
                        className="block w-full pl-14 pr-12 py-4 rounded-[26px] bg-slate-50 border-2 border-transparent focus:bg-white focus:border-[#4353B9]/20 focus:ring-4 focus:ring-[#4353B9]/5 outline-none text-sm font-semibold transition-all text-slate-800 placeholder:text-slate-400"
                    />
                    <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
                        <kbd className="hidden sm:inline-flex items-center px-2 py-1 bg-white border border-slate-200 rounded-lg text-[9px] font-black text-slate-400 tracking-widest leading-none shadow-sm uppercase">⌘K</kbd>
                    </div>
                </div>
            </div>

            {/* Right Interface Elements */}
            <div className="flex items-center gap-6">
                {!isOnline && (
                    <div className="flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-rose-100 animate-pulse">
                        <CloudOff size={14} />
                        Offline
                    </div>
                )}
                <div className="flex items-center gap-2 pr-4 border-r border-slate-100">
                    <button className="relative w-12 h-12 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-2xl transition-all group">
                        <Bell size={22} className="group-hover:rotate-12 transition-transform" />
                        <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/20 shadow-lg shadow-rose-500/50"></span>
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-2xl transition-all group">
                        <Settings size={22} className="group-hover:rotate-45 transition-all" />
                    </button>
                </div>

                <Link href="/admin/worksheets/new" className="flex items-center gap-3 bg-[#4353B9] text-white px-8 py-4 rounded-[26px] font-bold text-sm tracking-wide shadow-lg shadow-[#4353B9]/30 hover:shadow-xl hover:scale-[1.02] transform transition-all active:scale-[0.98]">
                    <Plus size={18} strokeWidth={3} />
                    <span>New Worksheet</span>
                </Link>
            </div>
        </header>
    );
}
