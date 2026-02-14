"use client";

import { useState, useEffect, useCallback, type ReactNode } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroCarouselProps {
    images: string[];
    children?: ReactNode;
    showControls?: boolean;
    autoPlayInterval?: number;
}

export default function HeroCarousel({
    images,
    children,
    showControls = true,
    autoPlayInterval = 4000,
}: HeroCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    const goToNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const goToPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    const goToSlide = useCallback(
        (index: number) => {
            setDirection(index > currentIndex ? 1 : -1);
            setCurrentIndex(index);
        },
        [currentIndex]
    );

    // Auto-play
    useEffect(() => {
        const timer = setInterval(goToNext, autoPlayInterval);
        return () => clearInterval(timer);
    }, [goToNext, autoPlayInterval]);

    const variants = {
        enter: (dir: number) => ({
            x: dir > 0 ? "100%" : "-100%",
            opacity: 0.3,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (dir: number) => ({
            x: dir < 0 ? "100%" : "-100%",
            opacity: 0.3,
        }),
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            {/* Layer 1: Background Images */}
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "tween", duration: 0.6, ease: "easeInOut" },
                        opacity: { duration: 0.4 },
                    }}
                    className="absolute inset-0 w-full h-full bg-black"
                >
                    <Image
                        src={images[currentIndex]}
                        alt={`Slide ${currentIndex + 1}`}
                        fill
                        className="object-contain"
                        priority={currentIndex === 0}
                        sizes="100vw"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Layer 2: Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 z-[1] pointer-events-none" />

            {/* Layer 3: Content (children) */}
            {children && (
                <div className="relative z-[2] w-full h-full pointer-events-none">
                    {children}
                </div>
            )}

            {/* Layer 4: Navigation Controls (highest z) */}
            {showControls && (
                <>
                    {/* Arrow buttons - always visible */}
                    <button
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-[3] p-2 md:p-3 rounded-full bg-white/30 backdrop-blur-sm text-white hover:bg-white/50 shadow-lg transition-all hover:scale-110"
                        onClick={goToPrev}
                    >
                        <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
                    </button>
                    <button
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-[3] p-2 md:p-3 rounded-full bg-white/30 backdrop-blur-sm text-white hover:bg-white/50 shadow-lg transition-all hover:scale-110"
                        onClick={goToNext}
                    >
                        <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
                    </button>

                    {/* Dot indicators */}
                    <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-[3] flex space-x-1.5 md:space-x-2">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? "bg-white w-6 md:w-8"
                                    : "bg-white/50 hover:bg-white/80 w-2 md:w-3"
                                    }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
