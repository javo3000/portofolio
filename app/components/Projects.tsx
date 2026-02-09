"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Github, ExternalLink, FileText, Rocket } from "lucide-react";
import Image from "next/image";

export default function Projects() {
    const { projects } = portfolioData;
    const featuredProjects = projects.filter(p => p.featured);
    const otherProjects = projects.filter(p => !p.featured);

    return (
        <section className="py-24 px-4 relative" id="projects">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-primary to-transparent" />
                        <span className="text-primary font-mono text-sm uppercase tracking-wider">Portfolio</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                </motion.div>

                {/* Featured Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-panel glass-panel-hover rounded-2xl overflow-hidden group"
                        >
                            {/* Project Image */}
                            {project.image && (
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    {/* Floating Badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30 backdrop-blur-sm">
                                            Featured
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    {!project.image && (
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                                            <Rocket className="w-5 h-5 text-primary" />
                                        </div>
                                    )}
                                </div>

                                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                {project.tags && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-300 border border-white/10"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Links */}
                                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                                    {project.github && project.github !== "#" && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm"
                                        >
                                            <Github className="w-4 h-4" />
                                            Code
                                        </a>
                                    )}
                                    {project.paper && project.paper !== "#" && (
                                        <a
                                            href={project.paper}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-gray-400 hover:text-secondary transition-colors text-sm"
                                        >
                                            <FileText className="w-4 h-4" />
                                            Paper
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Other Projects */}
                {otherProjects.length > 0 && (
                    <>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-8"
                        >
                            <h3 className="text-xl font-semibold text-gray-300">Other Notable Projects</h3>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {otherProjects.map((project, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="glass-panel glass-panel-hover p-5 rounded-xl group"
                                >
                                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h4>
                                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                                        {project.description}
                                    </p>
                                    {project.tags && (
                                        <div className="flex flex-wrap gap-1">
                                            {project.tags.slice(0, 3).map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-gray-400"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Section Divider */}
            <div className="section-divider mt-24 mx-auto max-w-4xl" />
        </section>
    );
}
