"use client";

import React from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedRoute adminOnly={true}>
            <div className="min-h-screen bg-[#F8FAFC] flex font-sans antialiased text-slate-700 selection:bg-indigo-100 selection:text-indigo-900">
                {/* Sidebar remains fixed */}
                <AdminSidebar />

                {/* Content area: scrolls independently */}
                <div className="flex-1 ml-[260px] flex flex-col min-w-0">
                    <AdminNavbar />

                    <main className="flex-1 p-12 max-w-[1600px] w-full mx-auto animate-in fade-in duration-500">
                        {children}
                    </main>

                    {/* Global Admin Footer */}
                    <footer className="px-12 py-8 flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-slate-100 bg-white/50 border-t-slate-50 opacity-60 hover:opacity-100 transition-opacity">
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none">© 2023 AdminPanel SaaS Platform. All rights reserved.</p>
                        <div className="flex gap-8">
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 cursor-pointer transition-colors">Privacy Policy</span>
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 cursor-pointer transition-colors">Terms of Service</span>
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 cursor-pointer transition-colors">Documentation</span>
                        </div>
                    </footer>
                </div>
            </div>
        </ProtectedRoute>
    );
}
