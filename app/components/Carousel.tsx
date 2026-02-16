"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import { portfolioData } from "@/app/data";
import Image from "next/image";
import { Play } from "lucide-react";

export default function Carousel() {
    const { personalInfo } = portfolioData;
    const { carouselMedia } = personalInfo;

    // Duplicate items to create infinite loop effect
    const items = [...carouselMedia, ...carouselMedia, ...carouselMedia];

    const [isPaused, setIsPaused] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(0);

    useEffect(() => {
        if (containerRef.current) {
            setContainerWidth(containerRef.current.scrollWidth / 3);
        }
    }, []);

    return (
        <section className="py-12 relative overflow-hidden bg-black/50 border-y border-white/5 backdrop-blur-sm">
            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

            <div className="max-w-[100vw] mx-auto overflow-hidden">
                <motion.div
                    ref={containerRef}
                    className="flex gap-6 items-center"
                    animate={{
                        x: isPaused ? undefined : [-containerWidth, 0]
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="relative flex-shrink-0 w-[400px] h-[225px] rounded-xl overflow-hidden glass-panel group cursor-pointer border border-primary/10 hover:border-primary/50 transition-colors"
                        >
                            {/* Media Content */}
                            {item.type === "image" ? (
                                <div className="relative w-full h-full">
                                    <Image
                                        src={item.src}
                                        alt={item.alt || "Project Media"}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Link Indicator for External Links */}
                                    {item.src.startsWith("http") && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-xs text-white bg-black/50 px-2 py-1 rounded border border-white/20">
                                                View External
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="relative w-full h-full bg-black">
                                    {item.src.startsWith("http") ? (
                                        <iframe
                                            src={item.src}
                                            title={item.title}
                                            className="w-full h-full"
                                            allowFullScreen
                                            loading="lazy"
                                        />
                                    ) : (
                                        <video
                                            src={item.src}
                                            className="w-full h-full object-cover"
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                        />
                                    )}
                                    <div className="absolute inset-0 pointer-events-none bg-transparent" />
                                </div>
                            )}

                            {/* Caption Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-sm font-medium text-white truncate block">
                                    {item.title || item.alt}
                                </span>
                            </div>

                            {/* Hover click to open external links */}
                            {item.type === "image" && item.src.includes("http") && (
                                <a
                                    href={item.src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute inset-0 z-20"
                                    aria-label={`View ${item.alt}`}
                                />
                            )}
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Decorative Lines */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        </section>
    );
}
