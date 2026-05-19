"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import WorksheetCard from './WorksheetCard';
import { useEffect, useState, useRef } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';

interface Worksheet {
    id: string;
    title: string;
    category?: string;
    subcategory: string;
    image_url?: string;
    grade_level?: string;   // Add to DB later
    pages?: number;         // Add to DB later
}

interface CategoryRowProps {
    category: string;
    title: string;
    description: string;
    tagColor: string; // e.g. "bg-blue-100 text-blue-600"
}

// Fallback data mapping to match the design specifically
const MOCK_DATA: Record<string, Worksheet[]> = {
    "MATH": [
        { id: '1', title: 'Fun with Fractions', subcategory: 'MATH', grade_level: 'Grade 3-5', pages: 12 },
        { id: '2', title: 'Algebra Foundations', subcategory: 'MATH', grade_level: 'Grade 6-8', pages: 8 },
        { id: '3', title: 'Multiplication Master', subcategory: 'MATH', grade_level: 'Grade 2-4', pages: 15 },
        { id: '4', title: 'Shape Hunter Basics', subcategory: 'MATH', grade_level: 'Grade K-2', pages: 5 },
    ],
    "SCIENCE": [
        { id: '5', title: 'Solar System Map', subcategory: 'SCIENCE', grade_level: 'Grade 4-6', pages: 8 },
        { id: '6', title: 'Plant Life Cycles', subcategory: 'SCIENCE', grade_level: 'Grade 1-3', pages: 4 },
        { id: '7', title: 'Intro to Elements', subcategory: 'SCIENCE', grade_level: 'Grade 8-10', pages: 10 },
    ],
    "ENGLISH": [
        { id: '8', title: 'Creative Story Starters', subcategory: 'ENGLISH', grade_level: 'Grade 3-6', pages: 20 },
        { id: '9', title: 'Punctuation Power', subcategory: 'ENGLISH', grade_level: 'Grade 2-5', pages: 12 },
    ],
};

export default function CategoryRow({ category, title, description, tagColor }: CategoryRowProps) {
    const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
    const [loading, setLoading] = useState(true);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function fetchWorksheets() {
            try {
                const sheetsRef = collection(db, 'worksheets');
                const q = query(sheetsRef, where('category', '==', category), limit(6));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Worksheet));
                    setWorksheets(items);
                } else {
                    // Fallback to strict UI mock data if DB has no matches (for demo pixel-perfect completeness)
                    setWorksheets(MOCK_DATA[category.toUpperCase()] || []);
                }
            } catch (error) {
                console.error("Error fetching worksheets:", error);
                setWorksheets(MOCK_DATA[category.toUpperCase()] || []);
            } finally {
                setLoading(false);
            }
        }

        fetchWorksheets();
    }, [category]);

    const categorySlug = category.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-[96vw] max-w-full">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{title}</h2>
                    <p className="text-gray-500 mt-1">{description}</p>
                </div>
                <Link
                    href={`/category/${categorySlug}`}
                    className="group flex flex-row items-center font-bold text-primary hover:text-primary-hover transition-colors whitespace-nowrap text-sm"
                >
                    View All <ArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="relative group/row">
                {/* Horizontal Scroll Container */}
                <div
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory hide-scrollbars cursor-grab active:cursor-grabbing"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {loading ? (
                        // Skeleton loaders
                        [1, 2, 3, 4].map((i) => (
                            <div key={i} className="min-w-[280px] w-[280px] snap-start animate-pulse">
                                <div className="bg-gray-100 rounded-2xl h-[380px] w-full mb-4"></div>
                                <div className="h-4 bg-gray-200 w-1/4 rounded mb-2"></div>
                                <div className="h-6 bg-gray-200 w-3/4 rounded mb-2"></div>
                                <div className="h-4 bg-gray-100 w-1/2 rounded"></div>
                            </div>
                        ))
                    ) : worksheets.length > 0 ? (
                        worksheets.map((sheet) => (
                            <WorksheetCard
                                key={sheet.id}
                                id={sheet.id}
                                title={sheet.title}
                                subcategory={sheet.subcategory}
                                image_url={sheet.image_url}
                                tagColor={tagColor}
                                grade={sheet.grade_level}
                                pages={sheet.pages}
                            />
                        ))
                    ) : (
                        <div className="w-full text-center py-20 bg-gray-50 rounded-2xl text-gray-500 border border-dashed border-gray-200">
                            No worksheets found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
