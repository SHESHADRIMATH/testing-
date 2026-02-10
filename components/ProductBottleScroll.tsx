"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Product } from "@/data/products";

interface ProductBottleScrollProps {
    product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Load images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const imageCount = 179;

            let loadedCount = 0;

            for (let i = 1; i <= imageCount; i++) {
                const img = new Image();
                // Construct filename like 0001.jpg, 0002.jpg
                const fileName = String(i).padStart(4, '0');
                img.src = `${product.folderPath}/${fileName}.jpg`;
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === imageCount) {
                        setImagesLoaded(true);
                    }
                };
                // Handle error if image missing to avoid blocking
                img.onerror = () => {
                    console.warn(`Failed to load image: ${img.src}`);
                    loadedCount++; // still count it to avoid hanging?
                    if (loadedCount === imageCount) {
                        setImagesLoaded(true);
                    }
                }
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        loadImages();
    }, [product.folderPath]);

    // Draw loop
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesLoaded || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Responsive contain fit
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        const imgAspect = img.width / img.height;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgAspect > canvasAspect) {
            // Image is wider than canvas
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        } else {
            // Image is taller than canvas
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgAspect;
            offsetY = 0;
            offsetX = (canvasWidth - drawWidth) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const maxFrame = 178; // 0 to 178 (179 frames)
        const frameIndex = Math.min(
            maxFrame,
            Math.floor(latest * maxFrame)
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (imagesLoaded) renderFrame(0);
    }, [imagesLoaded]);


    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && canvasRef.current.parentElement) {
                canvasRef.current.width = canvasRef.current.parentElement.clientWidth;
                canvasRef.current.height = canvasRef.current.parentElement.clientHeight;
            }
        }
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full max-w-2xl mx-auto object-contain"
                    width={800}
                    height={800}
                />
            </div>
        </div>
    );
}
