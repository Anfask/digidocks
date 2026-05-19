"use client";

import { Download, Save, Eye, History, RotateCcw, Trash2, Info, ChevronRight } from 'lucide-react';

interface RightSidebarProps {
    onDownload: () => void;
    onReset: () => void;
}

export default function RightSidebar({ onDownload, onReset }: RightSidebarProps) {
    return (
        <div className="w-[300px] h-full bg-white border-l border-gray-200 overflow-y-auto shrink-0 font-sans p-6 pb-20">

            {/* EXPORT OPTIONS */}
            <div className="mb-10">
                <h3 className="text-[12px] font-black tracking-widest text-[#94a3b8] uppercase mb-4">
                    EXPORT OPTIONS
                </h3>

                <div className="space-y-3">
                    <button
                        onClick={onDownload}
                        className="w-full bg-[#3F51B5] hover:bg-[#303F9F] text-white flex items-center justify-center gap-2 py-3.5 px-4 rounded-[12px] font-bold text-[14px] transition-all shadow-sm transform active:scale-[0.98]"
                    >
                        <Download size={18} strokeWidth={2.5} />
                        Download Worksheet
                    </button>

                    <button className="w-full bg-[#f8fafc] hover:bg-[#f1f5f9] text-[#1e293b] flex items-center justify-center gap-2 py-3.5 px-4 rounded-[12px] font-bold text-[14px] transition-colors shadow-sm border border-gray-100">
                        <Save size={18} strokeWidth={2.5} />
                        Save Design
                    </button>

                    <button className="w-full bg-[#f8fafc] hover:bg-[#f1f5f9] text-[#1e293b] flex items-center justify-center gap-2 py-3.5 px-4 rounded-[12px] font-bold text-[14px] transition-colors shadow-sm border border-gray-100">
                        <Eye size={18} strokeWidth={2.5} />
                        Full Preview
                    </button>
                </div>
            </div>

            <hr className="border-gray-100 my-6" />

            {/* MANAGE */}
            <div className="mb-8">
                <h3 className="text-[12px] font-black tracking-widest text-[#94a3b8] uppercase mb-4">
                    MANAGE
                </h3>

                <div className="space-y-1">
                    <button className="w-full flex items-center justify-between text-[#475569] hover:bg-[#f8fafc] px-3 py-3 rounded-[8px] transition-colors gap-3 group">
                        <div className="flex items-center gap-3 font-semibold text-[14px]">
                            <History size={18} className="text-[#94a3b8] group-hover:text-[#64748b]" />
                            Version History
                        </div>
                        <ChevronRight size={16} className="text-[#cbd5e1] group-hover:text-[#94a3b8]" />
                    </button>

                    <button
                        onClick={onReset}
                        className="w-full flex items-center justify-start text-[#475569] hover:bg-[#f8fafc] px-3 py-3 rounded-[8px] transition-colors gap-3 group"
                    >
                        <div className="flex items-center gap-3 font-semibold text-[14px]">
                            <RotateCcw size={18} className="text-[#94a3b8] group-hover:text-[#64748b]" />
                            Reset to Default
                        </div>
                    </button>

                    <button className="w-full flex items-center justify-start text-red-500 hover:bg-red-50 px-3 py-3 rounded-[8px] transition-colors gap-3 group">
                        <div className="flex items-center gap-3 font-semibold text-[14px]">
                            <Trash2 size={18} className="text-red-400 group-hover:text-red-600" />
                            Delete Draft
                        </div>
                    </button>
                </div>
            </div>

            {/* QUICK INFO */}
            <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-[16px] p-4 text-left">
                <div className="flex items-center gap-2 text-[#3F51B5] font-black text-[11px] mb-2 tracking-widest">
                    <div className="bg-[#e0e7ff] p-1 rounded-full"><Info size={14} strokeWidth={3} /></div> quick info
                </div>
                <p className="text-[#64748b] text-[13px] leading-relaxed font-medium">
                    Recommended logo size is <strong className="text-gray-900 font-bold">512×512px</strong>. Branding will be applied to all <strong className="text-gray-900 font-bold">12 pages</strong> in this project.
                </p>
            </div>

        </div>
    );
}
