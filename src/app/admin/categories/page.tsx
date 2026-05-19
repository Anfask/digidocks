"use client";

import React, { useState, useEffect, useCallback } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
    Layers,
    Plus,
    Search,
    Edit2,
    Trash2,
    ChevronRight,
    MoreVertical,
    BookOpen,
    GraduationCap,
    Tags,
    Save,
    X,
    CheckCircle2,
    Loader2,
    FolderTree,
    Activity,
    ArrowRight,
    Clock
} from 'lucide-react';
import {
    getAllCategories,
    getAllSubcategories,
    getAllGrades,
    createCategory,
    createSubcategory,
    createGrade,
    deleteCategory,
    deleteSubcategory,
    deleteGrade,
    Category,
    Subcategory,
    Grade
} from '@/services/categoryService';

// Normalize the items for the table to avoid TS errors
type TableItem = {
    id: string;
    name: string;
    slug: string;
    created_at: { toDate: () => Date };
    worksheet_count?: number;
    parentCategory?: string;
    level?: string;
    count?: number;
    icon_url?: string;
    description?: string;
};

type TabType = 'categories' | 'subcategories' | 'grades';

export default function CategoryManagementPage() {
    const [activeTab, setActiveTab] = useState<TabType>('categories');
    const [categories, setCategories] = useState<Category[]>([]);
    const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
    const [grades, setGrades] = useState<Grade[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isActionLoading, setIsActionLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [recentActions, setRecentActions] = useState<{ action: string, item: string, time: string }[]>([]);

    // Form States
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        parentCategory: '',
        level: 'Elementary',
        icon_url: 'Layers',
        description: ''
    });

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [cats, subCats, grdList] = await Promise.all([
                getAllCategories(),
                getAllSubcategories(),
                getAllGrades()
            ]);
            setCategories(cats);
            setSubcategories(subCats);
            setGrades(grdList);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        // Simulated recent actions for the UI
        setRecentActions([
            { action: 'Initial Load', item: 'System Catalog', time: 'Just now' },
            { action: 'Monitoring', item: 'Taxonomy Engine', time: 'Active' }
        ]);
    }, [fetchData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };
            if (name === 'name') {
                newData.slug = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
            }
            return newData;
        });
    };

    const addRecentAction = (action: string, item: string) => {
        setRecentActions(prev => [
            { action, item, time: '1s ago' },
            ...prev.slice(0, 4)
        ]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;

        setIsActionLoading(true);
        try {
            if (activeTab === 'categories') {
                const newCat: Omit<Category, "id" | "created_at"> = {
                    name: formData.name,
                    slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-'),
                    icon_url: formData.icon_url || 'Layers',
                    description: formData.description || '',
                    worksheet_count: 0
                };
                await createCategory(newCat);
                addRecentAction('Created Category', formData.name);
            } else if (activeTab === 'subcategories') {
                const newSub: Omit<Subcategory, "id" | "created_at"> = {
                    name: formData.name,
                    slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-'),
                    parentCategory: formData.parentCategory || (categories.length > 0 ? categories[0].name : 'General'),
                    count: 0
                };
                await createSubcategory(newSub);
                addRecentAction('Added Sub-topic', formData.name);
            } else if (activeTab === 'grades') {
                const newGrade: Omit<Grade, "id" | "created_at"> = {
                    name: formData.name,
                    slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-'),
                    level: formData.level,
                    count: 0
                };
                await createGrade(newGrade);
                addRecentAction('Defined Grade', formData.name);
            }

            // Reset form and refresh data
            setFormData({
                name: '',
                slug: '',
                parentCategory: '',
                level: 'Elementary',
                icon_url: 'Layers',
                description: ''
            });
            setShowAddForm(false);
            await fetchData();
        } catch (error) {
            console.error("Error adding item:", error);
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) return;

        setIsActionLoading(true);
        try {
            if (activeTab === 'categories') {
                await deleteCategory(id);
                addRecentAction('Deleted Category', name);
            } else if (activeTab === 'subcategories') {
                await deleteSubcategory(id);
                addRecentAction('Removed Sub-topic', name);
            } else if (activeTab === 'grades') {
                await deleteGrade(id);
                addRecentAction('Deleted Grade', name);
            }
            await fetchData();
        } catch (error) {
            console.error("Error deleting item:", error);
        } finally {
            setIsActionLoading(false);
        }
    };

    const filteredData = () => {
        const query = searchQuery.toLowerCase();
        if (activeTab === 'categories') {
            return categories.filter(c => c.name.toLowerCase().includes(query));
        } else if (activeTab === 'subcategories') {
            return subcategories.filter(s => s.name.toLowerCase().includes(query) || s.parentCategory.toLowerCase().includes(query));
        } else {
            return grades.filter(g => g.name.toLowerCase().includes(query) || g.level.toLowerCase().includes(query));
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">

                {/* Modern Header Section with Glass Finish */}
                <div className="relative overflow-hidden bg-white/40 backdrop-blur-2xl border border-white/60 p-12 rounded-[50px] shadow-2xl shadow-indigo-500/5 group">
                    <div className="absolute top-0 right-0 p-12 text-indigo-500/5 group-hover:text-indigo-500/10 transition-colors duration-700">
                        <Layers size={220} strokeWidth={1} />
                    </div>

                    <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-10">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-4 bg-gradient-to-tr from-[#4353B9] to-[#6366f1] rounded-[24px] shadow-2xl shadow-indigo-500/30 transform group-hover:rotate-6 transition-transform duration-500">
                                    <Layers className="text-white" size={32} strokeWidth={2.5} />
                                </div>
                                <div>
                                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none mb-1">Taxonomy Architecture</h1>
                                    <p className="text-[11px] font-black text-[#4353B9] uppercase tracking-[0.4em] opacity-70">Catalog Hierarchy Engine</p>
                                </div>
                            </div>
                            <p className="text-slate-500 font-semibold text-xl leading-relaxed">
                                Engineer your educational content structure. Define high-level <span className="text-[#4353B9]">categories</span>, granular <span className="text-[#4353B9]">sub-topics</span>, and precise <span className="text-[#4353B9]">academic levels</span>.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => fetchData()}
                                className="group flex items-center justify-center gap-3 px-8 py-5 bg-white border border-slate-100 text-slate-600 rounded-[28px] font-black hover:bg-slate-50 active:scale-95 transition-all shadow-lg shadow-slate-200/20"
                            >
                                <Activity size={20} className="text-slate-400 group-hover:text-[#4353B9] transition-colors" />
                                <span>Refresh Logs</span>
                            </button>
                            <button
                                onClick={() => setShowAddForm(!showAddForm)}
                                className="group flex items-center justify-center gap-4 px-10 py-5 bg-[#4353B9] text-white rounded-[28px] font-black hover:bg-slate-900 active:scale-95 transition-all shadow-2xl shadow-indigo-500/30"
                            >
                                <div className="p-1.5 bg-white/20 rounded-xl group-hover:rotate-180 transition-transform duration-500">
                                    <Plus size={22} strokeWidth={3} />
                                </div>
                                <span>Create Taxonomy Node</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Intelligence Controls & State Switching */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                    <div className="lg:col-span-7">
                        <div className="flex bg-slate-100/60 p-2.5 rounded-[36px] border border-slate-200/40 backdrop-blur-md w-fit shadow-inner">
                            {[
                                { id: 'categories', label: 'Main Categories', icon: Tags, color: 'indigo' },
                                { id: 'subcategories', label: 'Sub-Topics', icon: FolderTree, color: 'blue' },
                                { id: 'grades', label: 'Curriculum Levels', icon: GraduationCap, color: 'violet' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => {
                                        setActiveTab(tab.id as TabType);
                                        setShowAddForm(false);
                                    }}
                                    className={`flex items-center gap-3.5 px-10 py-5 rounded-[28px] text-xs font-black uppercase tracking-widest transition-all duration-500 ${activeTab === tab.id
                                        ? 'bg-white text-[#4353B9] shadow-2xl shadow-indigo-500/10 border border-indigo-100/50 scale-105 z-10'
                                        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/40'
                                        }`}
                                >
                                    <tab.icon size={20} className={activeTab === tab.id ? 'text-[#4353B9]' : 'text-slate-400'} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 relative group w-full">
                        <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#4353B9] transition-all duration-300" size={24} />
                        <input
                            type="text"
                            placeholder={`Quick search ${activeTab}...`}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-18 pr-8 py-6 bg-white/80 border-2 border-slate-100/50 rounded-[32px] text-slate-700 font-bold placeholder:text-slate-300 focus:outline-none focus:ring-8 focus:ring-indigo-500/5 focus:border-[#4353B9]/30 transition-all outline-none shadow-xl shadow-slate-200/20"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">

                    {/* Main Content Area */}
                    <div className="xl:col-span-8 flex flex-col gap-10">

                        {/* Add Node Form (Expandable) */}
                        {showAddForm && (
                            <div className="bg-white/90 backdrop-blur-xl border-2 border-indigo-100/30 rounded-[44px] p-12 shadow-2xl shadow-indigo-500/5 animate-in slide-in-from-top-12 duration-700">
                                <div className="flex items-center justify-between mb-12 pb-8 border-b border-slate-50">
                                    <div>
                                        <h3 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                                            <Plus className="text-[#4353B9]" size={32} strokeWidth={3} />
                                            Define New {activeTab.slice(0, -1).charAt(0).toUpperCase() + activeTab.slice(0, -1).slice(1)}
                                        </h3>
                                        <p className="text-slate-400 font-bold text-sm mt-1 uppercase tracking-widest pl-11">Adding to the {activeTab} registry</p>
                                    </div>
                                    <button onClick={() => setShowAddForm(false)} className="p-4 text-slate-300 hover:text-slate-900 hover:bg-slate-100 rounded-[22px] transition-all active:scale-90">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-12">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Node Label</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                placeholder={`e.g. ${activeTab === 'categories' ? 'Earth Science' : activeTab === 'subcategories' ? 'Quantum Physics' : 'Level 10'}`}
                                                className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent border-slate-100 rounded-[28px] focus:outline-none focus:bg-white focus:border-[#4353B9]/30 font-black text-lg text-slate-800 transition-all shadow-inner"
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Registry Slug</label>
                                            <div className="relative">
                                                <span className="absolute left-8 top-1/2 -translate-y-1/2 text-[#4353B9] font-black text-xl">/</span>
                                                <input
                                                    type="text"
                                                    name="slug"
                                                    value={formData.slug}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="url-identifier"
                                                    className="w-full pl-14 pr-8 py-6 bg-slate-50 border-2 border-transparent border-slate-100 rounded-[28px] focus:outline-none focus:bg-white focus:border-[#4353B9]/30 font-bold text-slate-600 transition-all shadow-inner"
                                                />
                                            </div>
                                        </div>

                                        {activeTab === 'subcategories' && (
                                            <div className="space-y-4 md:col-span-2">
                                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Parent Taxonomy Node</label>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                                    {categories.map(c => (
                                                        <button
                                                            key={c.id}
                                                            type="button"
                                                            onClick={() => setFormData(prev => ({ ...prev, parentCategory: c.name }))}
                                                            className={`p-5 rounded-[22px] border-2 font-black text-xs uppercase tracking-tighter transition-all text-center ${formData.parentCategory === c.name
                                                                ? 'bg-indigo-50 border-[#4353B9]/40 text-[#4353B9] shadow-lg shadow-indigo-500/10 scale-105'
                                                                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-600'
                                                                }`}
                                                        >
                                                            {c.name}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'grades' && (
                                            <div className="space-y-4 md:col-span-2">
                                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Educational Complexity Level</label>
                                                <div className="flex flex-wrap gap-4">
                                                    {['Preschool', 'Elementary', 'Middle', 'High', 'Higher Ed'].map((lvl) => (
                                                        <button
                                                            key={lvl}
                                                            type="button"
                                                            onClick={() => setFormData(prev => ({ ...prev, level: lvl }))}
                                                            className={`px-8 py-5 rounded-[22px] border-2 font-black text-xs uppercase tracking-widest transition-all ${formData.level === lvl
                                                                ? 'bg-rose-50 border-rose-200 text-rose-500 shadow-lg shadow-rose-500/10 scale-105'
                                                                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-600'
                                                                }`}
                                                        >
                                                            {lvl}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {activeTab === 'categories' && (
                                            <>
                                                <div className="space-y-4 md:col-span-2">
                                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Visual Mapping (Icon Name)</label>
                                                    <div className="flex flex-wrap gap-4">
                                                        {['Layers', 'Star', 'Heart', 'Zap', 'Globe', 'Book', 'Pencil', 'Monitor'].map((icon) => (
                                                            <button
                                                                key={icon}
                                                                type="button"
                                                                onClick={() => setFormData(prev => ({ ...prev, icon_url: icon }))}
                                                                className={`w-18 h-18 rounded-[22px] border-2 flex items-center justify-center transition-all ${formData.icon_url === icon
                                                                    ? 'bg-indigo-50 border-[#4353B9]/40 text-[#4353B9] scale-110 shadow-xl'
                                                                    : 'bg-white border-slate-100 text-slate-300 hover:text-[#4353B9] hover:border-[#4353B9]/20'
                                                                    }`}
                                                            >
                                                                <Layers size={24} /> {/* Would dynamic render in real app */}
                                                                <span className="sr-only">{icon}</span>
                                                            </button>
                                                        ))}
                                                        <input
                                                            type="text"
                                                            name="icon_url"
                                                            value={formData.icon_url}
                                                            onChange={handleInputChange}
                                                            placeholder="Custom Icon Name or URL"
                                                            className="flex-1 min-w-[200px] px-8 py-5 bg-slate-50 border-2 border-slate-100 rounded-[22px] focus:outline-none focus:bg-white font-bold text-slate-600"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-4 md:col-span-2">
                                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Description</label>
                                                    <input
                                                        type="text"
                                                        name="description"
                                                        value={formData.description}
                                                        onChange={handleInputChange}
                                                        placeholder="Ex: Comprehensive collection of mathematics worksheets for all ages."
                                                        className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent border-slate-100 rounded-[28px] focus:outline-none focus:bg-white focus:border-[#4353B9]/30 font-bold text-slate-600 transition-all shadow-inner"
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex justify-end gap-6 pt-10 border-t border-slate-100">
                                        <button
                                            type="button"
                                            onClick={() => setShowAddForm(false)}
                                            className="px-10 py-5 bg-slate-50 text-slate-500 rounded-[28px] font-black hover:bg-slate-100 transition-all uppercase tracking-widest text-xs"
                                        >
                                            Cancel Engine Run
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isActionLoading || !formData.name}
                                            className="px-14 py-5 bg-[#4353B9] text-white rounded-[28px] font-black hover:bg-slate-900 shadow-2xl shadow-indigo-500/30 active:scale-95 transition-all flex items-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                                        >
                                            {isActionLoading ? <Loader2 className="animate-spin" size={24} /> : <Save size={24} className="group-hover/btn:scale-125 transition-transform" />}
                                            <span className="uppercase tracking-[0.2em] text-xs">Commit to Architecture</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Content Registry List */}
                        <div className="bg-white/70 backdrop-blur-xl border border-white/60 rounded-[50px] overflow-hidden shadow-2xl shadow-slate-900/5">
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-slate-900/[0.02]">
                                            <th className="px-10 py-10 text-left text-[11px] font-black text-slate-400 border-b border-slate-100/50 uppercase tracking-[0.3em] w-[40%]">Registry Entry</th>
                                            <th className="px-10 py-10 text-left text-[11px] font-black text-slate-400 border-b border-slate-100/50 uppercase tracking-[0.3em]">Mapping</th>
                                            <th className="px-10 py-10 text-center text-[11px] font-black text-slate-400 border-b border-slate-100/50 uppercase tracking-[0.3em]">Load</th>
                                            <th className="px-10 py-10 text-right text-[11px] font-black text-slate-400 border-b border-slate-100/50 uppercase tracking-[0.3em]">Execution</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100/50">
                                        {isLoading ? (
                                            Array.from({ length: 4 }).map((_, i) => (
                                                <tr key={i} className="animate-pulse">
                                                    <td className="px-10 py-12"><div className="h-10 bg-slate-100 rounded-2xl w-full"></div></td>
                                                    <td className="px-10 py-12"><div className="h-8 bg-slate-100 rounded-xl w-32"></div></td>
                                                    <td className="px-10 py-12"><div className="h-12 bg-slate-100 rounded-full w-12 mx-auto"></div></td>
                                                    <td className="px-10 py-12 text-right"><div className="h-10 bg-slate-100 rounded-xl w-24 ml-auto"></div></td>
                                                </tr>
                                            ))
                                        ) : filteredData().length > 0 ? (
                                            filteredData().map((item: TableItem) => (
                                                <tr key={item.id} className="group hover:bg-white transition-all duration-500">
                                                    <td className="px-10 py-8">
                                                        <div className="flex items-center gap-6">
                                                            <div className="w-16 h-16 bg-white border-2 border-slate-50 rounded-[22px] flex items-center justify-center text-[#4353B9] shadow-xl shadow-slate-200/40 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                                                {activeTab === 'categories' ? <Tags size={28} /> : activeTab === 'subcategories' ? <FolderTree size={28} /> : <GraduationCap size={28} />}
                                                            </div>
                                                            <div className="space-y-1">
                                                                <p className="font-black text-slate-900 text-xl tracking-tight leading-none">{item.name}</p>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[10px] font-black text-[#4353B9] uppercase tracking-widest opacity-60">ID: #{item.id?.slice(-8)}</span>
                                                                    <ChevronRight size={10} className="text-slate-300" />
                                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{activeTab.slice(0, -1)} Node</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-8">
                                                        <div className="flex flex-col gap-2">
                                                            <code className="text-[11px] font-black text-[#4353B9] bg-indigo-50/50 px-3 py-1.5 rounded-lg border border-indigo-100/30 w-fit">
                                                                /{item.slug}
                                                            </code>
                                                            {activeTab === 'subcategories' && (
                                                                <div className="flex items-center gap-2">
                                                                    <ArrowRight size={12} className="text-slate-300" />
                                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/50">{item.parentCategory}</span>
                                                                </div>
                                                            )}
                                                            {activeTab === 'grades' && (
                                                                <div className="flex items-center gap-2">
                                                                    <ArrowRight size={12} className="text-slate-300" />
                                                                    <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100/50">{item.level}</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-8 text-center">
                                                        <div className="inline-flex flex-col items-center bg-slate-50 border border-slate-100 px-6 py-3 rounded-2xl group-hover:bg-indigo-50 group-hover:border-indigo-100 group-hover:text-[#4353B9] transition-all">
                                                            <p className="text-2xl font-black">{activeTab === 'categories' ? (item.worksheet_count || 0) : (item.count || 0)}</p>
                                                            <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-50">Assets</p>
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-8">
                                                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-500">
                                                            <button className="p-4 bg-white text-slate-400 hover:text-[#4353B9] border-2 border-slate-50 hover:border-indigo-100 rounded-[20px] shadow-xl shadow-slate-200/20 active:scale-90 transition-all">
                                                                <Edit2 size={20} strokeWidth={2.5} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(item.id, item.name)}
                                                                className="p-4 bg-white text-slate-400 hover:text-rose-500 border-2 border-slate-50 hover:border-rose-100 rounded-[20px] shadow-xl shadow-slate-200/20 active:scale-90 transition-all"
                                                            >
                                                                <Trash2 size={20} strokeWidth={2.5} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={4} className="px-10 py-32 text-center text-slate-400 font-bold italic">
                                                    No nodes detected in this taxonomical layer. Build one to get started.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar - Strategy & Logs */}
                    <div className="xl:col-span-4 flex flex-col gap-10">

                        {/* Real-time Audit Card */}
                        <div className="bg-slate-900 rounded-[50px] p-10 text-white flex flex-col gap-10 shadow-2xl shadow-slate-900/40 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4353B9] blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity"></div>

                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <h4 className="text-xl font-black tracking-tight uppercase tracking-[0.1em]">Engine Activity</h4>
                                </div>
                                <button className="p-2 text-white/30 hover:text-white transition-colors">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            <div className="space-y-8 relative z-10">
                                {recentActions.map((act, i) => (
                                    <div key={i} className="flex gap-4 group/item">
                                        <div className="relative mt-1">
                                            <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover/item:border-indigo-500/50 group-hover/item:bg-indigo-500/10 transition-all duration-300">
                                                {act.action.includes('Created') || act.action.includes('Defined') || act.action.includes('Added')
                                                    ? <CheckCircle2 size={16} className="text-emerald-400" />
                                                    : act.action.includes('Deleted') || act.action.includes('Removed')
                                                        ? <Trash2 size={16} className="text-rose-400" />
                                                        : <Activity size={16} className="text-indigo-400" />
                                                }
                                            </div>
                                            {i !== recentActions.length - 1 && <div className="absolute left-1/2 top-10 bottom-[-24px] w-px bg-white/5"></div>}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-1">{act.action}</p>
                                            <p className="text-[14px] font-bold text-white tracking-tight">{act.item}</p>
                                            <div className="flex items-center gap-2 mt-1.5 opacity-40">
                                                <Clock size={10} />
                                                <span className="text-[9px] font-black uppercase tracking-widest">{act.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[28px] text-[11px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 text-white/70 hover:text-white">
                                View Full Audit Stream
                            </button>
                        </div>

                        {/* Strategy Info Card */}
                        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[50px] p-10 text-white flex flex-col gap-6 shadow-2xl shadow-indigo-500/30 overflow-hidden relative">
                            <div className="absolute -bottom-10 -right-10 opacity-10">
                                <BookOpen size={200} strokeWidth={1} />
                            </div>

                            <h4 className="text-2xl font-black tracking-tight leading-none">Hierarchy Strategy</h4>
                            <p className="text-indigo-100 font-medium leading-relaxed">
                                A solid taxonomy is the backbone of your application. Use categories for high-level subjects and subcategories for specific domain knowledge.
                            </p>

                            <div className="mt-4 space-y-4">
                                {[
                                    { label: 'Total Categories', val: categories.length },
                                    { label: 'Sub-topics Mapped', val: subcategories.length },
                                    { label: 'Active Grade Levels', val: grades.length }
                                ].map((stat, i) => (
                                    <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                                        <span className="text-[11px] font-black uppercase tracking-widest text-indigo-100">{stat.label}</span>
                                        <span className="text-xl font-black">{stat.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
