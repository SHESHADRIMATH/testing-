"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-white/10 backdrop-blur-xl border-b border-white/20 py-4"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    {/* Abstract Lightning/Banana Icon */}
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-orange-500 group-hover:rotate-12 transition-transform duration-300"
                    >
                        <path
                            d="M16 2L2 16H12L8 30L26 12H16L16 2Z"
                            fill="url(#paint0_linear)"
                        />
                        <defs>
                            <linearGradient
                                id="paint0_linear"
                                x1="8"
                                y1="2"
                                x2="26"
                                y2="30"
                                gradientUnits="userSpaceOnUse"
                            >
                                <stop stopColor="#FFB74D" />
                                <stop offset="1" stopColor="#E57373" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500">
                        Nano Banana
                    </span>
                </Link>

                <button className="px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(255,183,77,0.5)] transition-shadow duration-300">
                    Order Now
                </button>
            </div>
        </motion.nav>
    );
}
