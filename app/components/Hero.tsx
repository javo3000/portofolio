"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Download, ChevronDown } from "lucide-react";
import { portfolioData } from "@/app/data";
import Image from "next/image";

export default function Hero() {
    const { personalInfo } = portfolioData;
    const [displayText, setDisplayText] = useState("");
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const words = ["AI Researcher", "Robotics Enthusiast", "Edge AI Developer", "Computer Vision Engineer"];

    useEffect(() => {
        let charIndex = 0;
        const currentWord = words[currentWordIndex];

        const typeInterval = setInterval(() => {
            if (charIndex <= currentWord.length) {
                setDisplayText(currentWord.slice(0, charIndex));
                charIndex++;
            } else {
                clearInterval(typeInterval);
                setTimeout(() => {
                    const deleteInterval = setInterval(() => {
                        if (charIndex >= 0) {
                            setDisplayText(currentWord.slice(0, charIndex));
                            charIndex--;
                        } else {
                            clearInterval(deleteInterval);
                            setCurrentWordIndex((prev) => (prev + 1) % words.length);
                        }
                    }, 50);
                }, 2000);
            }
        }, 100);

        return () => clearInterval(typeInterval);
    }, [currentWordIndex]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4 neural-bg">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] bg-accent/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 grid-pattern opacity-50" />

            <div className="max-w-5xl w-full z-10">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative w-56 h-56 md:w-72 md:h-72">
                            {/* Glow Ring */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-xl pulse-glow" />

                            {/* Image Container */}
                            <div className="relative w-full h-full rounded-full overflow-hidden image-glow">
                                <Image
                                    src={personalInfo.profileImage}
                                    alt={personalInfo.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                            {/* Status Indicator */}
                            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-accent/30">
                                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                <span className="text-xs text-accent font-medium">Available</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                <span className="text-sm text-primary font-medium">NSBE ID: {personalInfo.nsbeId}</span>
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight"
                        >
                            <span className="text-gradient text-glow">{personalInfo.name}</span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="h-12 mb-6"
                        >
                            <h2 className="text-xl md:text-2xl font-mono text-gray-300">
                                {">"} <span className="text-primary">{displayText}</span>
                                <span className="typing-cursor"></span>
                            </h2>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="text-gray-400 text-lg mb-8 max-w-xl mx-auto md:mx-0"
                        >
                            {personalInfo.introduction.split('\n')[0]}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="flex items-center justify-center md:justify-start gap-3 mb-8 text-gray-400"
                        >
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-sm">{personalInfo.location}</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="flex flex-wrap justify-center md:justify-start gap-4"
                        >
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="btn-primary flex items-center gap-2 text-sm"
                            >
                                <Mail className="w-4 h-4" />
                                Get in Touch
                            </a>
                            <a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline flex items-center gap-2 text-sm"
                            >
                                <Github className="w-4 h-4" />
                                GitHub
                            </a>
                            <a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline flex items-center gap-2 text-sm"
                            >
                                <Linkedin className="w-4 h-4" />
                                LinkedIn
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                onClick={() => scrollToSection("about")}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-500 hover:text-primary transition-colors cursor-pointer"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <ChevronDown className="w-8 h-8" />
                </motion.div>
            </motion.button>
        </section>
    );
}
