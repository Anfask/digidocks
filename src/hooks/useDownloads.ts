"use client";

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { getUserDownloads, recordDownload } from '@/services/downloadService';
import { Download } from '@/lib/firebase/firestoreUtils';

export const useDownloads = () => {
    const { user } = useAuth();
    const [downloads, setDownloads] = useState<Download[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchDownloads = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = await getUserDownloads(user.id);
            setDownloads(data);
        } catch (error) {
            console.error("Error fetching downloads", error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchDownloads();
        }
    }, [user, fetchDownloads]);

    const addDownload = async (worksheetId: string, title: string, thumbnail_url: string, institute: string, logo: string) => {
        if (!user) return;
        try {
            await recordDownload({
                worksheet_id: worksheetId,
                worksheet_title: title,
                thumbnail_url: thumbnail_url,
                user_id: user.id,
                institute_name: institute,
                logo_url: logo
            });
            await fetchDownloads();
        } catch (error) {
            console.error("Error recording download", error);
            throw error;
        }
    };

    return {
        downloads,
        loading,
        addDownload,
        refreshDownloads: fetchDownloads
    };
};
