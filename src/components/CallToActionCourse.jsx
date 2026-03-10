import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import aboutSpring from "../assets/images/About-sect.png";
import studentOrangeBg from "../assets/images/student_orange_bg.png";

function CTASectionCourse() {
    const scrollToTop = () => {
        window.scrollTo({top: 0, behavior: "smooth"});
    };

    return (
        <section className="relative w-full py-20 lg:py-32 bg-[#212121]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative w-full min-h-[450px] md:min-h-[550px] lg:min-h-[600px] rounded-[2.5rem] overflow-hidden flex shadow-2xl group"
                >
                    {/* Background Image Container */}
                    <div 
                        className="absolute inset-0 bg-cover bg-right lg:bg-center z-0 group-hover:scale-105 transition-transform duration-1000 ease-in-out"
                        style={{ backgroundImage: `url(${studentOrangeBg})` }}
                    ></div>
                    
                    {/* Advanced Gradient Overlay: Dark on left for text, fading gently to right to reveal the image & orange BG */}
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/95 via-black/80 to-transparent z-0"></div>

                    {/* Soft ambient orange glow coming from the side to merge the image colors */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F7941D]/10 to-[#F7941D]/20 mix-blend-overlay z-0"></div>

                    {/* Content Block */}
                    <div className="relative z-10 w-full lg:w-3/4 xl:w-2/3 p-8 md:p-12 lg:p-20 flex flex-col justify-center text-left">
                        <h2 
                            className="text-[2.5rem] leading-[1.1] md:text-5xl lg:text-[4.5rem] font-extrabold text-white mb-6 tracking-tight drop-shadow-lg"
                            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                            <span className="text-gray-300/90 text-3xl md:text-4xl lg:text-[3.5rem] font-bold block mb-1">Your Skills.</span> 
                            Your Hustle. <br />
                            <span className="text-[#F7941D] relative inline-block mt-2">
                                Your Time To Shine.
                                {/* Floating doodle anchored to the text */}
                                <motion.img 
                                    animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    src={aboutSpring} 
                                    alt="Decoration" 
                                    className="absolute -top-8 -right-8 md:-top-10 md:-right-16 w-12 md:w-16 h-auto opacity-90 drop-shadow-[0_5px_10px_rgba(247,148,29,0.3)]" 
                                />
                            </span>
                        </h2>
                        
                        <p 
                            className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed max-w-lg mb-10 drop-shadow-md"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                            Join thousands of Nigerians learning creative and digital skills like skincare, content creation, candle making, and more — and turning them into thriving businesses.
                        </p>

                        <div className="flex">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link 
                                    to="/contact" 
                                    onClick={scrollToTop}
                                    className="inline-flex items-center justify-center px-8 py-4 bg-[#F7941D] text-[#1A1A1A] text-base md:text-lg font-bold rounded-full hover:bg-white hover:text-[#1A1A1A] transition-all duration-300 shadow-[0_10px_30px_rgba(247,148,29,0.3)] border border-[#F7941D]/50 relative overflow-hidden group/btn"
                                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                >
                                    <span className="relative z-10">Make an Enquiry Now</span>
                                    {/* Shimmer effect inside button */}
                                    <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default CTASectionCourse;