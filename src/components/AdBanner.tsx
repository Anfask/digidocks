"use client";

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface AdBannerProps {
    placement: string;
}

export default function AdBanner({ placement }: AdBannerProps) {
    const [adScript, setAdScript] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAd() {
            try {
                const adsRef = collection(db, 'ads');
                const q = query(adsRef, where('placement', '==', placement));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    // just taking the first matching ad for simplicity
                    const adData = querySnapshot.docs[0].data();
                    if (adData.script) {
                        setAdScript(adData.script);
                    }
                }
            } catch (error) {
                console.error("Error fetching ad:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchAd();
    }, [placement]);

    if (loading) {
        return (
            <div className="w-full max-w-4xl mx-auto my-12 h-24 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center bg-gray-50/50">
                <span className="text-gray-400 text-sm font-semibold tracking-widest uppercase animate-pulse">Loading Advertisement...</span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto my-12 min-h-24 border-2 border-dashed border-blue-200 rounded-2xl flex items-center justify-center bg-blue-50/10 overflow-hidden relative group transition-all duration-300 hover:border-blue-400 hover:bg-blue-50">
            {adScript ? (
                <div dangerouslySetInnerHTML={{ __html: adScript }} className="w-full h-full flex justify-center items-center" />
            ) : (
                <span className="text-blue-300 text-xs md:text-sm font-bold tracking-widest uppercase py-10">Advertisement Banner</span>
            )}
        </div>
    );
}
