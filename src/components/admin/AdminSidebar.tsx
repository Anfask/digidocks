"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileStack,
    Layers,
    Megaphone,
    LineChart,
    Users,
    Settings,
    LogOut,
    BookOpen
} from 'lucide-react';

export default function AdminSidebar() {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
        { name: 'Worksheets', icon: FileStack, href: '/admin/worksheets' },
        { name: 'Categories', icon: Layers, href: '/admin/categories' },
        { name: 'Ad Management', icon: Megaphone, href: '/admin/ads' },
        { name: 'Analytics', icon: LineChart, href: '/admin/ads' },
        { name: 'Users', icon: Users, href: '/admin/dashboard' },
    ];

    const systemItems = [
        { name: 'Settings', icon: Settings, href: '/admin/settings' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-full w-[260px] bg-white border-r border-slate-100 flex flex-col z-50">
            {/* Logo Section */}
            <div className="p-8 pb-10">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-[#4353B9] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#4353B9]/30 group-hover:scale-105 transition-transform">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <h1 className="font-black text-slate-900 text-lg leading-tight tracking-tight">AdminPanel</h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Management Console</p>
                    </div>
                </Link>
            </div>

            {/* Main Menu */}
            <nav className="flex-1 px-4 space-y-1">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold text-sm transition-all group ${isActive
                                ? 'bg-indigo-50 text-[#4353B9]'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                }`}
                        >
                            <item.icon size={20} className={isActive ? 'text-[#4353B9]' : 'text-slate-400 group-hover:text-slate-600'} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}

                <div className="pt-8 pb-2">
                    <p className="px-5 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">System</p>
                </div>

                {systemItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold text-sm transition-all group ${isActive
                                ? 'bg-indigo-50 text-[#4353B9]'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                }`}
                        >
                            <item.icon size={20} className={isActive ? 'text-[#4353B9]' : 'text-slate-400 group-hover:text-slate-600'} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            {/* User Profile */}
            <div className="p-6">
                <div className="p-4 bg-slate-50 rounded-3xl flex items-center gap-3 border border-slate-100 group cursor-pointer hover:bg-white hover:border-indigo-100 transition-all">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white bg-slate-200">
                        <Image
                            src="/alex_rivera.png"
                            alt="Alex Rivera"
                            width={40}
                            height={40}
                            className="object-cover"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-[13px] font-black text-slate-900 truncate tracking-tight">Alex Rivera</h4>
                        <p className="text-[10px] font-bold text-slate-400 truncate uppercase mt-0.5">System Admin</p>
                    </div>
                    <button className="p-1.5 text-slate-300 hover:text-rose-500 transition-colors">
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
