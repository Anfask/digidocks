"use client";

import React, { useEffect, useState } from 'react';
import { getAdByPlacement } from '@/services/adService';

interface AdSlotProps {
    placement: string;
    className?: string;
}

export const AdSlot = ({ placement, className }: AdSlotProps) => {
    const [adScript, setAdScript] = useState<string | null>(null);

    useEffect(() => {
        const fetchAd = async () => {
            try {
                const ad = await getAdByPlacement(placement);
                if (ad && ad.script) {
                    setAdScript(ad.script);
                }
            } catch (error) {
                console.error(`Error loading ad for placement ${placement}:`, error);
            }
        };

        fetchAd();
    }, [placement]);

    if (!adScript) return null;

    return (
        <div
            className={`ad-slot-container ${className || ''}`}
            dangerouslySetInnerHTML={{ __html: adScript }}
        />
    );
};
