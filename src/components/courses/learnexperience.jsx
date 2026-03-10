import React from "react";
import { motion } from "framer-motion";

const LearningExperience = ({ advisorForm }) => {
    return (
      <section className="relative w-full py-24 lg:py-32 bg-[#212121] border-y border-white/5 overflow-hidden">
        
        {/* Subtle Background Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F7941D] opacity-[0.02] blur-[150px] pointer-events-none rounded-full"></div>
        <div className="absolute bottom-0 left-[-20%] w-[500px] h-[500px] bg-white opacity-[0.01] blur-[100px] pointer-events-none rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-24">
                <div className="max-w-2xl">
                    <motion.div 
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "60px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-[#F7941D] mb-6 rounded-full"
                    />
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                        Redefining the <br/>
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#F7941D] to-[#FFB75E]">
                           Learning Experience
                        </span>
                    </motion.h2>
                </div>
                <motion.p 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-lg md:text-xl md:max-w-md lg:max-w-lg leading-relaxed border-l border-white/10 pl-6"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                >
                    We’ve discarded the traditional classroom model to create an environment where theory meets immediate, hands-on practice.
                </motion.p>
            </div>

            {/* Contemporary Bento Box Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-20">
                
                {/* Card 1: Engaging (Spans 2 columns on large screens) */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group lg:col-span-2 relative bg-[#1A1A1A] border border-white/5 rounded-[2.5rem] p-8 lg:p-12 overflow-hidden hover:border-white/10 transition-colors duration-500"
                >
                    {/* Decorative abstract mesh/gradient inside the card */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-linear-to-br from-[#F7941D]/20 to-transparent blur-3xl rounded-full group-hover:scale-110 transition-transform duration-700"></div>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                            <svg className="w-8 h-8 text-[#F7941D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Engaging & Interactive<br/>Learning
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed max-w-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
                                Work on real-world projects, collaborate tightly with peers, and enhance your skills through team-based development sprints that mirror real industry workflows.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: Hands-on (Square) */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="group relative bg-linear-to-b from-[#1E1E1E] to-[#121212] border border-white/5 rounded-[2.5rem] p-8 lg:p-10 overflow-hidden"
                >
                    <div className="relative z-10 flex flex-col h-full justify-between gap-8">
                        <div className="w-14 h-14 rounded-full bg-black/40 flex items-center justify-center border border-white/5">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Hands-on &<br/>Practical
                            </h3>
                            <p className="text-gray-400 text-base" style={{ fontFamily: "'Inter', sans-serif" }}>
                                Learn by doing. Tackle engaging exercises and real code challenges instead of death-by-PowerPoint.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: Immersive (Solid Brand Color) */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="group relative bg-[#F7941D] rounded-[2.5rem] p-8 lg:p-10 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 shadow-[0_15px_30px_rgba(247,148,29,0.2)]"
                >
                    {/* Decorative pattern for the orange card */}
                    <svg className="absolute top-0 right-0 w-32 h-32 text-black/5 transform translate-x-8 -translate-y-8" fill="currentColor" viewBox="0 0 100 100"><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle fill="currentColor" cx="10" cy="10" r="3"></circle></pattern><rect width="100" height="100" fill="url(#dots)"></rect></svg>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between gap-8 text-black">
                        <div className="w-14 h-14 rounded-full bg-black/10 flex items-center justify-center backdrop-blur-sm">
                            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-extrabold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Immersive &<br/>Enriching
                            </h3>
                            <p className="text-black/80 text-base font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                                Access exclusive workshops, network directly with industry experts, and build a standout portfolio.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Card 4: Personalized (Spans 2 columns on large screens) */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="group lg:col-span-2 relative bg-[#151515] border border-white/5 rounded-[2.5rem] p-8 lg:p-12 overflow-hidden"
                >
                    <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 h-full">
                        <div className="flex-1">
                            <div className="w-14 h-14 rounded-2xl bg-[#2A2A2A] flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-[#F7941D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Personalized & Flexible Path
                            </h3>
                            <p className="text-gray-400 text-lg max-w-md" style={{ fontFamily: "'Inter', sans-serif" }}>
                                Choose between live cohort sessions or self-paced on-demand lessons. Optimize the training model to fit your personal schedule.
                            </p>
                        </div>
                        
                        {/* Decorative UI Element inside card */}
                        <div className="hidden md:flex flex-col gap-3 w-48 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: "70%" }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 1 }} className="h-full bg-[#F7941D]"></motion.div>
                            </div>
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: "40%" }} viewport={{ once: true }} transition={{ delay: 0.7, duration: 1 }} className="h-full bg-white"></motion.div>
                            </div>
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} whileInView={{ width: "85%" }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 1 }} className="h-full bg-gray-500"></motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* Bottom CTA Area */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex justify-center"
            >
                <button 
                    onClick={advisorForm} 
                    className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 lg:py-5 bg-white text-black text-lg font-extrabold rounded-full overflow-hidden transition-transform duration-300 hover:scale-105"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                    <span className="relative z-10">Talk to a Course Advisor</span>
                    <svg className="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    
                    {/* Button hover effect mask */}
                    <div className="absolute inset-0 bg-[#F7941D] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
                </button>
            </motion.div>

        </div>
      </section>
    );
};

export default LearningExperience;