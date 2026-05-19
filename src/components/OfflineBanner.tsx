"use client";

import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { CloudOff, RefreshCw } from "lucide-react";

/**
 * Global notification banner that appears only when the user is offline.
 * Provides reassurance and a simple explanation for missing data.
 */
export default function OfflineBanner() {
    const isOnline = useOnlineStatus();

    if (isOnline) return null;

    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg">
            <div className="bg-[#1a202c] text-white p-6 rounded-[32px] shadow-2xl border border-white/10 flex items-center justify-between gap-6 animate-in slide-in-from-bottom-10 fade-in duration-500">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center shrink-0">
                        <CloudOff size={24} />
                    </div>
                    <div>
                        <h4 className="font-extrabold text-[15px] tracking-tight leading-none mb-1.5">You are offline</h4>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-none">Connection to DigiDocks lost</p>
                    </div>
                </div>
                <button
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 bg-white text-[#1a202c] px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20"
                >
                    <RefreshCw size={14} />
                    <span>Retry</span>
                </button>
            </div>
        </div>
    );
}
