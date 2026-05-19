"use client";

import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
    Search,
    Filter,
    Plus,
    FileText,
    Download,
    Edit2,
    Trash2,
    ExternalLink,
    ChevronDown,
    LayoutGrid,
    List,
    Star,
    RefreshCw,
    Loader2,
    Clock
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { getAllWorksheets, deleteWorksheet } from '@/services/worksheetService';
import { Worksheet } from '@/lib/firebase/firestoreUtils';
import Image from 'next/image';

export default function WorksheetsListPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
    const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const fetchWorksheets = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await getAllWorksheets();
            setWorksheets(data);
        } catch (error) {
            console.error('Error fetching worksheets:', error);
            toast.error('Failed to load worksheets');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWorksheets();
    }, [fetchWorksheets]);

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setIsDeleting(id);
        try {
            await deleteWorksheet(id);
            setWorksheets(prev => prev.filter(w => w.id !== id));
            toast.success('Worksheet deleted');
        } catch (error) {
            console.error('Error deleting worksheet:', error);
            toast.error('Failed to delete worksheet');
        } finally {
            setIsDeleting(null);
        }
    };

    const filteredWorksheets = worksheets.filter(ws => {
        const matchesSearch = !searchQuery ||
            ws.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ws.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (ws.grade && ws.grade.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = !categoryFilter || ws.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const uniqueCategories = [...new Set(worksheets.map(w => w.category))];

    const formatDate = (ws: Worksheet) => {
        if (!ws.created_at) return 'N/A';
        try {
            return ws.created_at.toDate().toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
            });
        } catch {
            return 'N/A';
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 px-2">
                    <div className="space-y-3">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Worksheet Inventory</h2>
                        <p className="text-slate-500 font-semibold text-lg">
                            {isLoading ? 'Loading...' : `${filteredWorksheets.length} of ${worksheets.length} worksheets`}
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={fetchWorksheets}
                            disabled={isLoading}
                            className="flex items-center gap-3 bg-white border-2 border-slate-100 hover:bg-slate-50 px-8 py-3.5 rounded-[22px] font-black text-xs text-slate-400 uppercase tracking-widest transition-all shadow-sm disabled:opacity-60"
                        >
                            <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                            <span>Refresh</span>
                        </button>
                        <Link href="/admin/worksheets/new" className="flex items-center gap-3 bg-[#4353B9] text-white px-10 py-4 rounded-[26px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:scale-[1.02] transform transition-all active:scale-[0.98]">
                            <Plus size={18} strokeWidth={3} />
                            <span>Add Worksheet</span>
                        </Link>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="bg-white/40 border-2 border-white rounded-[40px] p-10 flex flex-col lg:flex-row justify-between items-center gap-10 shadow-sm overflow-hidden">
                    <div className="flex-1 w-full relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#4353B9] transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Search by title, subject, or grade level..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[24px] py-4 px-14 text-sm font-bold placeholder:text-slate-300 outline-none transition-all shadow-inner"
                        />
                    </div>
                    <div className="flex items-center gap-6 w-full lg:w-auto">
                        <div className="relative">
                            <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="pl-10 pr-8 py-4 bg-white border-2 border-slate-50 rounded-[22px] shadow-sm text-xs font-black text-slate-600 uppercase tracking-widest outline-none cursor-pointer appearance-none"
                            >
                                <option value="">All Categories</option>
                                {uniqueCategories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" />
                        </div>
                        <div className="h-10 w-[2px] bg-slate-200/50 hidden lg:block"></div>
                        <div className="flex bg-slate-100 p-2 rounded-[20px] shadow-inner">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-3 rounded-[16px] transition-all ${viewMode === 'grid' ? 'bg-white text-[#4353B9] shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <LayoutGrid size={20} strokeWidth={2.5} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-3 rounded-[16px] transition-all ${viewMode === 'list' ? 'bg-white text-[#4353B9] shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <List size={20} strokeWidth={2.5} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="animate-spin text-indigo-500" size={48} />
                    </div>
                ) : filteredWorksheets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 bg-white rounded-[50px] border border-white shadow-sm">
                        <FileText className="text-slate-200 mb-4" size={72} strokeWidth={0.5} />
                        <p className="text-slate-400 font-black uppercase tracking-widest text-sm">
                            {searchQuery || categoryFilter ? 'No worksheets match your search' : 'No worksheets yet. Upload your first one!'}
                        </p>
                        {!searchQuery && !categoryFilter && (
                            <Link href="/admin/worksheets/new" className="mt-6 bg-[#4353B9] text-white px-8 py-3 rounded-[20px] text-xs font-black uppercase tracking-widest shadow-lg">
                                + Add Worksheet
                            </Link>
                        )}
                    </div>
                ) : viewMode === 'list' ? (
                    /* List View */
                    <div className="bg-white rounded-[50px] border border-white shadow-[0_15px_60px_rgb(0,0,0,0.02)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-slate-50/50 border-b border-slate-50">
                                        <th className="px-12 py-10 text-left text-[11px] font-black text-slate-300 uppercase tracking-[0.25em]">Title & Subject</th>
                                        <th className="px-10 py-10 text-left text-[11px] font-black text-slate-300 uppercase tracking-[0.25em]">Grade</th>
                                        <th className="px-10 py-10 text-left text-[11px] font-black text-slate-300 uppercase tracking-[0.25em]">Downloads</th>
                                        <th className="px-10 py-10 text-left text-[11px] font-black text-slate-300 uppercase tracking-[0.25em]">Added On</th>
                                        <th className="px-12 py-10 text-right text-[11px] font-black text-slate-300 uppercase tracking-[0.25em]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredWorksheets.map((ws) => (
                                        <tr key={ws.id} className="hover:bg-indigo-50/10 group cursor-pointer transition-all active:scale-[0.995]">
                                            <td className="px-12 py-8">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-16 h-16 bg-slate-50 rounded-[22px] border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:scale-105 transition-all shadow-sm overflow-hidden">
                                                        {ws.thumbnail_url ? (
                                                            <Image src={ws.thumbnail_url} alt={ws.title} fill sizes="4rem" className="object-cover" />
                                                        ) : (
                                                            <FileText size={28} strokeWidth={1} />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-[15px] font-black text-slate-900 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors uppercase max-w-xs truncate">{ws.title}</h4>
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{ws.category}{ws.subcategory ? ` • ${ws.subcategory}` : ''}</p>
                                                        {ws.is_premium && (
                                                            <span className="inline-flex items-center gap-1 mt-1 bg-amber-50 text-amber-600 border border-amber-100 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
                                                                <Star size={9} fill="currentColor" /> Premium
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className="text-xs font-black text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                                                    {ws.grade || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-2 text-[15px] font-black text-slate-900 tracking-tighter leading-none">
                                                    <Download size={14} className="text-slate-300" />
                                                    <span>{(ws.downloads || 0).toLocaleString()}</span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-2.5 text-slate-400">
                                                    <Clock size={14} />
                                                    <span className="text-xs font-bold">{formatDate(ws)}</span>
                                                </div>
                                            </td>
                                            <td className="px-12 py-8 text-right">
                                                <div className="flex justify-end gap-2">
                                                    {ws.pdf_url && (
                                                        <a href={ws.pdf_url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-slate-300 hover:text-indigo-600 hover:scale-110 rounded-2xl transition-all border border-slate-50 shadow-sm active:scale-90">
                                                            <ExternalLink size={18} />
                                                        </a>
                                                    )}
                                                    <Link href={`/admin/worksheets/new?edit=${ws.id}`} className="p-3 bg-white text-slate-300 hover:text-indigo-600 hover:scale-110 rounded-2xl transition-all border border-slate-50 shadow-sm active:scale-90">
                                                        <Edit2 size={18} />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(ws.id, ws.title)}
                                                        disabled={isDeleting === ws.id}
                                                        className="p-3 bg-white text-slate-300 hover:text-rose-500 hover:scale-110 rounded-2xl transition-all border border-slate-50 shadow-sm active:scale-90 disabled:opacity-60"
                                                    >
                                                        {isDeleting === ws.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-12 py-10 bg-slate-50/30 border-t border-slate-50 flex justify-between items-center">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                {filteredWorksheets.length} total worksheet{filteredWorksheets.length !== 1 ? 's' : ''}
                            </p>
                        </div>
                    </div>
                ) : (
                    /* Grid View */
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
                        {filteredWorksheets.map((ws) => (
                            <div key={ws.id} className="group bg-white rounded-[40px] border border-white shadow-[0_15px_50px_rgb(0,0,0,0.03)] p-8 flex flex-col gap-6 hover:shadow-xl transition-all transform hover:-translate-y-2 active:scale-95 cursor-pointer relative overflow-hidden">
                                <div className="absolute top-6 right-6 z-10">
                                    {ws.is_premium ? (
                                        <span className="flex items-center gap-1 bg-amber-50 text-amber-600 border border-amber-100 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-sm">
                                            <Star size={9} fill="currentColor" /> Premium
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>Free
                                        </span>
                                    )}
                                </div>
                                <div className="h-44 bg-slate-50 rounded-[32px] border border-slate-100 flex items-center justify-center text-slate-200 group-hover:bg-[#4353B9]/5 group-hover:text-[#4353B9]/30 transition-all relative overflow-hidden">
                                    {ws.thumbnail_url ? (
                                        <Image src={ws.thumbnail_url} alt={ws.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                                    ) : (
                                        <FileText size={64} strokeWidth={0.5} />
                                    )}
                                    <div className="absolute bottom-5 right-5 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <ExternalLink size={18} className="text-[#4353B9]" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-lg font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors uppercase line-clamp-2">{ws.title}</h4>
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{ws.category}{ws.grade ? ` • ${ws.grade}` : ''}</p>
                                </div>
                                <div className="pt-6 border-t border-slate-50 flex justify-between items-center mt-auto">
                                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                                        <Download size={14} className="text-slate-400" />
                                        <span className="text-[13px] tracking-tight">{(ws.downloads || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="flex gap-1">
                                        <Link href={`/admin/worksheets/new?edit=${ws.id}`} className="w-9 h-9 flex items-center justify-center bg-slate-50 hover:bg-[#4353B9] hover:text-white rounded-xl text-slate-400 transition-all">
                                            <Edit2 size={16} />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(ws.id, ws.title)}
                                            disabled={isDeleting === ws.id}
                                            className="w-9 h-9 flex items-center justify-center bg-slate-50 hover:bg-rose-500 hover:text-white rounded-xl text-slate-400 transition-all disabled:opacity-60"
                                        >
                                            {isDeleting === ws.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={16} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
