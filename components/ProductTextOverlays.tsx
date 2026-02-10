"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
    product: Product;
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
    // We use the same height reference as the BottleScroll, but since this component 
    // needs to overlay on top, we might structure it differently in the page.
    // However, typically to sync with text, we might want to pass the containerRef or use a separate scroll tracking.
    // Given the architecture, we will assume this is rendered inside the same container or overlaid absolutely.

    // Actually, to make it simple: We will overlay this entirely on top of the BottleScroll area.
    // The BottleScroll is h-[500vh]. We need this to also be h-[500vh] absolute top-0.

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Section 1: 0 - 0.2
    const s1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const s1Y = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Section 2: 0.2 - 0.4
    const s2Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
    const s2Y = useTransform(scrollYProgress, [0.2, 0.4], [50, -50]);

    // Section 3: 0.4 - 0.6
    const s3Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);
    const s3Y = useTransform(scrollYProgress, [0.4, 0.6], [50, -50]);

    // Section 4: 0.6 - 0.8
    const s4Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.8], [0, 1, 0]);
    const s4Y = useTransform(scrollYProgress, [0.6, 0.8], [50, -50]);


    // Helper styles
    const sectionClass = "fixed top-1/2 left-0 right-0 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none px-4 mix-blend-difference text-white";

    return (
        <div ref={containerRef} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">

            {/* Scroll indicator hint */}
            <motion.div
                style={{ opacity: s1Opacity }}
                className="fixed bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm animate-bounce"
            >
                Scroll to Explore
            </motion.div>

            {/* Section 1 */}
            <motion.div style={{ opacity: s1Opacity, y: s1Y }} className={sectionClass}>
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4">{product.section1.title}</h1>
                <p className="text-2xl md:text-4xl font-light">{product.section1.subtitle}</p>
            </motion.div>

            {/* Section 2 */}
            <motion.div style={{ opacity: s2Opacity, y: s2Y }} className={sectionClass}>
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">{product.section2.title}</h2>
                <p className="text-xl md:text-3xl max-w-2xl">{product.section2.subtitle}</p>
            </motion.div>

            {/* Section 3 */}
            <motion.div style={{ opacity: s3Opacity, y: s3Y }} className={sectionClass}>
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">{product.section3.title}</h2>
                <p className="text-xl md:text-3xl max-w-2xl">{product.section3.subtitle}</p>
            </motion.div>

            {/* Section 4 */}
            <motion.div style={{ opacity: s4Opacity, y: s4Y }} className={sectionClass}>
                <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">{product.section4.title}</h2>
                <p className="text-xl md:text-3xl max-w-2xl">{product.section4.subtitle}</p>
            </motion.div>

        </div>
    );
}
