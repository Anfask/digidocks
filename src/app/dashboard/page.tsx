"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    User as UserIcon,
    Settings,
    FileText,
    LogOut,
    Bell,
    Camera,
    GraduationCap,
    Calendar,
    ChevronRight,
    Edit3,
    Download as DownloadIcon,
    Plus,
    Sliders,
    Loader2,
    Lock
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';
import { getUserDownloads } from '@/services/downloadService';
import { updateUserProfile } from '@/services/userService';
import { Download } from '@/lib/firebase/firestoreUtils';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const { user, logout, resetPassword, loading: authLoading } = useAuth();
    const router = useRouter();

    const [downloads, setDownloads] = useState<Download[]>([]);
    const [loadingDownloads, setLoadingDownloads] = useState(true);
    const [saving, setSaving] = useState(false);

    // Form States
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [instituteName, setInstituteName] = useState('');

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setEmail(user.email || '');
            setInstituteName(user.institute_name || '');

            const fetchDownloads = async () => {
                try {
                    const data = await getUserDownloads(user.id);
                    setDownloads(data);
                } catch (error) {
                    console.error("Error fetching downloads:", error);
                } finally {
                    setLoadingDownloads(false);
                }
            };

            fetchDownloads();
        } else if (!authLoading) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    const handleSaveChanges = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setSaving(true);
        try {
            await updateUserProfile(user.id, {
                name,
                institute_name: instituteName
            });
            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile:", error);
            toast.error("Failed to update profile");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    const handleResetPassword = async () => {
        if (!user?.email) return;

        const confirmReset = window.confirm("Are you sure you want to send a password reset email to " + user.email + "?");
        if (!confirmReset) return;

        try {
            await resetPassword(user.email);
            toast.success("Password reset email sent!");
        } catch (error) {
            console.error("Error sending reset email:", error);
            toast.error("Failed to send reset email");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Navbar showSearch={true} />

            <div className="flex-grow flex flex-col md:flex-row max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-8">
                {/* Left Sidebar */}
                <aside className="w-full md:w-80 flex flex-col gap-6">
                    {/* User Profile Card */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center">
                        <div className="relative group">
                            <div className="w-28 h-28 rounded-[2rem] overflow-hidden bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-105">
                                {user?.logo_url ? (
                                    <Image
                                        src={user.logo_url}
                                        alt="Profile"
                                        width={112}
                                        height={112}
                                        className="object-cover"
                                    />
                                ) : (
                                    <UserIcon size={48} className="text-slate-300" />
                                )}
                            </div>
                            <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#4353B9] text-white rounded-xl flex items-center justify-center shadow-lg border-2 border-white hover:bg-[#34449F] transition-colors">
                                <Camera size={18} />
                            </button>
                        </div>
                        <h2 className="mt-6 text-xl font-bold text-slate-900">{name || 'User Name'}</h2>
                        <p className="text-slate-500 font-medium text-sm mt-1">{instituteName || 'Education Hub'}</p>

                        <div className="w-full grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-50">
                            <div className="text-center">
                                <p className="text-2xl font-black text-[#4353B9]">{downloads.length}</p>
                                <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mt-1">Downloads</p>
                            </div>
                            <div className="text-center border-l border-slate-50">
                                <p className="text-2xl font-black text-slate-900">Free</p>
                                <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mt-1">Plan</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <nav className="bg-white rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                        <div className="flex flex-col gap-1">
                            <button className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-[#4353B9]/5 text-[#4353B9] font-bold transition-all">
                                <UserIcon size={20} />
                                <span>Personal Info</span>
                                <ChevronRight size={18} className="ml-auto opacity-50" />
                            </button>
                            <button className="flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 hover:bg-slate-50 font-bold transition-all">
                                <FileText size={20} />
                                <span>My Downloads</span>
                                <ChevronRight size={18} className="ml-auto opacity-20" />
                            </button>
                            <button className="flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 hover:bg-slate-50 font-bold transition-all">
                                <Bell size={20} />
                                <span>Notifications</span>
                                <span className="ml-auto bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full">3</span>
                            </button>
                            <button className="flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 hover:bg-slate-50 font-bold transition-all">
                                <Sliders size={20} />
                                <span>Preferences</span>
                                <ChevronRight size={18} className="ml-auto opacity-20" />
                            </button>
                            <div className="my-2 border-t border-slate-50 mx-4"></div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-4 px-6 py-4 rounded-2xl text-rose-500 hover:bg-rose-50 font-bold transition-all"
                            >
                                <LogOut size={20} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col gap-8">
                    {/* Welcome Header */}
                    <div className="relative overflow-hidden bg-white rounded-[2.5rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)] border border-slate-100">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#4353B9]/5 rounded-full blur-3xl"></div>
                        <div className="relative z-10">
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                                My <span className="text-[#4353B9]">Profile.</span>
                            </h1>
                            <p className="mt-3 text-lg text-slate-500 font-medium">Manage your personal information and see your activity.</p>
                        </div>
                    </div>

                    {/* Account Settings */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)] border border-slate-100">
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                                    <Settings size={18} className="text-[#4353B9]" />
                                </div>
                                Account Settings
                            </h2>
                            <span className="text-xs uppercase tracking-widest font-black text-slate-400 bg-slate-50 px-4 py-1.5 rounded-full">Personal</span>
                        </div>

                        <form onSubmit={handleSaveChanges} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-500 ml-1">Full Name</label>
                                <div className="relative">
                                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:ring-4 focus:ring-[#4353B9]/10 focus:border-[#4353B9] text-slate-900 font-semibold outline-none transition-all"
                                        placeholder="Full Name"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-500 ml-1">Email Address</label>
                                <div className="relative">
                                    <Bell className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                    <input
                                        type="email"
                                        value={email}
                                        disabled
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-transparent text-slate-400 font-semibold cursor-not-allowed"
                                        placeholder="Email Address"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-500 ml-1">Institute / School Name</label>
                                <div className="relative">
                                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        value={instituteName}
                                        onChange={(e) => setInstituteName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:ring-4 focus:ring-[#4353B9]/10 focus:border-[#4353B9] text-slate-900 font-semibold outline-none transition-all"
                                        placeholder="Your Institute"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-500 ml-1">Security</label>
                                <button
                                    type="button"
                                    onClick={handleResetPassword}
                                    className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl border-2 border-slate-100 text-slate-600 font-bold hover:bg-slate-50 transition-all"
                                >
                                    <Lock size={18} />
                                    Change Password
                                </button>
                            </div>

                            <div className="md:col-span-2 pt-6 mt-6 border-t border-slate-50">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-[#4353B9] text-white px-10 py-4 rounded-2xl font-black shadow-[0_12px_24px_-8px_rgba(67,83,185,0.4)] hover:shadow-[0_15px_30px_-8px_rgba(67,83,185,0.5)] hover:-translate-y-1 active:scale-95 transition-all flex items-center gap-3 text-sm uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {saving ? <Loader2 className="animate-spin" size={20} /> : <Edit3 size={20} />}
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)] border border-slate-100">
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <DownloadIcon size={18} className="text-[#4353B9]" />
                                </div>
                                Recent Downloads
                            </h2>
                            <Link href="/categories" className="text-[#4353B9] font-black text-xs uppercase tracking-widest hover:underline">View All</Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {loadingDownloads ? (
                                Array(3).fill(0).map((_, i) => (
                                    <div key={i} className="animate-pulse bg-slate-50 h-32 rounded-2xl"></div>
                                ))
                            ) : downloads.length > 0 ? (
                                downloads.slice(0, 3).map((download) => (
                                    <div key={download.id} className="group relative bg-white border border-slate-100 rounded-3xl p-5 hover:border-[#4353B9]/20 hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-[#4353B9]/5 rounded-2xl flex items-center justify-center group-hover:bg-[#4353B9] transition-colors">
                                                <FileText size={24} className="text-[#4353B9] group-hover:text-white transition-colors" />
                                            </div>
                                            <div className="flex-1 overflow-hidden">
                                                <h3 className="font-bold text-slate-900 truncate">{download.worksheet_title || 'Unnamed Worksheet'}</h3>
                                                <p className="text-xs text-slate-400 font-semibold mt-1 flex items-center gap-1.5">
                                                    <Calendar size={12} />
                                                    {download.created_at ? new Date(download.created_at.toDate()).toLocaleDateString() : 'Unknown Date'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <Link href="/categories" className="col-span-full group flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-100 rounded-[2rem] hover:border-[#4353B9]/20 hover:bg-slate-50/50 transition-all">
                                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <Plus size={32} />
                                    </div>
                                    <h3 className="font-bold text-slate-900 group-hover:text-[#4353B9] transition-colors">Create More</h3>
                                    <p className="text-sm text-slate-500 font-medium mt-2 max-w-[180px] text-center">
                                        Discover more worksheets to brand
                                    </p>
                                </Link>
                            )}
                        </div>
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    );
}
