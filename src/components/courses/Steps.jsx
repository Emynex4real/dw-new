import React from "react";
import { motion } from "framer-motion";

const Steps = ({ timeline }) => {
    // If timeline is empty or undefined, render nothing to avoid crashes
    if (!timeline || timeline.length === 0) return null;

    return (
        <section className="relative w-full py-24 bg-[#212121] overflow-hidden">
            
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-[#F7941D] opacity-[0.03] blur-[120px] pointer-events-none rounded-full"></div>
            <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-[#F7941D] opacity-[0.03] blur-[120px] pointer-events-none rounded-full"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-28">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
                    >
                        <span className="text-[#F7941D] font-bold text-sm tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Course Roadmap
                        </span>
                    </motion.div>
                    
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                        Learn from <span className="text-transparent bg-clip-text bg-linear-to-r from-[#F7941D] to-[#FFB75E]">Industry Leaders</span> in Tech
                    </motion.h2>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg md:text-xl"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                        Our mentors are experienced professionals, passionate about helping
                        you build a successful career. Follow our structured curriculum step-by-step.
                    </motion.p>
                </div>

                {/* Alternating Timeline Grid */}
                <div className="relative">
                    {/* Central Vertical Line (hidden on mobile, visible on tablet+) */}
                    <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 bg-linear-to-b from-[#F7941D]/80 via-white/10 to-transparent transform -translate-x-1/2 rounded-full"></div>

                    <div className="flex flex-col gap-12 md:gap-0">
                        {timeline.map((item, index) => {
                            // Determine if the item sits on the left or the right side of the timeline
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div 
                                    key={item.id || index} 
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6, type: "spring", stiffness: 80, damping: 20 }}
                                    className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'} md:-my-6 lg:-my-8`}
                                >
                                    {/* Timeline Node (The Circular Number on the central line) */}
                                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full bg-[#151515] border-4 border-[#F7941D] items-center justify-center z-20 shadow-[0_0_20px_rgba(247,148,29,0.3)]">
                                        <span className="text-white font-extrabold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                            {index + 1}
                                        </span>
                                    </div>

                                    {/* Mobile/Small Screen Timeline Node (Visible only on small screens) */}
                                    <div className="md:hidden self-start flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 rounded-full bg-[#151515] border-2 border-[#F7941D] flex items-center justify-center shadow-[0_0_15px_rgba(247,148,29,0.3)]">
                                            <span className="text-[#F7941D] font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                                {index + 1}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content Wrapper */}
                                    <div className={`w-full md:w-[45%] ${isEven ? 'md:pr-16 lg:pr-20 text-left md:text-right' : 'md:pl-16 lg:pl-20 text-left'}`}>
                                        
                                        <div className="bg-white border border-gray-200 p-8 lg:p-10 rounded-[2.5rem] hover:border-[#F7941D]/30 transition-all duration-300 relative group shadow-lg hover:shadow-2xl">
                                            
                                            {/* Hover Ambient Inner Glow effect */}
                                            <div className="absolute inset-0 bg-linear-to-br from-[#F7941D]/0 to-[#F7941D]/5 group-hover:to-[#F7941D]/10 rounded-[2.5rem] transition-colors duration-500"></div>

                                            <div className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} relative z-10`}>
                                                
                                                {/* Duration Pill */}
                                                <div className="inline-block px-5 py-2 bg-gray-100 border border-gray-200 rounded-full mb-5 group-hover:border-[#F7941D]/50 group-hover:bg-[#F7941D]/5 transition-colors">
                                                    <span className="text-[#F7941D] text-sm font-bold uppercase tracking-widest" style={{ fontFamily: "'Inter', sans-serif" }}>
                                                        {item.duration}
                                                    </span>
                                                </div>
                                                
                                                {/* Course Title */}
                                                <h3 className="text-xl md:text-2xl font-bold text-black mb-5 uppercase" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                                    {item.title}
                                                </h3>
                                                
                                                {/* Description */}
                                                <p className="text-gray-700 font-medium text-base leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                                                    {item.description}
                                                </p>
                                                
                                            </div>
                                        </div>

                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Steps;
