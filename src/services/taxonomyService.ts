import { db } from '@/lib/firebase';
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';

export interface Category {
    id?: string;
    name: string;
    slug: string;
    icon: string;
    count: number;
    createdAt?: unknown;
}

export interface Subcategory {
    id?: string;
    name: string;
    parentCategory: string; // The category name or ID
    slug: string;
    count: number;
    createdAt?: unknown;
}

export interface Grade {
    id?: string;
    name: string;
    level: string; // 'Elementary', 'Middle', 'High', 'Higher Ed'
    slug: string;
    count: number;
    createdAt?: unknown;
}

// Categories
export const getCategories = async (): Promise<Category[]> => {
    const q = query(collection(db, 'categories'), orderBy('name', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
};

export const addCategory = async (category: Omit<Category, 'id'>) => {
    return await addDoc(collection(db, 'categories'), {
        ...category,
        createdAt: serverTimestamp()
    });
};

export const deleteCategory = async (id: string) => {
    return await deleteDoc(doc(db, 'categories', id));
};

// Subcategories
export const getSubcategories = async (): Promise<Subcategory[]> => {
    const q = query(collection(db, 'subcategories'), orderBy('name', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subcategory));
};

export const addSubcategory = async (subcategory: Omit<Subcategory, 'id'>) => {
    return await addDoc(collection(db, 'subcategories'), {
        ...subcategory,
        createdAt: serverTimestamp()
    });
};

export const deleteSubcategory = async (id: string) => {
    return await deleteDoc(doc(db, 'subcategories', id));
};

// Grades
export const getGrades = async (): Promise<Grade[]> => {
    const q = query(collection(db, 'grades'), orderBy('name', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Grade));
};

export const addGrade = async (grade: Omit<Grade, 'id'>) => {
    return await addDoc(collection(db, 'grades'), {
        ...grade,
        createdAt: serverTimestamp()
    });
};

export const deleteGrade = async (id: string) => {
    return await deleteDoc(doc(db, 'grades', id));
};
