"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface ProductDetailsProps {
    product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    return (
        <section className="min-h-screen bg-white text-black py-24 relative z-20">
            <div className="container mx-auto px-6">

                {/* Header Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                            {product.detailsSection.title}
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                            {product.detailsSection.description}
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[600px] w-full rounded-3xl overflow-hidden bg-gray-100"
                    >
                        {/* Placeholder for detail image if one existed, using a colored block for now */}
                        <div
                            className="w-full h-full"
                            style={{ background: product.gradient }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center text-white text-opacity-50 text-4xl font-bold">
                            {product.detailsSection.imageAlt}
                        </div>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
                    {product.stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            className="p-8 rounded-3xl bg-gray-50 hover:bg-gray-100 transition-colors"
                        >
                            <div className="text-sm text-gray-500 uppercase tracking-widest mb-2">{stat.label}</div>
                            <div className="text-6xl font-bold" style={{ color: product.themeColor }}>{stat.val}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Freshness Section */}
                <div className="bg-black text-white rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                    <div
                        className="absolute top-0 right-0 w-1/2 h-full opacity-20 blur-3xl pointer-events-none"
                        style={{ background: product.gradient }}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative z-10 max-w-4xl"
                    >
                        <div className="inline-block px-4 py-1 rounded-full border border-white/20 text-sm mb-6">
                            Technology
                        </div>
                        <h3 className="text-4xl md:text-6xl font-bold mb-8">
                            {product.freshnessSection.title}
                        </h3>
                        <p className="text-xl md:text-2xl text-gray-400">
                            {product.freshnessSection.description}
                        </p>
                        <div className="mt-12 flex flex-wrap gap-4">
                            {product.buyNowSection.processingParams.map((param, i) => (
                                <span key={i} className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
                                    {param}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
