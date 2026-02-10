"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface BuyNowProps {
    product: Product;
}

export default function BuyNow({ product }: BuyNowProps) {
    return (
        <section className="min-h-[80vh] flex items-center justify-center py-24 relative z-20 bg-gray-50">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[3rem] shadow-2xl overflow-hidden"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="p-12 md:p-16 flex flex-col justify-between relative bg-black text-white">
                            <div
                                className="absolute inset-0 opacity-20"
                                style={{ background: product.gradient }}
                            />
                            <div className="relative z-10">
                                <h2 className="text-4xl font-bold mb-2">{product.name}</h2>
                                <div className="text-2xl opacity-80">{product.subName}</div>
                            </div>
                            <div className="relative z-10 mt-12">
                                <div className="text-6xl font-bold mb-2">{product.buyNowSection.price}</div>
                                <div className="text-sm opacity-60">{product.buyNowSection.unit}</div>
                            </div>
                        </div>

                        <div className="p-12 md:p-16 flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold mb-6 text-lg uppercase tracking-wider">Includes</h3>
                                <ul className="space-y-4 mb-12">
                                    <li className="flex items-start gap-4">
                                        <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
                                        <span className="flex-1 text-sm text-gray-600">{product.buyNowSection.deliveryPromise}</span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
                                        <span className="flex-1 text-sm text-gray-600">{product.buyNowSection.returnPolicy}</span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">✓</span>
                                        <span className="flex-1 text-sm text-gray-600">Secure Payment & Checkout</span>
                                    </li>
                                </ul>
                            </div>

                            <button
                                className="w-full py-6 rounded-2xl text-white font-bold text-xl hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                                style={{ background: product.gradient }}
                            >
                                Add to Cart - {product.buyNowSection.price}
                            </button>

                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
