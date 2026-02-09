"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Brain, Code2, Cloud, Cpu, Sparkles } from "lucide-react";

export default function About() {
    const { personalInfo, skills, researchInterests } = portfolioData;

    const skillCategories = [
        { title: "Languages & Tools", items: skills.languagesAndTools, icon: Code2, color: "primary" },
        { title: "AI / ML Ecosystem", items: skills.aiEcosystem, icon: Brain, color: "secondary" },
        { title: "Backend & Cloud", items: skills.backendAndCloud, icon: Cloud, color: "accent" },
        { title: "Embedded Systems", items: skills.embedded, icon: Cpu, color: "primary" },
    ];

    return (
        <section className="py-24 px-4 relative" id="about">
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
                        <span className="text-primary font-mono text-sm uppercase tracking-wider">About Me</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                        Passionate About <span className="text-gradient">AI & Robotics</span>
                    </h2>

                    <div className="glass-panel glass-panel-hover p-8 rounded-2xl max-w-4xl">
                        <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
                            {personalInfo.introduction}
                        </p>
                    </div>
                </motion.div>

                {/* Research Interests */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Sparkles className="w-5 h-5 text-secondary" />
                        <h3 className="text-xl font-semibold text-white">Research Interests</h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {researchInterests.map((interest, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className="tag"
                            >
                                {interest}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Technical Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-secondary to-transparent" />
                        <span className="text-secondary font-mono text-sm uppercase tracking-wider">Technical Skills</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skillCategories.map((category, index) => {
                            const Icon = category.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="glass-panel glass-panel-hover p-6 rounded-xl group"
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`p-2 rounded-lg bg-${category.color}/10 group-hover:bg-${category.color}/20 transition-colors`}>
                                            <Icon className={`w-5 h-5 text-${category.color}`} />
                                        </div>
                                        <h3 className="text-lg font-semibold text-white">
                                            {category.title}
                                        </h3>
                                    </div>
                                    <ul className="space-y-2">
                                        {category.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start text-gray-300 text-sm">
                                                <span className={`mr-2 text-${category.color} mt-1`}>▹</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Section Divider */}
            <div className="section-divider mt-24 mx-auto max-w-4xl" />
        </section>
    );
}
