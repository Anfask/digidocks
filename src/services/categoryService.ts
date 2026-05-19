import {
    createDocument,
    updateDocument,
    deleteDocument,
    getCollection,
    Category,
    Subcategory,
    Grade
} from "@/lib/firebase/firestoreUtils";
import { where, orderBy, serverTimestamp, increment } from "firebase/firestore";

// --- Categories ---

export const getAllCategories = async (): Promise<Category[]> => {
    return getCollection<Category>("categories", [orderBy("name", "asc")]);
};

export const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    const categories = await getCollection<Category>("categories", [where("slug", "==", slug)]);
    return categories.length > 0 ? categories[0] : null;
};

export const createCategory = async (category: Omit<Category, "id" | "created_at">) => {
    return createDocument("categories", {
        ...category,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        created_at: serverTimestamp() as unknown as any
    });
};

export const updateCategory = async (id: string, data: Partial<Category>) => {
    return updateDocument("categories", id, data);
};

export const deleteCategory = async (id: string) => {
    return deleteDocument("categories", id);
};

/**
 * Utility to accurately increment/decrement worksheet count for a category.
 */
export const updateCategoryWorksheetCount = async (categoryName: string, change: number) => {
    const categories = await getCollection<Category>("categories", [where("name", "==", categoryName)]);
    if (categories.length > 0) {
        await updateDocument("categories", categories[0].id, {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            worksheet_count: increment(change) as unknown as any
        });
    }
};

// --- Subcategories ---

export const getAllSubcategories = async (): Promise<Subcategory[]> => {
    return getCollection<Subcategory>("subcategories", [orderBy("name", "asc")]);
};

export const createSubcategory = async (subcategory: Omit<Subcategory, "id" | "created_at">) => {
    return createDocument("subcategories", {
        ...subcategory,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        created_at: serverTimestamp() as unknown as any
    });
};

export const deleteSubcategory = async (id: string) => {
    return deleteDocument("subcategories", id);
};

// --- Grades ---

export const getAllGrades = async (): Promise<Grade[]> => {
    return getCollection<Grade>("grades", [orderBy("name", "asc")]);
};

export const createGrade = async (grade: Omit<Grade, "id" | "created_at">) => {
    return createDocument("grades", {
        ...grade,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        created_at: serverTimestamp() as unknown as any
    });
};

export const deleteGrade = async (id: string) => {
    return deleteDocument("grades", id);
};

export type { Category, Subcategory, Grade };
