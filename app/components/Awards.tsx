"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/app/data";
import { Trophy, Award, DollarSign, ExternalLink, Calendar } from "lucide-react";

export default function Awards() {
    const { awards } = portfolioData;

    return (
        <section className="py-24 px-4 relative" id="awards">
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
                        <div className="h-[1px] w-12 bg-gradient-to-r from-secondary to-transparent" />
                        <span className="text-secondary font-mono text-sm uppercase tracking-wider">Recognition</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Grants & <span className="text-gradient">Awards</span>
                    </h2>
                </motion.div>

                {/* Awards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group"
                        >
                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                            {/* Trophy Icon */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center">
                                    <Trophy className="w-6 h-6 text-secondary" />
                                </div>
                                {award.amount && (
                                    <div className="flex items-center gap-1 text-accent font-bold">
                                        <DollarSign className="w-4 h-4" />
                                        <span>{award.amount.replace('$', '')}</span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                {award.title}
                            </h3>
                            <p className="text-primary text-sm mb-2">{award.issuer}</p>

                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-4">
                                <Calendar className="w-3 h-3" />
                                <span>{award.year}</span>
                            </div>

                            <p className="text-gray-400 text-sm line-clamp-3">
                                {award.description}
                            </p>

                            {/* Link */}
                            {award.link && award.link !== "#" && (
                                <a
                                    href={award.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-secondary text-sm mt-4 hover:text-white transition-colors"
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    View Award
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Section Divider */}
            <div className="section-divider mt-24 mx-auto max-w-4xl" />
        </section>
    );
}
