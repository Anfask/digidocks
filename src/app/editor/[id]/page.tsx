"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import EditorNavbar from '@/components/editor/EditorNavbar';
import LeftSidebar, { EditorSettings } from '@/components/editor/LeftSidebar';
import RightSidebar from '@/components/editor/RightSidebar';
import CanvasArea from '@/components/editor/CanvasArea';
import SignupModal from '@/components/editor/SignupModal';
import { useAuth } from '@/hooks/useAuth';
import { useTrialDownloads } from '@/hooks/useTrialDownloads';
import { getWorksheetById } from '@/services/worksheetService';
import { Worksheet } from '@/lib/firebase/firestoreUtils';
import * as fabric from 'fabric';

const DEFAULT_SETTINGS: EditorSettings = {
    instituteName: 'Global Academy of Science',
    logo: null,
    fontFamily: 'Inter (Default)',
    fontSize: 18,
    fontColor: '#4051B5',
    align: 'left',
    showStudentName: true,
    showDate: true,
    showPageNumbers: false,
};

export default function EditorPage({ params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params);
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const { canDownload, incrementDownload } = useTrialDownloads();

    const [worksheet, setWorksheet] = useState<Worksheet | null>(null);
    const [settings, setSettings] = useState<EditorSettings>(DEFAULT_SETTINGS);
    const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Worksheet Data
    useEffect(() => {
        const fetchWorksheet = async () => {
            try {
                const data = await getWorksheetById(id);
                if (data) {
                    setWorksheet(data);
                } else {
                    toast.error("Worksheet not found");
                    router.push('/');
                }
            } catch (err) {
                console.error("Error fetching worksheet:", err);
                toast.error("Failed to load worksheet");
            } finally {
                setLoading(false);
            }
        };

        fetchWorksheet();
    }, [id, router]);

    // 2. Load User Settings if authenticated
    useEffect(() => {
        if (user) {
            setSettings(prev => ({
                ...prev,
                instituteName: user.institute_name || user.name || prev.instituteName,
                logo: user.logo_url || prev.logo
            }));
        }
    }, [user]);

    const handleDownload = async () => {
        if (!canDownload) {
            setIsModalOpen(true);
            return;
        }

        if (!fabricCanvas || !worksheet) return;

        const downloadToast = toast.loading("Generating your worksheet...");

        try {
            // Export from canvas
            const dataURL = fabricCanvas.toDataURL({
                format: 'png',
                quality: 1,
                multiplier: 2
            });

            // Trigger browser download
            const link = document.createElement('a');
            link.href = dataURL;
            link.download = `${worksheet.title.replace(/\s+/g, '_')}_customized.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // Record download via service hook
            const success = await incrementDownload(
                { id: worksheet.id, title: worksheet.title, thumbnail_url: worksheet.thumbnail_url },
                settings.instituteName
            );

            if (success) {
                toast.success("Downloaded successfully!", { id: downloadToast });
            } else {
                toast.error("Download limit reached", { id: downloadToast });
                setIsModalOpen(true);
            }
        } catch (err) {
            console.error("Download failed:", err);
            toast.error("Failed to generate download", { id: downloadToast });
        }
    };

    const handleReset = () => {
        setSettings(DEFAULT_SETTINGS);
        toast.success("Settings reset to default");
    };

    if (loading || authLoading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 font-medium animate-pulse">Initializing Editor...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-white">
            <EditorNavbar />

            <div className="flex flex-1 overflow-hidden relative">
                <LeftSidebar settings={settings} setSettings={setSettings} />

                <CanvasArea
                    settings={settings}
                    setFabricCanvasRef={setFabricCanvas}
                    backgroundImage={worksheet?.image_url}
                />

                <RightSidebar onDownload={handleDownload} onReset={handleReset} />
            </div>

            <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
