"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import ProductDetails from "@/components/ProductDetails";
import BuyNow from "@/components/BuyNow";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const product = products[currentIndex];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentIndex]);

    const nextProduct = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    const prevProduct = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <AnimatePresence mode="wait">
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Hero / Scrollytelling Section */}
                    <div className="relative">
                        {/* Background Gradient Mesh */}
                        <div
                            className="fixed inset-0 z-0 opacity-30 pointer-events-none transition-colors duration-1000"
                            style={{
                                background: `radial-gradient(circle at 50% 50%, ${product.themeColor}, transparent 70%)`
                            }}
                        />

                        <ProductBottleScroll product={product} />
                        <ProductTextOverlays product={product} />
                    </div>

                    {/* Details Section */}
                    <div className="relative z-20 bg-white">
                        <ProductDetails product={product} />
                    </div>

                    {/* Buy Now Section */}
                    <div className="relative z-20 bg-gray-50">
                        <BuyNow product={product} />
                    </div>

                    {/* Next Flavor CTA */}
                    <div className="relative z-20 bg-white py-24 px-6 text-center">
                        <button
                            onClick={nextProduct}
                            className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden text-lg font-bold text-white transition-transform duration-300 ease-out border-2 border-transparent rounded-full shadow-md hover:scale-105"
                            style={{ background: "black" }} // Placeholder, can be better styled
                        >
                            <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-gray-900 group-hover:translate-x-0 ease">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </span>
                            <span className="absolute flex items-center justify-center w-full h-full text-white transition-all duration-300 transform group-hover:translate-x-full ease">Next Flavor</span>
                            <span className="relative invisible">Next Flavor</span>
                        </button>
                    </div>

                </motion.div>
            </AnimatePresence>

            {/* Footer */}
            <Footer />

            {/* Fixed Navigation Controls */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-4 bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-xl">
                {products.map((p, idx) => (
                    <button
                        key={p.id}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === idx ? "w-8 bg-white" : "bg-white/40 hover:bg-white/70"
                            }`}
                        style={{
                            backgroundColor: currentIndex === idx ? p.themeColor : undefined
                        }}
                    />
                ))}
            </div>

            <div className="fixed top-1/2 left-4 -translate-y-1/2 z-40 hidden md:block">
                <button onClick={prevProduct} className="p-4 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-colors text-black/50 hover:text-black">
                    ←
                </button>
            </div>
            <div className="fixed top-1/2 right-4 -translate-y-1/2 z-40 hidden md:block">
                <button onClick={nextProduct} className="p-4 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-colors text-black/50 hover:text-black">
                    →
                </button>
            </div>

        </main>
    );
}
