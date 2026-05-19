"use client";

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({
    children,
    adminOnly = false
}: {
    children: React.ReactNode,
    adminOnly?: boolean
}) {
    const { user, loading, isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/login');
            } else if (adminOnly && !isAdmin) {
                router.push('/dashboard');
            }
        }
    }, [user, loading, isAdmin, adminOnly, router]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-[#3F51B5] animate-spin" />
                    <p className="text-slate-500 font-bold">Verifying authentication...</p>
                </div>
            </div>
        );
    }

    if (!user || (adminOnly && !isAdmin)) {
        return null;
    }

    return <>{children}</>;
}
