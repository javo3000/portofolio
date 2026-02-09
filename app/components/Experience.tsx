"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Briefcase, Calendar, ExternalLink, ChevronRight } from "lucide-react";

export default function Experience() {
    const { experience } = portfolioData;

    return (
        <section className="py-24 px-4 relative" id="experience">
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
                        <div className="h-[1px] w-12 bg-gradient-to-r from-accent to-transparent" />
                        <span className="text-accent font-mono text-sm uppercase tracking-wider">Experience</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Work & <span className="text-gradient-accent">Research</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent opacity-30" />

                    <div className="space-y-12">
                        {experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="relative pl-8 md:pl-24"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-8 top-0 transform -translate-x-1/2">
                                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary glow-primary" />
                                </div>

                                {/* Card */}
                                <div className="glass-panel glass-panel-hover p-6 md:p-8 rounded-2xl">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                                        <div>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                                                {exp.role}
                                            </h3>
                                            <p className="text-primary font-medium text-lg">{exp.company}</p>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-400 text-sm shrink-0">
                                            <Calendar className="w-4 h-4" />
                                            <span>{exp.duration}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-3">
                                        {exp.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                                                <ChevronRight className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                                                <span className="text-sm md:text-base">{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Section Divider */}
            <div className="section-divider mt-24 mx-auto max-w-4xl" />
        </section>
    );
}
