"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Mail, MapPin, Phone, Github, Linkedin, Send, Heart, Code } from "lucide-react";

export default function Contact() {
    const { lookingFor, personalInfo, memberships } = portfolioData;

    return (
        <section className="py-24 px-4 relative" id="contact">
            <div className="max-w-4xl mx-auto">
                {/* What I'm Looking For */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-primary to-transparent" />
                        <span className="text-primary font-mono text-sm uppercase tracking-wider">Opportunities</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                        What I&apos;m <span className="text-gradient">Looking For</span>
                    </h2>

                    <div className="glass-panel glass-panel-hover p-8 rounded-2xl">
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            {lookingFor.description}
                        </p>
                        <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                            <Heart className="w-5 h-5 text-secondary" />
                            My Ideal Role:
                        </h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {lookingFor.idealRole.map((item, index) => (
                                <li key={index} className="flex items-start text-gray-300">
                                    <span className="mr-3 text-accent text-xl">▹</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* Professional Memberships */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
                        <Code className="w-4 h-4 text-primary" />
                        Professional Memberships
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {memberships.map((membership, index) => (
                            <span key={index} className="tag">
                                {membership}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Contact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                        Let&apos;s <span className="text-gradient">Connect</span>
                    </h2>
                    <p className="text-gray-400 mb-12 max-w-lg mx-auto">
                        Have a project in mind or want to discuss AI research? I&apos;d love to hear from you.
                    </p>

                    {/* Contact Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="glass-panel glass-panel-hover p-6 rounded-xl flex flex-col items-center gap-3 group"
                        >
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <Mail className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-sm text-gray-300 group-hover:text-primary transition-colors">
                                {personalInfo.email}
                            </span>
                        </a>

                        <div className="glass-panel p-6 rounded-xl flex flex-col items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                                <Phone className="w-5 h-5 text-secondary" />
                            </div>
                            <span className="text-sm text-gray-300">
                                {personalInfo.phone}
                            </span>
                        </div>

                        <div className="glass-panel p-6 rounded-xl flex flex-col items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                                <MapPin className="w-5 h-5 text-accent" />
                            </div>
                            <span className="text-sm text-gray-300">
                                {personalInfo.location}
                            </span>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-4 mb-8">
                        <a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
                            aria-label="GitHub"
                        >
                            <Github className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                        </a>
                        <a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors" />
                        </a>
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center hover:scale-110 transition-all duration-300 glow-primary"
                            aria-label="Send Email"
                        >
                            <Send className="w-6 h-6 text-white" />
                        </a>
                    </div>

                    {/* NSBE ID Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                        <span className="text-sm text-gray-400">NSBE Member</span>
                        <span className="text-sm text-primary font-mono">ID: {personalInfo.nsbeId}</span>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="mt-24 text-center">
                <div className="section-divider mb-8 mx-auto max-w-sm" />
                <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
                    <span>Built with</span>
                    <Heart className="w-4 h-4 text-secondary fill-secondary" />
                    <span>by {personalInfo.name}</span>
                </p>
                <p className="text-gray-600 text-xs mt-2">
                    © {new Date().getFullYear()} All rights reserved.
                </p>
            </footer>
        </section>
    );
}
