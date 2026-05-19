"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import AdminLayout from '@/components/admin/AdminLayout';
import {
    Save,
    X,
    Upload,
    Image as ImageIcon,
    FileText,
    Type,
    Hash,
    ChevronDown,
    Plus,
    Trash2,
    Eye,
    Layers,
    Info,
    CheckCircle2,
    Clock,
    Sparkles,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import {
    getAllCategories,
    getAllSubcategories,
    getAllGrades,
    Category,
    Grade
} from '@/services/categoryService';
import { uploadFile } from '@/services/storageService';
import { createWorksheet } from '@/services/worksheetService';

export default function AddWorksheetPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Data states
    const [categories, setCategories] = useState<Category[]>([]);
    const [grades, setGrades] = useState<Grade[]>([]);

    // Form states
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubcategory, setSelectedSubcategory] = useState('');
    const [selectedGrade, setSelectedGrade] = useState('');
    const [isPremium, setIsPremium] = useState(false);
    const [tags, setTags] = useState<string[]>(['Mathematics', 'Calculus']);
    const [newTag, setNewTag] = useState('');

    // File states
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [cats, subs, gs] = await Promise.all([
                    getAllCategories(),
                    getAllSubcategories(),
                    getAllGrades()
                ]);
                setCategories(cats);
                setGrades(gs);

                if (cats.length > 0) setSelectedCategory(cats[0].name);
                if (subs.length > 0) setSelectedSubcategory(subs[0].name);
                if (gs.length > 0) setSelectedGrade(gs[0].name);
            } catch (error) {
                console.error("Error fetching form data:", error);
                toast.error("Failed to load categories and grades");
            }
        };
        fetchData();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPdfFile(e.target.files[0]);
        }
    };

    const handleAddTag = () => {
        if (newTag && !tags.includes(newTag)) {
            setTags([...tags, newTag]);
            setNewTag('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handlePublish = async () => {
        if (!title || !selectedCategory || !selectedGrade || !pdfFile || !imageFile) {
            toast.error("Please fill in all required fields and upload both PDF and Image");
            return;
        }

        setLoading(true);
        const toastId = toast.loading("Publishing worksheet...");

        try {
            // 1. Upload files
            const pdfUrl = await uploadFile(pdfFile, "worksheets/docs");
            const imageUrl = await uploadFile(imageFile, "worksheets/images");

            // 2. Create document in Firestore
            await createWorksheet({
                title,
                category: selectedCategory,
                subcategory: selectedSubcategory, // For future use when subcategory UI is added
                grade: selectedGrade,
                image_url: imageUrl,
                thumbnail_url: imageUrl, // For now use same, could generate thumbnail
                pdf_url: pdfUrl,
                description,
                tags,
                is_premium: isPremium
            });

            toast.success("Worksheet published successfully!", { id: toastId });
            router.push("/admin/worksheets");
        } catch (error) {
            console.error("Publishing error:", error);
            toast.error("Failed to publish worksheet", { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                    <div className="space-y-3">
                        <Link href="/admin/worksheets" className="flex items-center gap-2 text-[#4353B9] text-[10px] font-black uppercase tracking-widest hover:-translate-x-1 transition-transform mb-4">
                            <ArrowLeft size={16} strokeWidth={3} />
                            <span>Back to worksheets</span>
                        </Link>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Create New Worksheet</h2>
                        <p className="text-slate-500 font-semibold text-lg">Design and publish premium educational resources for the community.</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            disabled={loading}
                            className="flex items-center gap-3 bg-white border-2 border-slate-100 hover:bg-slate-50 px-8 py-3.5 rounded-[22px] font-black text-xs text-slate-400 uppercase tracking-widest transition-all shadow-sm"
                        >
                            <Eye size={18} />
                            <span>Preview</span>
                        </button>
                        <button
                            onClick={handlePublish}
                            disabled={loading}
                            className="flex items-center gap-3 bg-[#4353B9] text-white px-10 py-4 rounded-[26px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/30 hover:shadow-xl hover:scale-[1.02] transform transition-all active:scale-[0.98] disabled:opacity-70"
                        >
                            {loading ? <Clock className="animate-spin" size={18} /> : <Save size={18} strokeWidth={3} />}
                            <span>{loading ? "Publishing..." : "Publish Worksheet"}</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
                    {/* Main Form Area */}
                    <div className="xl:col-span-8 flex flex-col gap-10">
                        {/* Basic Information Card */}
                        <div className="bg-white rounded-[40px] border border-white shadow-[0_15px_50px_rgb(0,0,0,0.03)] p-12 flex flex-col gap-10">
                            <div className="flex items-center gap-4 border-b border-slate-50 pb-8 -mt-2">
                                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-[#4353B9]">
                                    <Info size={20} strokeWidth={2.5} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">Resource Metadata</h3>
                            </div>

                            <div className="space-y-10">
                                {/* Title Input */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center px-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Worksheet Title</label>
                                        <span className="text-[10px] font-bold text-slate-300">Max 120 characters</span>
                                    </div>
                                    <div className="relative group">
                                        <Type className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#4353B9] transition-colors" size={20} />
                                        <input
                                            type="text"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            placeholder="e.g. Advanced Calculus: Derivative Rules Part 1"
                                            className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[28px] py-5 px-14 text-slate-700 font-bold placeholder:text-slate-300 outline-none transition-all shadow-inner"
                                        />
                                    </div>
                                </div>

                                {/* Description Input */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Resource Description</label>
                                    <textarea
                                        rows={5}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Describe what students will learn from this worksheet..."
                                        className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[32px] p-8 text-slate-700 font-bold placeholder:text-slate-300 outline-none transition-all shadow-inner resize-none"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Grade Select */}
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Grade / Level</label>
                                        <div className="relative group">
                                            <Layers className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#4353B9] transition-colors pointer-events-none" size={20} />
                                            <select
                                                value={selectedGrade}
                                                onChange={(e) => setSelectedGrade(e.target.value)}
                                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[24px] py-5 px-14 text-slate-700 font-bold appearance-none outline-none transition-all shadow-inner cursor-pointer"
                                            >
                                                {grades.map(g => (
                                                    <option key={g.id} value={g.name}>{g.name}</option>
                                                ))}
                                                {grades.length === 0 && <option>Loading grades...</option>}
                                            </select>
                                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={20} />
                                        </div>
                                    </div>

                                    {/* Category Select */}
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Academic Subject (Category)</label>
                                        <div className="relative group">
                                            <Sparkles className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#4353B9] transition-colors pointer-events-none" size={20} />
                                            <select
                                                value={selectedCategory}
                                                onChange={(e) => setSelectedCategory(e.target.value)}
                                                className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[24px] py-5 px-14 text-slate-700 font-bold appearance-none outline-none transition-all shadow-inner cursor-pointer"
                                            >
                                                {categories.map(c => (
                                                    <option key={c.id} value={c.name}>{c.name}</option>
                                                ))}
                                                {categories.length === 0 && <option>Loading categories...</option>}
                                            </select>
                                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* File Upload Section */}
                        <div className="bg-white rounded-[40px] border border-white shadow-[0_15px_50px_rgb(0,0,0,0.03)] p-12 flex flex-col gap-10">
                            <div className="flex items-center gap-4 border-b border-slate-50 pb-8 -mt-2">
                                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-[#4353B9]">
                                    <Upload size={20} strokeWidth={2.5} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">Resource Files</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {/* Worksheet PDF Upload */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">PDF Document</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`group h-56 bg-slate-50 border-2 border-dashed ${pdfFile ? 'border-emerald-200 bg-emerald-50/10' : 'border-slate-200'} rounded-[32px] flex flex-col items-center justify-center gap-4 px-8 text-center hover:bg-indigo-50/30 hover:border-[#4353B9]/30 transition-all cursor-pointer relative overflow-hidden`}
                                    >
                                        <div className={`w-14 h-14 ${pdfFile ? 'bg-emerald-500 text-white' : 'bg-white text-[#4353B9]'} rounded-2xl flex items-center justify-center shadow-sm transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                                            <FileText size={24} strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-slate-600">{pdfFile ? pdfFile.name : "Drag PDF here"}</p>
                                            <p className="text-[10px] font-bold text-slate-400 mt-1">{pdfFile ? `${(pdfFile.size / 1024 / 1024).toFixed(2)} MB` : "or click to browse files"}</p>
                                        </div>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            className="hidden"
                                            accept=".pdf"
                                            onChange={handlePdfChange}
                                        />
                                    </div>
                                </div>

                                {/* Preview Image Upload */}
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Preview Thumbnail</label>
                                    <div
                                        onClick={() => imageInputRef.current?.click()}
                                        className={`group h-56 bg-slate-50 border-2 border-dashed ${imageFile ? 'border-indigo-200' : 'border-slate-200'} rounded-[32px] flex flex-col items-center justify-center gap-4 px-8 text-center hover:bg-indigo-50/30 hover:border-[#4353B9]/30 transition-all cursor-pointer relative overflow-hidden`}
                                    >
                                        {imagePreview ? (
                                            <Image src={imagePreview} fill className="object-cover opacity-40" alt="Preview" />
                                        ) : (
                                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#4353B9] shadow-sm transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                                                <ImageIcon size={24} strokeWidth={2.5} />
                                            </div>
                                        )}
                                        <div className="relative z-10">
                                            <p className="text-sm font-black text-slate-600">{imageFile ? "Image Selected" : "Upload Cover"}</p>
                                            <p className="text-[10px] font-bold text-slate-400 mt-1">JPEG or PNG (16:9 ratio)</p>
                                        </div>
                                        <input
                                            ref={imageInputRef}
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="xl:col-span-4 flex flex-col gap-10">
                        {/* Status & Options Card */}
                        <div className="bg-white rounded-[40px] border border-white shadow-[0_15px_50_rgb(0,0,0,0.03)] p-12 flex flex-col gap-10">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">Publishing Controls</h3>

                            <div className="space-y-8">
                                <div className="flex flex-col gap-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Accessibility</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className="flex items-center justify-center gap-3 bg-[#4353B9] text-white py-4 rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">
                                            <CheckCircle2 size={16} strokeWidth={3} />
                                            <span>Public</span>
                                        </button>
                                        <button className="flex items-center justify-center gap-3 bg-slate-50 text-slate-400 py-4 rounded-[22px] font-black text-[10px] uppercase tracking-widest border border-slate-100 active:scale-95 transition-all hover:bg-slate-100">
                                            <span>Private</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Monetization</label>
                                    <label className="flex items-center gap-4 p-5 bg-slate-50/50 rounded-[24px] border border-slate-100 cursor-pointer hover:bg-indigo-50/20 transition-all select-none">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={isPremium}
                                                onChange={(e) => setIsPremium(e.target.checked)}
                                                className="peer w-6 h-6 rounded-lg border-2 border-slate-200 appearance-none default:bg-white checked:bg-[#4353B9] checked:border-[#4353B9] transition-all cursor-pointer"
                                            />
                                            <CheckCircle2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" size={14} strokeWidth={4} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black text-slate-700 leading-tight">Premium Only?</span>
                                            <span className="text-[9px] font-bold text-slate-400 mt-0.5">Locks file for free users</span>
                                        </div>
                                    </label>
                                </div>

                                <div className="pt-4 border-t border-slate-50 space-y-6">
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <Clock size={16} />
                                        <span className="text-[11px] font-bold">Planned for immediate publishing</span>
                                    </div>
                                    <div className={`flex items-center gap-3 ${pdfFile ? 'text-emerald-500' : 'text-amber-500'}`}>
                                        {pdfFile ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                                        <span className="text-[11px] font-bold">{pdfFile ? "PDF ready for upload" : "PDF validation pending upload"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SEO Tags Card */}
                        <div className="bg-white rounded-[40px] border border-white shadow-[0_15px_50_rgb(0,0,0,0.03)] p-12 flex flex-col gap-10">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">Search Tags</h3>
                                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-[#4353B9]">
                                    <Hash size={16} />
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="relative group">
                                    <input
                                        type="text"
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                                        placeholder="Add a tag..."
                                        className="w-full bg-slate-50 border-2 border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-100/30 rounded-[22px] py-4 px-6 text-xs font-bold text-slate-700 placeholder:text-slate-300 outline-none transition-all shadow-inner"
                                    />
                                    <button
                                        onClick={handleAddTag}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#4353B9] text-white rounded-lg flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-md shadow-indigo-600/20"
                                    >
                                        <Plus size={16} strokeWidth={3} />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    {tags.map((tag) => (
                                        <div key={tag} className="flex items-center gap-2.5 px-5 py-2.5 bg-indigo-50/50 border border-indigo-100 text-[#4353B9] rounded-2xl group cursor-pointer hover:bg-[#4353B9] hover:text-white transition-all duration-300">
                                            <span className="text-[10px] font-black uppercase tracking-widest">{tag}</span>
                                            <X
                                                size={12}
                                                strokeWidth={4}
                                                className="group-hover:rotate-90 transition-transform duration-300"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleRemoveTag(tag);
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <p className="text-[11px] font-bold text-slate-400 leading-relaxed bg-slate-50 p-6 rounded-[24px] border border-slate-100 shadow-inner italic">
                                    &quot;Tags help users discover your content. Use specific academic keywords and topics.&quot;
                                </p>
                            </div>
                        </div>

                        <button className="w-full group bg-slate-900 text-white rounded-[32px] p-10 flex flex-col gap-3 hover:bg-slate-800 transition-all transform hover:-translate-y-1 active:scale-[0.98] shadow-2xl shadow-slate-900/10">
                            <div className="flex justify-between items-center w-full">
                                <span className="text-xl font-black tracking-tight leading-tight text-white group-hover:text-indigo-400 transition-colors">Discard Draft</span>
                                <Trash2 size={24} className="text-slate-600 group-hover:text-rose-500 transition-colors" />
                            </div>
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] text-left">Permanent action, will delete all input</p>
                        </button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
