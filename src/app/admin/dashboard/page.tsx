"use client";

import React, { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
    Download,
    FileText,
    Users,
    TrendingUp,
    Calendar,
    Star,
    ChevronDown
} from 'lucide-react';
import {
    getTotalDownloads,
    getTotalWorksheets,
    getTotalUsers,
    getDownloadsPerDay,
    getRecentDownloads,
    getPopularCategories
} from '@/services/analyticsService';
import { Download as DownloadType } from '@/lib/firebase/firestoreUtils';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalDownloads: 0,
        totalWorksheets: 0,
        totalUsers: 0,
        trialConversions: "0%"
    });
    const [chartData, setChartData] = useState<{ date: string, count: number }[]>([]);
    const [recentDownloads, setRecentDownloads] = useState<DownloadType[]>([]);
    const [popularCategories, setPopularCategories] = useState<{ name: string, count: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [downloads, worksheets, users, activity, recent, cats] = await Promise.all([
                    getTotalDownloads(),
                    getTotalWorksheets(),
                    getTotalUsers(),
                    getDownloadsPerDay(7),
                    getRecentDownloads(5),
                    getPopularCategories()
                ]);

                setStats({
                    totalDownloads: downloads,
                    totalWorksheets: worksheets,
                    totalUsers: users,
                    trialConversions: "12.5%"
                });
                setChartData(activity);
                setRecentDownloads(recent);
                setPopularCategories(cats);
            } catch (error: any) {
                console.error("Error fetching dashboard data:", error);
                if (error?.code === 'unavailable') {
                    // console.warn("Firebase is offline. Check connection.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Helper to generate SVG path from chart data
    const generatePath = () => {
        if (chartData.length < 2) return "M0,200 L1000,200";

        const maxCount = Math.max(...chartData.map(d => d.count), 10);
        const points = chartData.map((d, i) => {
            const x = (i / (chartData.length - 1)) * 1000;
            const y = 250 - (d.count / maxCount) * 200;
            return `${x},${y}`;
        });

        return `M${points[0]} ${points.slice(1).map(p => ` L${p}`).join('')}`;
    };

    const generateAreaPath = () => {
        const linePath = generatePath();
        return `${linePath} L1000,300 L0,300 Z`;
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex h-96 items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="flex flex-col gap-12 animate-in slide-in-from-bottom-4 duration-500">
                {/* Welcome Header */}
                <div className="flex justify-between items-end bg-white/40 border border-white p-8 rounded-[40px] shadow-sm">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Welcome back, Admin</h2>
                        <p className="text-slate-500 font-medium text-base mt-2">Here is a quick summary of your platform&apos;s performance today.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl border border-slate-100 font-bold text-sm text-slate-600 hover:shadow-md transition-all">
                            <Calendar size={18} />
                            <span>Last 7 Days</span>
                            <ChevronDown size={14} />
                        </button>
                    </div>
                </div>

                {/* Summary Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Total Downloads */}
                    <div className="bg-white rounded-[32px] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-lg transition-all border-b-4 border-b-indigo-500/10 active:scale-95 cursor-pointer">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#4353B9]">
                                <Download size={24} />
                            </div>
                            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[11px] font-black border border-emerald-100">
                                <TrendingUp size={14} />
                                <span>Live</span>
                            </div>
                        </div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Downloads</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stats.totalDownloads.toLocaleString()}</h3>
                    </div>

                    {/* Total Worksheets */}
                    <div className="bg-white rounded-[32px] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-lg transition-all border-b-4 border-b-indigo-500/10 active:scale-95 cursor-pointer">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#4353B9]">
                                <FileText size={24} />
                            </div>
                            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[11px] font-black border border-emerald-100">
                                <TrendingUp size={14} />
                                <span>Stable</span>
                            </div>
                        </div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Worksheets</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stats.totalWorksheets.toLocaleString()}</h3>
                    </div>

                    {/* New Users */}
                    <div className="bg-white rounded-[32px] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-lg transition-all border-b-4 border-b-rose-500/10 active:scale-95 cursor-pointer group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#4353B9]">
                                <Users size={24} />
                            </div>
                            <div className="flex items-center gap-1.5 bg-rose-50 text-rose-600 px-3 py-1.5 rounded-xl text-[11px] font-black border border-rose-100">
                                <TrendingUp size={14} />
                                <span>Active</span>
                            </div>
                        </div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Users</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stats.totalUsers.toLocaleString()}</h3>
                    </div>

                    {/* Trial Conversions */}
                    <div className="bg-white rounded-[32px] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-lg transition-all border-b-4 border-b-amber-500/10 active:scale-95 cursor-pointer group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#4353B9]">
                                <Star size={24} />
                            </div>
                            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[11px] font-black border border-emerald-100">
                                <TrendingUp size={14} />
                                <span>3%</span>
                            </div>
                        </div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">Trial Conversions</p>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stats.trialConversions}</h3>
                    </div>
                </div>

                {/* Growth and User Activity Section */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 items-start">
                    {/* Platform Growth Chart Card */}
                    <div className="xl:col-span-2 bg-white rounded-[40px] border border-white shadow-[0_8px_40px_rgb(0,0,0,0.03)] p-12 overflow-hidden flex flex-col gap-10">
                        <div className="flex justify-between items-center px-2">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Download Activity</h3>
                                <p className="text-slate-400 text-sm font-semibold mt-2">Activity performance over the last {chartData.length} days</p>
                            </div>
                            <div className="bg-slate-50 p-1.5 rounded-[22px] flex items-center gap-2 border border-slate-100">
                                <button className="bg-white text-slate-900 text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-[16px] shadow-sm">Weekly</button>
                            </div>
                        </div>

                        {/* Dynamic SVG Chart */}
                        <div className="h-[300px] w-full relative mt-4 group">
                            <svg className="w-full h-full drop-shadow-[0_20px_40px_rgba(67,83,185,0.15)]" viewBox="0 0 1000 300" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#4353B9" stopOpacity="0.1" />
                                        <stop offset="100%" stopColor="#4353B9" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d={generatePath()}
                                    fill="none"
                                    stroke="#4353B9"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                />
                                <path
                                    d={generateAreaPath()}
                                    fill="url(#chartGradient)"
                                />
                            </svg>

                            <div className="absolute inset-x-0 bottom-[-24px] flex justify-between px-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                {chartData.length > 0 ? chartData.map((d, i) => (
                                    <span key={i}>{d.date}</span>
                                )) : (
                                    <>
                                        <span>Mon</span>
                                        <span>Tue</span>
                                        <span>Wed</span>
                                        <span>Thu</span>
                                        <span>Fri</span>
                                        <span>Sat</span>
                                        <span>Sun</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar components in dashboard: Upgrade and Top Users placeholder */}
                    <div className="flex flex-col gap-10 h-full">
                        <div className="bg-gradient-to-br from-[#4353B9] to-[#34449F] rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-600/30 group">
                            <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-300/30 transition-all duration-700"></div>
                            <div className="relative z-10 flex flex-col h-full justify-between items-start gap-12">
                                <div className="space-y-4">
                                    <h3 className="text-[28px] font-black leading-tight tracking-tight">System Status</h3>
                                    <p className="text-indigo-50 font-medium text-sm leading-relaxed opacity-90 max-w-[200px]">Firestore and Storage are currently operational.</p>
                                </div>
                                <button className="w-full bg-white text-[#4353B9] px-8 py-4 rounded-[22px] font-black text-sm tracking-wide shadow-xl active:scale-95 transition-all">Check Stability</button>
                            </div>
                        </div>

                        {/* Top Categories - Live Data */}
                        <div className="bg-white rounded-[40px] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-10 flex flex-col gap-8">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none px-2">Top Categories</h3>
                            <div className="space-y-6">
                                {popularCategories.length > 0 ? popularCategories.map((cat, i) => {
                                    const max = Math.max(...popularCategories.map(c => c.count), 1);
                                    const pct = Math.round((cat.count / max) * 100);
                                    return (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between items-center px-1">
                                                <span className="text-xs font-black text-slate-700 uppercase tracking-wide">{cat.name}</span>
                                                <span className="text-xs font-black text-slate-400">{cat.count}</span>
                                            </div>
                                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    style={{ width: `${pct}%` }}
                                                    className="h-full bg-[#4353B9] rounded-full transition-all duration-700"
                                                />
                                            </div>
                                        </div>
                                    );
                                }) : (
                                    <p className="text-slate-400 text-sm italic px-2">No categories yet. Add worksheets to see data.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Table - Connected */}
                <div className="bg-white rounded-[40px] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden">
                    <div className="px-12 py-10 border-b border-slate-50 flex justify-between items-center bg-white/50">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Recent Download Activity</h3>
                            <p className="text-slate-400 font-semibold text-sm mt-2">Monitor worksheet downloads in real-time</p>
                        </div>
                        <button className="text-[#4353B9] font-black text-xs uppercase tracking-widest hover:bg-[#4353B9]/5 px-6 py-3 rounded-2xl transition-all">View History</button>
                    </div>

                    <div className="overflow-x-auto min-w-full">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="px-12 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Worksheet</th>
                                    <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">User ID</th>
                                    <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Institute</th>
                                    <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date</th>
                                    <th className="px-12 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentDownloads.length > 0 ? (
                                    recentDownloads.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 group cursor-pointer transition-all">
                                            <td className="px-12 py-7">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 bg-indigo-100 text-[#4353B9] rounded-[14px] flex items-center justify-center font-black shadow-sm group-hover:scale-105 transition-transform`}>
                                                        {row.worksheet_title ? row.worksheet_title.charAt(0) : 'W'}
                                                    </div>
                                                    <span className="text-[13px] font-black text-slate-900 tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
                                                        {row.worksheet_title || 'Unknown Worksheet'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-7">
                                                <span className="text-[13px] font-bold text-slate-500 truncate block w-24">
                                                    {row.user_id === 'guest' ? 'Guest' : (row.user_id || 'N/A')}
                                                </span>
                                            </td>
                                            <td className="px-10 py-7">
                                                <span className="text-[13px] font-semibold text-slate-600">{row.institute_name || 'N/A'}</span>
                                            </td>
                                            <td className="px-10 py-7 text-slate-400 text-[13px] font-bold">
                                                {row.created_at ? row.created_at.toDate().toLocaleDateString() : 'N/A'}
                                            </td>
                                            <td className="px-12 py-7">
                                                <div className="flex justify-center">
                                                    <span className="bg-emerald-50 text-emerald-600 border-emerald-100 px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm">
                                                        Success
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-12 py-20 text-center text-slate-400 font-medium">
                                            No recent activity found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
