"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { GraduationCap, BookOpen, Award, FileText, ExternalLink } from "lucide-react";

export default function Education() {
    const { education, publications } = portfolioData;

    return (
        <section className="py-24 px-4 relative" id="education">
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
                        <span className="text-primary font-mono text-sm uppercase tracking-wider">Education</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Academic <span className="text-gradient">Background</span>
                    </h2>
                </motion.div>

                {/* Main Education Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="glass-panel glass-panel-hover p-8 rounded-2xl mb-12"
                >
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-shrink-0">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center glow-primary">
                                <GraduationCap className="w-8 h-8 text-primary" />
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                                <span className="tag-accent">{education.honors}</span>
                            </div>
                            <p className="text-xl text-primary mb-2">{education.field}</p>
                            <p className="text-gray-400 mb-4">
                                {education.institution} • {education.duration}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <Award className="w-4 h-4 text-accent" />
                                    <span className="text-accent font-semibold">CGPA: {education.cgpa}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">•</span>
                                    <span className="text-gray-300">{education.ranking}</span>
                                </div>
                            </div>

                            {/* Relevant Coursework */}
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <BookOpen className="w-4 h-4" />
                                    Relevant Coursework
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {education.coursework.map((course, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                                        >
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Thesis */}
                            <div className="p-4 rounded-xl bg-white/5 border border-primary/20">
                                <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    Undergraduate Thesis
                                </h4>
                                <p className="text-white font-medium mb-2">{education.thesis.title}</p>
                                <p className="text-gray-400 text-sm">{education.thesis.description}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Publications Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-secondary to-transparent" />
                        <span className="text-secondary font-mono text-sm uppercase tracking-wider">Publications</span>
                    </div>

                    <div className="space-y-4">
                        {publications.map((pub, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass-panel glass-panel-hover p-6 rounded-xl group"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-semibold text-white group-hover:text-primary transition-colors mb-2">
                                            {pub.title}
                                        </h4>
                                        <div className="flex flex-wrap items-center gap-3 text-sm">
                                            <span className="text-gray-400">{pub.venue}</span>
                                            <span className="tag-secondary">{pub.year}</span>
                                        </div>
                                    </div>
                                    {pub.link && pub.link !== "#" && (
                                        <a
                                            href={pub.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-primary hover:text-white transition-colors text-sm"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            View Paper
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Section Divider */}
            <div className="section-divider mt-24 mx-auto max-w-4xl" />
        </section>
    );
}
