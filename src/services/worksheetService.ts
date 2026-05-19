import {
    createDocument,
    updateDocument,
    deleteDocument,
    getDocument,
    getCollection,
    Worksheet
} from "@/lib/firebase/firestoreUtils";
import { serverTimestamp, where, orderBy, increment, QueryConstraint } from "firebase/firestore";
import { updateCategoryWorksheetCount } from "./categoryService";

// Fallback mock data for development or offline usage
const MOCK_WORKSHEETS: Record<string, Worksheet> = {
    '1': {
        id: '1',
        title: 'Adding Mixed Fractions Mastery',
        category: 'Math',
        subcategory: 'ARITHMETIC',
        grade: 'Grade 4 - 6',
        image_url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=2000',
        thumbnail_url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=500',
        downloads: 1240,
        // @ts-ignore
        created_at: { toDate: () => new Date() }
    },
    '2': {
        id: '2',
        title: 'Area of Triangles Calculator',
        category: 'Math',
        subcategory: 'GEOMETRY',
        grade: 'Grade 6 - 8',
        image_url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2000',
        thumbnail_url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=500',
        downloads: 980,
        // @ts-ignore
        created_at: { toDate: () => new Date() }
    }
};

/**
 * Fetches all worksheets or filters by category/subcategory.
 */
export const getAllWorksheets = async (category_name?: string, subcategory?: string) => {
    try {
        const constraints: QueryConstraint[] = [];
        if (category_name) constraints.push(where("category", "==", category_name));
        if (subcategory) constraints.push(where("subcategory", "==", subcategory));
        constraints.push(orderBy("created_at", "desc"));

        return await getCollection<Worksheet>("worksheets", constraints);
    } catch (error: any) {
        if (error?.code === 'unavailable') {
            return Object.values(MOCK_WORKSHEETS).filter(ws =>
                (!category_name || ws.category === category_name) &&
                (!subcategory || ws.subcategory === subcategory)
            );
        }
        throw error;
    }
};

/**
 * Specifically for the request: getWorksheetsByCategory
 */
export const getWorksheetsByCategory = async (category_name: string) => {
    return getAllWorksheets(category_name);
};

/**
 * Fetches a single worksheet by ID.
 */
export const getWorksheetById = async (id: string) => {
    try {
        const doc = await getDocument<Worksheet>("worksheets", id);
        if (doc) return doc;

        // If not found and it's a mock ID, return mock data
        if (MOCK_WORKSHEETS[id]) return MOCK_WORKSHEETS[id];

        return null;
    } catch (error: any) {
        if (error?.code === 'unavailable' || error?.message?.includes('offline')) {
            return MOCK_WORKSHEETS[id] || null;
        }
        throw error;
    }
};

/**
 * Creates a new worksheet and increments category count.
 */
export const createWorksheet = async (data: Omit<Worksheet, "id" | "created_at" | "downloads">) => {
    const docId = await createDocument("worksheets", {
        ...data,
        downloads: 0,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        created_at: serverTimestamp() as unknown as any
    });

    // Auto-update category worksheet count
    await updateCategoryWorksheetCount(data.category, 1);

    return docId;
};

/**
 * Updates an existing worksheet.
 */
export const updateWorksheet = async (id: string, data: Partial<Worksheet>) => {
    // If category is changing, we would need complex logic to update both counts.
    // For now, assume category stays the same or handle it in UI.
    return updateDocument("worksheets", id, data);
};

/**
 * Deletes a worksheet and decrements category count.
 */
export const deleteWorksheet = async (id: string) => {
    const worksheet = await getDocument<Worksheet>("worksheets", id);
    if (worksheet) {
        await deleteDocument("worksheets", id);
        // Auto-update category worksheet count
        await updateCategoryWorksheetCount(worksheet.category, -1);
    }
};

/**
 * Increments the download count for a worksheet.
 */
export const incrementDownloadCount = async (id: string) => {
    return updateDocument("worksheets", id, {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        downloads: increment(1) as unknown as any
    });
};
