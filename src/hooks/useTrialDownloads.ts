"use client";

import { useState, useEffect } from "react";
import { useAuth } from "./useAuth";
import { recordDownload } from "@/services/downloadService";
import { incrementTotalDownloads } from "@/services/userService";
import { incrementDownloadCount as incrementWorksheetDownloads } from "@/services/worksheetService";

export const useTrialDownloads = () => {
    const { user } = useAuth();
    const [downloadsUsed, setDownloadsUsed] = useState<number>(0);

    // Load trial downloads from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("trialDownloadsUsed");
        if (stored) {
            setDownloadsUsed(parseInt(stored, 10));
        }
    }, []);

    const canDownload = user ? true : downloadsUsed < 5;

    /**
     * Increments the download count and records the download.
     * @param worksheet Worksheet data including id and title
     * @param instituteName Optional institute name for authenticated users
     */
    const incrementDownload = async (worksheet: { id: string, title: string, thumbnail_url: string }, instituteName: string = "") => {
        if (user) {
            // Authenticated user: track in Firestore
            try {
                // 1. Record in downloads collection
                await recordDownload({
                    worksheet_id: worksheet.id,
                    worksheet_title: worksheet.title,
                    thumbnail_url: worksheet.thumbnail_url,
                    user_id: user.id,
                    institute_name: instituteName,
                    logo_url: user.logo_url || ""
                });

                // 2. Increment user's total_downloads
                await incrementTotalDownloads(user.id);

                // 3. Increment worksheet's specific download count
                await incrementWorksheetDownloads(worksheet.id);

                return true;
            } catch (error) {
                console.error("Error recording authenticated download:", error);
                return false;
            }
        } else {
            // Unauthenticated user: track in localStorage
            if (downloadsUsed < 5) {
                const newCount = downloadsUsed + 1;
                setDownloadsUsed(newCount);
                localStorage.setItem("trialDownloadsUsed", newCount.toString());

                // Still increment visual count for worksheet even if not logged in
                await incrementWorksheetDownloads(worksheet.id);

                return true;
            } else {
                // Trial exhausted - UI should trigger auth modal
                return false;
            }
        }
    };

    return {
        downloadsUsed,
        canDownload,
        incrementDownload
    };
};
