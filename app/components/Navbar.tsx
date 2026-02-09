"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { label: "About", id: "about" },
        { label: "Education", id: "education" },
        { label: "Experience", id: "experience" },
        { label: "Awards", id: "awards" },
        { label: "Projects", id: "projects" },
        { label: "Contact", id: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setMobileMenuOpen(false);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                        ? "bg-black/70 backdrop-blur-xl border-b border-primary/10 py-3"
                        : "bg-transparent py-5"
                    }`}
            >
                <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
                    {/* Logo */}
                    <div
                        className="text-xl font-bold text-white tracking-tighter cursor-pointer group"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        <span className="text-gradient">VO</span>
                        <span className="text-primary group-hover:animate-pulse">.</span>
                        <span className="text-xs text-gray-500 ml-2 font-mono hidden sm:inline">
                            // ai_researcher
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="px-4 py-2 text-sm text-gray-300 hover:text-primary transition-colors rounded-lg hover:bg-white/5"
                            >
                                {item.label}
                            </button>
                        ))}
                        <a
                            href="mailto:vogundele7@gmail.com"
                            className="ml-2 btn-outline text-sm py-2 px-4"
                        >
                            Hire Me
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-gray-300 hover:text-primary transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 md:hidden"
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-black/80 backdrop-blur-lg"
                            onClick={() => setMobileMenuOpen(false)}
                        />

                        {/* Menu Content */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute right-0 top-0 bottom-0 w-64 bg-black/95 border-l border-primary/20 p-6 pt-20"
                        >
                            <nav className="flex flex-col gap-2">
                                {navItems.map((item, index) => (
                                    <motion.button
                                        key={item.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        onClick={() => scrollToSection(item.id)}
                                        className="text-left px-4 py-3 text-gray-300 hover:text-primary hover:bg-white/5 rounded-lg transition-colors"
                                    >
                                        <span className="text-primary font-mono text-xs mr-2">0{index + 1}.</span>
                                        {item.label}
                                    </motion.button>
                                ))}
                                <a
                                    href="mailto:vogundele7@gmail.com"
                                    className="btn-primary text-center mt-4"
                                >
                                    Get in Touch
                                </a>
                            </nav>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
