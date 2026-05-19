"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase/auth';
import { db } from '@/lib/firebase/firestore';
import { doc, getDoc } from 'firebase/firestore';
import { User as DbUser } from '@/lib/firebase/firestoreUtils';
import {
    login as loginService,
    logout as logoutService,
    resetPassword as resetPasswordService
} from '@/services/authService';

interface AuthContextType {
    user: DbUser | null;
    firebaseUser: FirebaseUser | null;
    loading: boolean;
    isAdmin: boolean;
    login: typeof loginService;
    logout: typeof logoutService;
    resetPassword: typeof resetPasswordService;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    firebaseUser: null,
    loading: true,
    isAdmin: false,
    login: loginService,
    logout: logoutService,
    resetPassword: resetPasswordService,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<DbUser | null>(null);
    const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
            setFirebaseUser(fbUser);
            if (fbUser) {
                try {
                    // Small delay to allow authService to write the user doc on signup
                    const fetchDoc = async (retries = 3, delayMs = 500) => {
                        for (let i = 0; i < retries; i++) {
                            const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
                            if (userDoc.exists()) {
                                return userDoc;
                            }
                            await new Promise(resolve => setTimeout(resolve, delayMs));
                        }
                        return null;
                    };

                    const userDoc = await fetchDoc();

                    if (userDoc && userDoc.exists()) {
                        setUser({ id: userDoc.id, ...userDoc.data() } as DbUser);
                    } else {
                        setUser(null);
                    }
                } catch (error) {
                    console.error("Error fetching user role", error);
                    setUser(null);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const isAdmin = user?.role === "admin";

    return (
        <AuthContext.Provider value={{
            user,
            firebaseUser,
            loading,
            isAdmin,
            login: loginService,
            logout: logoutService,
            resetPassword: resetPasswordService
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
