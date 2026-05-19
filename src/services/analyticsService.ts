import { db } from "@/lib/firebase/firestore";
import {
    collection,
    query,
    orderBy,
    limit,
    getDocs,
    getCountFromServer,
    Timestamp,
    where
} from "firebase/firestore";
import { Download, Category } from "@/lib/firebase/firestoreUtils";

/**
 * Gets the total number of downloads from the collection.
 */
export const getTotalDownloads = async (): Promise<number> => {
    const coll = collection(db, "downloads");
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
};

/**
 * Gets the total number of worksheets.
 */
export const getTotalWorksheets = async (): Promise<number> => {
    const coll = collection(db, "worksheets");
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
};

/**
 * Gets the total number of users.
 */
export const getTotalUsers = async (): Promise<number> => {
    const coll = collection(db, "users");
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
};

/**
 * Returns download counts grouped by date for Chart.js/Recharts.
 * Format: { date: string, count: number }[]
 */
export const getDownloadsPerDay = async (days: number = 7): Promise<{ date: string, count: number }[]> => {
    const coll = collection(db, "downloads");

    // Calculate timestamp for `days` ago
    const dateLimit = new Date();
    dateLimit.setDate(dateLimit.getDate() - days);

    // Properly limit reads by date so we don't fetch millions of records
    const q = query(
        coll,
        where("created_at", ">=", Timestamp.fromDate(dateLimit)),
        orderBy("created_at", "desc")
    );
    const snapshot = await getDocs(q);

    const aggregation: Record<string, number> = {};

    snapshot.forEach((doc) => {
        const data = doc.data() as Download;
        if (data.created_at) {
            const date = data.created_at.toDate().toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
            aggregation[date] = (aggregation[date] || 0) + 1;
        }
    });

    // Convert to array and take last 'days'
    return Object.entries(aggregation)
        .map(([date, count]) => ({ date, count }))
        .slice(0, days)
        .reverse();
};

/**
 * Gets categories with their worksheet counts.
 */
export const getPopularCategories = async (): Promise<{ name: string, count: number }[]> => {
    const coll = collection(db, "categories");
    const q = query(coll, orderBy("worksheet_count", "desc"), limit(5));
    const snapshot = await getDocs(q);

    const results: { name: string, count: number }[] = [];
    snapshot.forEach((doc) => {
        const data = doc.data() as Category;
        results.push({
            name: data.name,
            count: data.worksheet_count || 0
        });
    });

    return results;
};

/**
 * Gets the latest 10 downloads.
 */
export const getRecentDownloads = async (limitCount: number = 10): Promise<Download[]> => {
    const coll = collection(db, "downloads");
    const q = query(coll, orderBy("created_at", "desc"), limit(limitCount));
    const snapshot = await getDocs(q);

    const results: Download[] = [];
    snapshot.forEach((doc) => {
        results.push(doc.data() as Download);
    });

    return results;
};
