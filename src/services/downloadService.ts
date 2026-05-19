import {
    createDocument,
    getCollection,
    Download
} from "@/lib/firebase/firestoreUtils";
import { where, orderBy, serverTimestamp, limit } from "firebase/firestore";

/**
 * Records a new download.
 */
export const recordDownload = async (data: Omit<Download, "id" | "created_at">) => {
    return createDocument("downloads", {
        ...data,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        created_at: serverTimestamp() as unknown as any
    });
};

/**
 * Fetches user's download history.
 */
export const getUserDownloads = async (userId: string) => {
    return getCollection<Download>("downloads", [
        where("user_id", "==", userId),
        orderBy("created_at", "desc")
    ]);
};

/**
 * Fetches recent downloads for admin dashboard.
 */
export const getRecentDownloads = async (limitCount: number = 10) => {
    return getCollection<Download>("downloads", [
        orderBy("created_at", "desc"),
        limit(limitCount)
    ]);
};
