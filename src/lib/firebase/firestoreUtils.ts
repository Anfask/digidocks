import { db } from "./firestore";
import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    QueryConstraint,
    DocumentData,
    Timestamp
} from "firebase/firestore";

// --- Types for Database Schema ---

export interface User {
    id: string; // Document ID
    email: string;
    name: string;
    role: "user" | "admin";
    created_at: Timestamp;
    total_downloads: number;
    trial_used: boolean;
    institute_name?: string;
    logo_url?: string;
}

export interface Category {
    id: string; // Document ID
    name: string;
    slug: string;
    icon_url: string;
    description: string;
    worksheet_count: number;
    created_at: Timestamp;
}

export interface Subcategory {
    id: string;
    name: string;
    parentCategory: string; // The category name or ID
    slug: string;
    count: number;
    created_at: Timestamp;
}

export interface Grade {
    id: string;
    name: string;
    level: string; // 'Elementary', 'Middle', 'High', 'Higher Ed'
    slug: string;
    count: number;
    created_at: Timestamp;
}

export interface Worksheet {
    id: string; // Document ID
    title: string;
    category: string;
    subcategory: string;
    grade: string;
    image_url: string;
    thumbnail_url: string;
    pdf_url?: string;
    description?: string;
    tags?: string[];
    is_premium?: boolean;
    downloads: number;
    created_at: Timestamp;
}

export interface Download {
    id: string; // Document ID
    worksheet_id: string;
    worksheet_title: string;
    thumbnail_url: string; // Added for profile history
    user_id: string;
    institute_name: string;
    logo_url: string;
    created_at: Timestamp;
}

export interface Ad {
    id: string; // Document ID
    placement: string; // e.g., "hero_banner"
    script: string;
    updated_at: Timestamp;
}

// --- Reusable Firestore Functions ---

/**
 * Creates a document in a specified collection.
 * Assumes the object already contains the required schema minus possibly the id, 
 * which is returned. If docId is provided, it uses that, otherwise it generates one.
 */
export const createDocument = async <T extends DocumentData>(
    collectionName: string,
    data: Omit<T, "id">,
    docId?: string
): Promise<string> => {
    try {
        let docRef;
        if (docId) {
            docRef = doc(db, collectionName, docId);
        } else {
            docRef = doc(collection(db, collectionName));
        }

        const dataWithId = { ...data, id: docRef.id };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await setDoc(docRef as unknown as any, dataWithId);
        return docRef.id;
    } catch (error) {
        console.error(`Error creating document in ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Updates a specific document.
 */
export const updateDocument = async <T extends DocumentData>(
    collectionName: string,
    docId: string,
    data: Partial<T>
): Promise<void> => {
    try {
        const docRef = doc(db, collectionName, docId);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await updateDoc(docRef as unknown as any, data as unknown as any);
    } catch (error) {
        console.error(`Error updating document ${docId} in ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Deletes a specific document.
 */
export const deleteDocument = async (
    collectionName: string,
    docId: string
): Promise<void> => {
    try {
        const docRef = doc(db, collectionName, docId);
        await deleteDoc(docRef);
    } catch (error) {
        console.error(`Error deleting document ${docId} from ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Gets a specific document by ID.
 */
export const getDocument = async <T extends DocumentData>(
    collectionName: string,
    docId: string
): Promise<T | null> => {
    try {
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return docSnap.data() as T;
        } else {
            return null;
        }
    } catch (error: any) {
        if (error?.code === 'unavailable' || error?.message?.includes('offline')) {
            console.warn(`Firebase is offline. Falling back to mock data if available for ${docId} in ${collectionName}.`);
            return null; // Return null so the caller can handle it as "not found" or use a fallback
        }
        console.error(`Error getting document ${docId} from ${collectionName}:`, error);
        throw error;
    }
};

/**
 * Gets a collection, optionally applying query constraints.
 */
export const getCollection = async <T extends DocumentData>(
    collectionName: string,
    queryConstraints?: QueryConstraint[]
): Promise<T[]> => {
    try {
        let q;
        if (queryConstraints && queryConstraints.length > 0) {
            q = query(collection(db, collectionName), ...queryConstraints);
        } else {
            q = query(collection(db, collectionName));
        }

        const querySnapshot = await getDocs(q);
        const results: T[] = [];
        querySnapshot.forEach((doc) => {
            results.push(doc.data() as T);
        });

        return results;
    } catch (error: any) {
        if (error?.code === 'unavailable' || error?.message?.includes('offline')) {
            console.warn(`Firebase is currently offline. Returning empty array for ${collectionName}.`);
            return [];
        }
        console.error(`Error getting collection ${collectionName}:`, error);
        throw error;
    }
};
