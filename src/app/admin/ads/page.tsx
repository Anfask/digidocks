"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminLayout from '@/components/admin/AdminLayout';
import {
    Megaphone,
    BarChart3,
    Code,
    Save,
    TrendingUp,
    ChevronRight,
    Plus,
    Layout as LayoutIcon,
    RefreshCw,
    ShieldAlert,
    UserCheck,
    FileDown,
    Activity,
    CheckCircle2,
    Globe
} from 'lucide-react';
import {
    getAllAds,
    updateAd,
    Ad
} from '@/services/adService';
import { toast } from 'react-hot-toast';

interface AdCardProps {
    ad: Ad;
    isSaving: boolean;
    onSave: (script: string) => void;
}

const AdCard = ({ ad, isSaving, onSave }: AdCardProps) => {
    const [script, setScript] = useState(ad.script);

    return (
        <div className="group bg-white rounded-[44px] shadow-[0_20px_60px_rgb(0,0,0,0.03)] border border-white p-10 flex flex-col gap-8 hover:shadow-2xl transition-all relative overflow-hidden active:scale-[0.98]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-bl-[100px] -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="h-44 bg-slate-50 rounded-[35px] border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-[#4353B9] group-hover:border-indigo-100 transition-all relative z-10">
                <LayoutIcon size={56} strokeWidth={0.5} />
            </div>
            <div className="relative z-10">
                <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors uppercase leading-tight">{ad.placement.replace(/_/g, ' ')}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Ad Slot</p>
            </div>
            <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">HTML Template</label>
                    <Code size={12} className="text-slate-300" />
                </div>
                <textarea
                    className="w-full h-36 bg-slate-50 rounded-[30px] p-8 text-xs font-mono text-slate-600 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 outline-none resize-none transition-all shadow-inner"
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                ></textarea>
            </div>
            <button
                onClick={() => onSave(script)}
                disabled={isSaving}
                className="w-full h-16 bg-[#4353B9] hover:bg-slate-900 text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-[24px] shadow-lg shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:bg-slate-300 disabled:shadow-none"
            >
                {isSaving ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
                <span>{isSaving ? 'Deployment Pending...' : 'Commit Changes'}</span>
            </button>
        </div>
    );
};

export default function AdminAdsPage() {
    const [ads, setAds] = useState<Ad[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState<string | null>(null);

    useEffect(() => {
        const fetchAds = async () => {
            try {
                const data = await getAllAds();
                setAds(data);
            } catch (error) {
                console.error("Error fetching ads:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAds();
    }, []);

    const handleUpdateAd = async (id: string, script: string) => {
        setIsSaving(id);
        try {
            await updateAd(id, { script });
            toast.success('Ad placement updated successfully');
            // Optimistic update
            setAds(prev => prev.map(ad => ad.id === id ? { ...ad, script } : ad));
        } catch (error) {
            console.error("Error updating ad:", error);
            toast.error('Failed to update ad');
        } finally {
            setIsSaving(null);
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col gap-16 animate-in slide-in-from-bottom-6 duration-1000">
                {/* Modern Header Section with Glass Finish */}
                <div className="flex items-end justify-between px-6 py-8 bg-white/40 border border-white rounded-[40px] shadow-sm backdrop-blur-xl">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-[#4353B9] mb-1">
                            <Megaphone size={20} strokeWidth={3} />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Advertising Management</span>
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">RevOps & Analytics</h2>
                        <p className="text-slate-500 font-semibold text-lg flex items-center gap-2">
                            Global platform revenue and ad slot configuration control.
                            <span className="inline-flex items-center gap-1.5 bg-[#4353B9]/5 text-[#4353B9] px-3 py-1 rounded-full text-[10px] border border-[#4353B9]/10 ml-2">
                                <Globe size={12} />
                                Multi-Region Active
                            </span>
                        </p>
                    </div>
                </div>

                {/* Growth Strategy Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { label: 'Ad Revenue', val: '$14,280', growth: '+24%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                        { label: 'Active Slots', val: '12 / 15', growth: '92%', icon: Megaphone, color: 'text-[#4353B9]', bg: 'bg-indigo-50' },
                        { label: 'EPMV', val: '$8.45', growth: '+$1.20', icon: BarChart3, color: 'text-indigo-500', bg: 'bg-indigo-50/50' },
                        { label: 'Fill Rate', val: '98.5%', growth: 'Critical', icon: CheckCircle2, color: 'text-amber-500', bg: 'bg-amber-50' },
                    ].map((stat, i) => (
                        <div key={i} className="group bg-white rounded-[32px] p-8 border border-white shadow-[0_15px_40px_rgb(0,0,0,0.02)] hover:shadow-xl transition-all border-b-8 border-b-transparent hover:border-b-indigo-500/10 cursor-pointer active:scale-95">
                            <div className="flex justify-between items-start mb-6">
                                <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                                    <stat.icon size={26} strokeWidth={2.5} />
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${stat.color} ${stat.bg} border-white shadow-inner`}>{stat.growth}</span>
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[.2em] mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight leading-none">{stat.val}</h3>
                        </div>
                    ))}
                </div>

                {/* Intelligent Ad Slot System */}
                <div className="flex flex-col gap-10 bg-slate-50/50 p-12 rounded-[60px] border border-white/40 shadow-inner">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#4353B9] shadow-lg border border-slate-50">
                                <LayoutIcon size={28} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Global Ad Placements</h3>
                                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-2">Active CDN-powered slot configuration</p>
                            </div>
                        </div>
                        <button className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[24px] font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                            <Plus size={18} strokeWidth={3} />
                            <span>Register New Slot</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {isLoading ? (
                            <div className="col-span-full h-64 flex items-center justify-center">
                                <RefreshCw className="animate-spin text-indigo-500" size={40} />
                            </div>
                        ) : ads.length === 0 ? (
                            <div className="col-span-full h-64 flex flex-col items-center justify-center bg-white rounded-[44px] shadow-sm border border-white">
                                <Megaphone className="text-slate-200 mb-4" size={60} />
                                <p className="text-slate-400 font-black uppercase tracking-widest">No active ad slots configured</p>
                            </div>
                        ) : (
                            ads.map((ad) => (
                                <AdCard
                                    key={ad.id}
                                    ad={ad}
                                    isSaving={isSaving === ad.id}
                                    onSave={(script) => handleUpdateAd(ad.id, script)}
                                />
                            ))
                        )}
                    </div>
                </div>

                {/* Deep Analytics Visuals */}
                <div className="flex flex-col gap-10">
                    <div className="flex items-center gap-5 px-4">
                        <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#4353B9] border border-white shadow-sm">
                            <BarChart3 size={28} strokeWidth={2.5} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Conversion & Traffic Core</h3>
                            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-2">Real-time data visualization since session start</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                        {/* Traffic Bar Chart */}
                        <div className="lg:col-span-8 bg-white rounded-[50px] border border-white shadow-[0_20px_80px_rgb(0,0,0,0.03)] p-12 flex flex-col gap-12 overflow-hidden relative group">
                            <div className="flex justify-between items-center pb-8 border-b border-slate-50 mb-4">
                                <div>
                                    <h4 className="text-xl font-black text-slate-900 uppercase">Traffic Distribution</h4>
                                    <p className="text-[10px] font-black text-[#4353B9] uppercase mt-1 tracking-widest">Weighted daily sessions</p>
                                </div>
                                <div className="flex gap-4">
                                    <select className="bg-slate-50 border-none rounded-[18px] text-[10px] font-black uppercase tracking-widest px-8 py-3 shadow-inner outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500/20">
                                        <option>Historical: 30D</option>
                                        <option>Velocity: 7D</option>
                                    </select>
                                </div>
                            </div>

                            <div className="h-[280px] flex items-end justify-between gap-5 px-4">
                                {[35, 65, 40, 30, 60, 80, 55, 70, 40, 75, 90, 50, 65, 45, 85].map((h, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-4 group/bar h-full justify-end">
                                        <div
                                            style={{ height: `${h}%` }}
                                            className={`${i === 10 ? 'bg-[#4353B9] shadow-2xl shadow-indigo-600/50' : 'bg-slate-100 group-hover/bar:bg-indigo-100'} w-full rounded-2xl transition-all duration-700 relative cursor-pointer active:scale-90`}
                                        >
                                            <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-4 py-2 rounded-xl opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none scale-50 group-hover/bar:scale-100 uppercase tracking-widest before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-slate-900">
                                                {h * 12}
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">0{i + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Popular Categories Donut Style */}
                        <div className="lg:col-span-4 bg-white rounded-[50px] border border-white shadow-[0_20px_80px_rgb(0,0,0,0.03)] p-12 flex flex-col gap-10">
                            <h4 className="text-xl font-black text-slate-900 uppercase px-2 mb-2">Category Split</h4>
                            <div className="flex-1 flex flex-col justify-center space-y-10">
                                {[
                                    { name: 'Mathematics', val: 42, color: 'bg-[#4353B9]', icon: 'Σ' },
                                    { name: 'Science', val: 28, color: 'bg-indigo-400', icon: '⌬' },
                                    { name: 'Language Arts', val: 18, color: 'bg-indigo-200', icon: '文' },
                                    { name: 'History', val: 12, color: 'bg-slate-100', icon: '🏺' }
                                ].map((cat, idx) => (
                                    <div key={idx} className="flex flex-col gap-4 group active:scale-[0.98] transition-all cursor-pointer">
                                        <div className="flex justify-between items-center px-1">
                                            <div className="flex items-center gap-3">
                                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-[13px] font-black ${cat.color} ${idx === 3 ? 'text-slate-400' : 'text-white'}`}>{cat.icon}</span>
                                                <span className="text-xs font-black text-slate-600 uppercase tracking-wide">{cat.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-black text-slate-900 leading-none">{cat.val}%</span>
                                                <TrendingUp size={12} className="text-emerald-500" />
                                            </div>
                                        </div>
                                        <div className="h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5 shadow-inner">
                                            <div
                                                style={{ width: `${cat.val}%` }}
                                                className={`h-full ${cat.color} rounded-full transition-all duration-1000 shadow-xl group-hover:brightness-90`}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full bg-slate-50 border border-slate-100 py-4 rounded-[22px] text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:bg-white hover:text-[#4353B9] hover:border-indigo-100 transition-all active:scale-95 shadow-sm">View Full Breakdown</button>
                        </div>
                    </div>
                </div>

                {/* Audit Stream */}
                <div className="bg-white/60 border border-white rounded-[60px] p-12 flex flex-col gap-10 shadow-xl backdrop-blur-3xl overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/20 blur-[100px] -mr-[250px] -mt-[250px] pointer-events-none group-hover:bg-indigo-100/20 transition-all duration-1000"></div>
                    <div className="flex justify-between items-center relative z-10 px-4">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-[#4353B9]/5 rounded-[22px] flex items-center justify-center text-[#4353B9] border border-[#4353B9]/10">
                                <Activity size={28} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none uppercase">Platform Audit Stream</h3>
                                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-2">Live administrative activity log</p>
                            </div>
                        </div>
                        <Link href="#" className="flex items-center gap-3 bg-white px-8 py-4 rounded-[22px] text-[#4353B9] text-[10px] font-black uppercase tracking-[.2em] shadow-sm hover:shadow-md transition-all active:scale-95 border border-indigo-50">
                            <span>Access Full Archives</span>
                            <ChevronRight size={16} strokeWidth={3} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {[
                            { label: 'Security Breach', time: 'Just now', icon: ShieldAlert, color: 'bg-rose-500', bg: 'bg-rose-50 text-rose-600', border: 'border-rose-100' },
                            { label: 'Bulk Download', time: '12m ago', icon: FileDown, color: 'bg-[#4353B9]', bg: 'bg-indigo-50 text-[#4353B9]', border: 'border-indigo-100' },
                            { label: 'Admin Login', time: '45m ago', icon: UserCheck, color: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-100' },
                            { label: 'Script Update', time: '2h ago', icon: Code, color: 'bg-amber-500', bg: 'bg-amber-50 text-amber-600', border: 'border-amber-100' }
                        ].map((stat, idx) => (
                            <div key={idx} className={`flex items-center gap-5 p-6 bg-white border ${stat.border} rounded-[35px] shadow-sm hover:shadow-xl transition-all active:scale-95 group cursor-pointer`}>
                                <div className={`w-16 h-16 ${stat.bg} rounded-[24px] flex items-center justify-center border-2 border-white shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                                    <stat.icon size={26} strokeWidth={2.5} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h5 className="text-[13px] font-black text-slate-900 tracking-tight uppercase leading-none">{stat.label}</h5>
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{stat.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
