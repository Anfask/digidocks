"use client";

import { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric'; // Using fabric v6 notation
import { EditorSettings } from './LeftSidebar';
import { ZoomOut, ZoomIn, Maximize } from 'lucide-react';

interface CanvasAreaProps {
    settings: EditorSettings;
    setFabricCanvasRef: (canvas: fabric.Canvas) => void;
    backgroundImage?: string;
}

export default function CanvasArea({ settings, setFabricCanvasRef, backgroundImage }: CanvasAreaProps) {
    const canvasContainerRef = useRef<HTMLDivElement>(null);
    const canvasElRef = useRef<HTMLCanvasElement>(null);
    const [fCanvas, setFCanvas] = useState<fabric.Canvas | null>(null);

    // Initialize Fabric Canvas
    useEffect(() => {
        if (!canvasElRef.current) return;

        // For fabric v6, standard instantiate
        const canvas = new fabric.Canvas(canvasElRef.current, {
            width: 700,
            height: 900,
            backgroundColor: '#ffffff',
            preserveObjectStacking: true,
        });

        setFCanvas(canvas);
        setFabricCanvasRef(canvas);

        // Load Background Image (The Worksheet)
        if (backgroundImage) {
            const imgEl = new Image();
            imgEl.crossOrigin = "anonymous";
            imgEl.onload = () => {
                const fImage = new fabric.Image(imgEl, {
                    left: 0,
                    top: 220, // Leave space for header
                    selectable: false,
                    evented: false,
                });

                // Scale to fit width while maintaining aspect ratio
                fImage.scaleToWidth(700);
                canvas.add(fImage);
                canvas.moveObjectTo(fImage, 0);
                canvas.renderAll();
            };
            imgEl.src = backgroundImage;
        }

        // Add separator line
        const line = new fabric.Line([40, 200, 660, 200], {
            stroke: '#0f172a',
            strokeWidth: 2,
            selectable: false,
            evented: false
        });

        // Header Lines for Name/Date
        const studentLabel = new fabric.Text("STUDENT NAME: ________________________", { left: 450, top: 60, fontSize: 10, fill: '#94a3b8', selectable: false, fontWeight: 'bold' });
        const dateLabel = new fabric.Text("DATE: __________________________________", { left: 450, top: 90, fontSize: 10, fill: '#94a3b8', selectable: false, fontWeight: 'bold' });

        canvas.add(line, studentLabel, dateLabel);

        return () => {
            canvas.dispose();
        };
    }, [backgroundImage, setFabricCanvasRef]);

    // Update Campus/Institute Text
    useEffect(() => {
        if (!fCanvas) return;

        // Find existing text object
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const textObj = fCanvas.getObjects().find((o) => (o as any).id === 'institute_name') as fabric.Text | undefined;

        if (settings.instituteName) {
            if (textObj) {
                textObj.set({
                    text: settings.instituteName,
                    fontFamily: settings.fontFamily.replace(' (Default)', ''),
                    fontSize: settings.fontSize,
                    fill: settings.fontColor,
                    textAlign: settings.align,
                });
            } else {
                const newText = new fabric.Text(settings.instituteName, {
                    id: 'institute_name',
                    left: 140, // positioned next to logo
                    top: 60,
                    fontFamily: settings.fontFamily.replace(' (Default)', ''),
                    fontSize: settings.fontSize,
                    fill: settings.fontColor,
                    textAlign: settings.align,
                    fontWeight: 'bold',
                    editable: true,
                });
                fCanvas.add(newText);
            }
        } else if (textObj) {
            fCanvas.remove(textObj);
        }

        fCanvas.renderAll();
    }, [fCanvas, settings.instituteName, settings.fontFamily, settings.fontSize, settings.fontColor, settings.align]);

    // Update Logo
    useEffect(() => {
        if (!fCanvas) return;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const logoObj = fCanvas.getObjects().find((o) => (o as any).id === 'institute_logo');

        if (settings.logo) {
            if (logoObj) fCanvas.remove(logoObj);

            const imgEl = new Image();
            imgEl.crossOrigin = "anonymous";
            imgEl.onload = () => {
                // use Fabric version 6 pattern (assuming fabric.Image constructor is straightforward)
                // Note: generic implementation compatible across fabric versions
                const fImage = new fabric.Image(imgEl, {
                    id: 'institute_logo',
                    left: 40,
                    top: 60,
                });

                fImage.scaleToWidth(80);
                fCanvas.add(fImage);
                fCanvas.renderAll();
            };
            imgEl.src = settings.logo;
        } else if (logoObj) {
            fCanvas.remove(logoObj);
            fCanvas.renderAll();
        }
    }, [fCanvas, settings.logo]);

    // Update header checkboxes visibility (Student/Date/PageNums)
    useEffect(() => {
        if (!fCanvas) return;

        fCanvas.getObjects().forEach((o) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const obj = o as any;
            if (obj.text && obj.text.includes('STUDENT NAME')) obj.visible = settings.showStudentName;
            if (obj.text && obj.text.includes('DATE:')) obj.visible = settings.showDate;
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pageNumObj = fCanvas.getObjects().find((o) => (o as any).id === 'page_num');
        if (settings.showPageNumbers) {
            if (!pageNumObj) {
                const pTxt = new fabric.Text("Page 1 of 12", {
                    id: 'page_num',
                    left: 580,
                    top: 850,
                    fontSize: 10,
                    fill: '#94a3b8',
                    selectable: false,
                });
                fCanvas.add(pTxt);
            } else pageNumObj.visible = true;
        } else if (pageNumObj) {
            pageNumObj.visible = false;
        }

        fCanvas.renderAll();
    }, [fCanvas, settings.showStudentName, settings.showDate, settings.showPageNumbers]);

    return (
        <div className="flex-1 h-full bg-[#f1f5f9] relative flex items-center justify-center overflow-auto p-12 custom-scrollbar">

            {/* Zoom Toolbar over canvas container */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-md border border-gray-200 flex items-center px-4 py-2 gap-4 z-10 selection:bg-transparent">
                <button className="text-gray-500 hover:text-gray-900 transition-colors p-1"><ZoomOut size={18} strokeWidth={2.5} /></button>
                <span className="text-[13px] font-bold text-gray-700 w-10 text-center select-none cursor-default">85%</span>
                <button className="text-gray-500 hover:text-gray-900 transition-colors p-1"><ZoomIn size={18} strokeWidth={2.5} /></button>
                <div className="w-[1px] h-5 bg-gray-200 mx-1"></div>
                <button className="text-gray-500 hover:text-gray-900 transition-colors p-1"><Maximize size={18} strokeWidth={2.5} /></button>
            </div>

            <div ref={canvasContainerRef} className="bg-white shadow-2xl relative w-[700px] h-[900px] shrink-0 border border-gray-100 flex items-center justify-center" style={{ width: 700, height: 900 }}>
                {/* Fabric will inject absolute canvas tags here, we wrap it cleanly */}
                <canvas ref={canvasElRef} className="absolute inset-0" />
            </div>

        </div>
    );
}
