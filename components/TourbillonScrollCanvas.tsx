'use client';

import { useMotionValueEvent, MotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface TourbillonScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function TourbillonScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: TourbillonScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const currentFrame = useRef(0);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        // Helper to generate filename: ezgif-frame-001.jpg
        const getFileName = (index: number) =>
            `ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.src = `${imageFolderPath}/${getFileName(i)}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    // Draw frame
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Handle high DPI displays
        const dpr = window.devicePixelRatio || 1;

        // Set explicit canvas size if needed, but we rely on CSS for layout size
        // and internal resolution for sharpness.
        // However, for correct aspect ratio fitting, we need to know the image size.
        // Assuming all frames are same size.
        const img = images[index];

        // Canvas resolution matches window size * dpr
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        // Scale context to ensure correct drawing operations
        ctx.scale(dpr, dpr);

        // Image aspect ratio logic (contain)
        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;
        const imgAspect = img.width / img.height;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > imgAspect) {
            // Canvas is wider than image -> constrain by height
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgAspect;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image -> constrain by width
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Subscribe to scroll changes
    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        if (!isLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            Math.max(Math.floor(latest * (totalFrames - 1)), 0),
            totalFrames - 1
        );

        if (frameIndex !== currentFrame.current) {
            currentFrame.current = frameIndex;
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) {
            renderFrame(0);
        }
    }, [isLoaded]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) renderFrame(currentFrame.current);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full object-contain pointer-events-none"
            style={{
                width: '100vw',
                height: '100vh',
            }}
        />
    );
}
