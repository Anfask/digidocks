"use client";

import { useState } from 'react';
import { X, User } from 'lucide-react';
import { auth, db } from '@/lib/firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

interface SignupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export default function SignupModal({ isOpen, onClose, onSuccess }: SignupModalProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleAuthSuccess = async (user: { uid: string, email: string | null }) => {
        // Reset local limit
        localStorage.removeItem('trialDownloadsUsed');

        // Check if user document exists, if not create it
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            await setDoc(userRef, {
                id: user.uid,
                email: user.email,
                created_at: new Date().toISOString(),
                total_downloads: 0
            });
        }

        if (onSuccess) onSuccess();
        onClose();
    };

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Trying to sign in first
            try {
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                await handleAuthSuccess(userCredential.user);
            } catch (signInError: unknown) {
                const sError = signInError as { code: string };
                // If user not found, create account
                if (sError.code === 'auth/user-not-found' || sError.code === 'auth/invalid-credential') {
                    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    await handleAuthSuccess(userCredential.user);
                } else {
                    throw signInError;
                }
            }
        } catch (err: unknown) {
            const error = err as Error;
            console.error(error);
            setError(error.message || "An error occurred during authentication.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleAuth = async () => {
        setLoading(true);
        setError('');
        const provider = new GoogleAuthProvider();

        try {
            const result = await signInWithPopup(auth, provider);
            await handleAuthSuccess(result.user);
        } catch (err: unknown) {
            const error = err as Error;
            console.error(error);
            setError(error.message || "An error occurred during Google authentication.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#8b919d]/80 backdrop-blur-[2px] p-4">
            {/* 
        To mimic the subtle blue shadow/border at the bottom exactly, 
        we use an outer container with a specific pseudo-element or border 
      */}
            <div className="w-full max-w-[420px] relative animate-in fade-in zoom-in-95 duration-200">

                {/* The main card */}
                <div className="bg-white rounded-[16px] shadow-2xl overflow-hidden relative border-b-4 border-[#3F51B5] sm:border-b-0">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 text-[#94a3b8] hover:text-[#475569] transition-colors bg-transparent border-none p-1"
                    >
                        <X size={20} />
                    </button>

                    <div className="p-8 sm:p-10 pt-10">
                        {/* User Icon */}
                        <div className="w-[48px] h-[48px] bg-[#eef2ff] rounded-full flex items-center justify-center mb-6 border-[3px] border-[#e0e7ff]">
                            <User size={20} className="text-[#3F51B5]" strokeWidth={2.5} />
                        </div>

                        <h2 className="text-[24px] font-extrabold text-[#111827] mb-2 tracking-tight">Create an account</h2>
                        <p className="text-[#6b7280] text-[14px] leading-relaxed mb-6 font-medium">
                            You&apos;ve used your 5 free downloads. Create an account to continue.
                        </p>

                        {error && (
                            <div className="mb-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-100 font-medium">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleEmailAuth} className="space-y-4">
                            <div>
                                <label className="block text-[13px] font-bold text-[#374151] mb-1.5">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    className="w-full bg-white border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all placeholder-[#9ca3af] font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-bold text-[#374151] mb-1.5">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all placeholder-[#9ca3af] font-medium tracking-widest"
                                />
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#3F51B5] hover:bg-[#303F9F] text-white font-bold py-3.5 px-4 rounded-[12px] transition-colors shadow-sm text-[15px] flex items-center justify-center disabled:opacity-70"
                                >
                                    {loading ? 'Processing...' : 'Continue'}
                                </button>
                            </div>
                        </form>

                        <div className="flex items-center my-6">
                            <div className="flex-grow border-t border-[#f3f4f6]"></div>
                            <span className="shrink-0 px-4 text-[#9ca3af] text-[12px] font-bold uppercase tracking-wider">OR</span>
                            <div className="flex-grow border-t border-[#f3f4f6]"></div>
                        </div>

                        <button
                            type="button"
                            onClick={handleGoogleAuth}
                            disabled={loading}
                            className="w-full bg-white border border-[#e5e7eb] hover:bg-[#f9fafb] text-[#374151] font-bold py-3 px-4 rounded-[12px] transition-colors shadow-sm text-[14px] flex items-center justify-center gap-3"
                        >
                            <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                                <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                                    <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z" />
                                    <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z" />
                                    <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z" />
                                    <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z" />
                                </g>
                            </svg>
                            Continue with Google
                        </button>

                        <p className="text-center text-[11.5px] text-[#6b7280] mt-8 leading-relaxed font-medium">
                            By continuing, you agree to our <a href="#" className="text-[#3F51B5] hover:underline font-bold">Terms of Service</a> and <a href="#" className="text-[#3F51B5] hover:underline font-bold">Privacy Policy</a>.
                        </p>
                    </div>
                </div>

                {/* The bottom left blue block shown in the design can be mimicked globally on the parent border as done above, or with a pseudo-element. Let's add an absolute pseudo-element to match the offset outline in the image perfectly if it's meant to be offset, or leave the border bottom. The design shows a subtle shift in the bottom border radius or shadow.  The border-b-4 #3F51B5 is close enough, but let's make it a separate block under it. */}
                <div className="absolute -bottom-2 -left-2 w-1/3 h-10 bg-[#3F51B5] -z-10 rounded-bl-[20px] rounded-br-sm hidden sm:block"></div>
            </div>
        </div>
    );
}
