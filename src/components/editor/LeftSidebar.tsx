"use client";

import { CloudUpload, ChevronDown, CheckCircle2, Circle } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';

export interface EditorSettings {
    instituteName: string;
    logo: string | null;
    fontFamily: string;
    fontSize: number;
    fontColor: string;
    align: 'left' | 'center' | 'right';
    showStudentName: boolean;
    showDate: boolean;
    showPageNumbers: boolean;
}

interface LeftSidebarProps {
    settings: EditorSettings;
    setSettings: Dispatch<SetStateAction<EditorSettings>>;
}

export default function LeftSidebar({ settings, setSettings }: LeftSidebarProps) {
    const updateSetting = <K extends keyof EditorSettings>(key: K, value: EditorSettings[K]) => {
        setSettings((prev) => ({ ...prev, [key]: value }));
    };

    const fonts = ['Inter (Default)', 'Arial', 'Roboto', 'Times New Roman'];

    return (
        <div className="w-[300px] h-full bg-white border-r border-gray-200 overflow-y-auto shrink-0 font-sans p-6 pb-20">

            {/* BRANDING SECTION */}
            <div className="mb-10">
                <h3 className="text-[12px] font-black tracking-widest text-[#94a3b8] uppercase mb-4">
                    BrandING
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-[14px] font-bold text-gray-800 mb-2">Institute Name</label>
                        <input
                            type="text"
                            value={settings.instituteName}
                            onChange={(e) => updateSetting('instituteName', e.target.value)}
                            className="w-full bg-[#f8fafc] border border-gray-200 rounded-[12px] px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all shadow-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-[14px] font-bold text-gray-800 mb-2">Institute Logo</label>
                        <label className="cursor-pointer border-2 border-dashed border-[#e2e8f0] bg-[#f8fafc] hover:bg-[#f1f5f9] transition-colors rounded-[16px] flex flex-col items-center justify-center p-6 gap-2 group relative">
                            <CloudUpload size={28} className="text-[#94a3b8] group-hover:text-[#3F51B5] transition-colors" />
                            <span className="text-[13px] font-semibold text-[#64748b]">Click to upload SVG or PNG</span>
                            <input type="file" className="hidden" accept="image/png, image/svg+xml" onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    const file = e.target.files[0];
                                    const reader = new FileReader();
                                    reader.onload = (event) => updateSetting('logo', event.target?.result as string);
                                    reader.readAsDataURL(file);
                                }
                            }} />
                        </label>
                    </div>
                </div>
            </div>

            <hr className="border-gray-100 my-6" />

            {/* TYPOGRAPHY & STYLE */}
            <div className="mb-10">
                <h3 className="text-[12px] font-black tracking-widest text-[#94a3b8] uppercase mb-4">
                    TYPOGRAPHY & STYLE
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-[14px] font-bold text-gray-800 mb-2">Font Style</label>
                        <div className="relative">
                            <select
                                value={settings.fontFamily}
                                onChange={(e) => updateSetting('fontFamily', e.target.value)}
                                className="w-full bg-[#f8fafc] border border-gray-200 rounded-[12px] pl-4 pr-10 py-2.5 text-[14px] appearance-none focus:outline-none focus:ring-2 focus:ring-[#3F51B5] shadow-sm font-medium text-gray-700"
                            >
                                {fonts.map(font => <option key={font} value={font}>{font}</option>)}
                            </select>
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-[14px] font-bold text-gray-800 mb-2">Size</label>
                            <input
                                type="number"
                                value={settings.fontSize}
                                onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
                                className="w-full bg-[#f8fafc] border border-gray-200 rounded-[12px] px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3F51B5] shadow-sm font-medium"
                            />
                        </div>
                        <div className="flex-[1.5]">
                            <label className="block text-[14px] font-bold text-gray-800 mb-2">Color</label>
                            <div className="w-full bg-[#f8fafc] border border-gray-200 rounded-[12px] px-3 py-2 text-[14px] flex items-center gap-2 shadow-sm focus-within:ring-2 focus-within:ring-[#3F51B5]">
                                <div
                                    className="w-6 h-6 rounded-full border border-gray-200 cursor-pointer overflow-hidden relative shrink-0"
                                    style={{ backgroundColor: settings.fontColor }}
                                >
                                    <input
                                        type="color"
                                        value={settings.fontColor}
                                        onChange={(e) => updateSetting('fontColor', e.target.value)}
                                        className="opacity-0 absolute inset-y-1.5 -inset-x-2 h-10 w-10 cursor-pointer"
                                    />
                                </div>
                                <span className="font-medium text-gray-500 uppercase tracking-wide">{settings.fontColor}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[14px] font-bold text-gray-800 mb-2">Alignment</label>
                        <div className="flex bg-[#f8fafc] border border-gray-200 rounded-[12px] p-1 gap-1 shadow-sm">
                            <button
                                onClick={() => updateSetting('align', 'left')}
                                className={`flex-1 flex justify-center py-2 rounded-[8px] transition-colors ${settings.align === 'left' ? 'bg-white shadow border border-gray-100 text-[#3F51B5]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="3" y1="6" y2="6" /><line x1="15" x2="3" y1="12" y2="12" /><line x1="17" x2="3" y1="18" y2="18" /></svg>
                            </button>
                            <button
                                onClick={() => updateSetting('align', 'center')}
                                className={`flex-1 flex justify-center py-2 rounded-[8px] transition-colors ${settings.align === 'center' ? 'bg-white shadow border border-gray-100 text-[#3F51B5]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="3" y1="6" y2="6" /><line x1="19" x2="5" y1="12" y2="12" /><line x1="21" x2="3" y1="18" y2="18" /></svg>
                            </button>
                            <button
                                onClick={() => updateSetting('align', 'right')}
                                className={`flex-1 flex justify-center py-2 rounded-[8px] transition-colors ${settings.align === 'right' ? 'bg-white shadow border border-gray-100 text-[#3F51B5]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="3" y1="6" y2="6" /><line x1="21" x2="9" y1="12" y2="12" /><line x1="21" x2="7" y1="18" y2="18" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="border-gray-100 my-6" />

            {/* HEADER ELEMENTS */}
            <div>
                <h3 className="text-[12px] font-black tracking-widest text-[#94a3b8] uppercase mb-4">
                    HEADER ELEMENTS
                </h3>

                <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center shrink-0" onClick={() => updateSetting('showStudentName', !settings.showStudentName)}>
                            {settings.showStudentName ? <CheckCircle2 size={24} className="text-[#3F51B5]" fill="#e0e7ff" /> : <Circle size={24} className="text-gray-300" />}
                        </div>
                        <span className="text-[15px] font-semibold text-gray-700 select-none group-hover:text-gray-900 transition-colors">Show Student Name Field</span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center shrink-0" onClick={() => updateSetting('showDate', !settings.showDate)}>
                            {settings.showDate ? <CheckCircle2 size={24} className="text-[#3F51B5]" fill="#e0e7ff" /> : <Circle size={24} className="text-gray-300" />}
                        </div>
                        <span className="text-[15px] font-semibold text-gray-700 select-none group-hover:text-gray-900 transition-colors">Show Date & Class</span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center shrink-0" onClick={() => updateSetting('showPageNumbers', !settings.showPageNumbers)}>
                            {settings.showPageNumbers ? <CheckCircle2 size={24} className="text-[#3F51B5]" fill="#e0e7ff" /> : <Circle size={24} className="text-gray-300" />}
                        </div>
                        <span className="text-[15px] font-semibold text-gray-700 select-none group-hover:text-gray-900 transition-colors">Add Page Numbers</span>
                    </label>
                </div>
            </div>

        </div>
    );
}
