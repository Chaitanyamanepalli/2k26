import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ introPlayed, setIntroPlayed }) => {
    /* --- VIDEO LOGIC DISABLED ---
    const [showVideo, setShowVideo] = React.useState(!introPlayed);

    const handleVideoEnd = () => {
        setShowVideo(false);
        setIntroPlayed(true);
    };
    ------------------------------ */

    return (
        <section
            id="home"
            className="h-screen flex items-center justify-center relative z-10 overflow-hidden bg-bg-dark"
        >
            {/* Intro Video Overlay - COMMENTED OUT 
            <motion.div
                className="absolute inset-0 z-[5]"
                initial={{ opacity: 1 }}
                animate={{ opacity: showVideo ? 1 : 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ pointerEvents: showVideo ? 'auto' : 'none' }}
            >
                {showVideo && (
                    <video
                        autoPlay
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                        onEnded={handleVideoEnd}
                    >
                        <source src="https://res.cloudinary.com/dve78jcz0/video/upload/v1767213066/K_Violet_Thunderstorm_Animation_Video_m8m72x.mp4" type="video/mp4" />
                    </video>
                )}
            </motion.div>
            */}

            {/* Background Image - Static 2D */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-bg.jpg"
                    alt="Hero Background"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/25 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-bg-dark/95"></div>
            </div>

            <div className="container mx-auto px-6 relative z-20 pt-20">
                <div className="max-w-6xl mx-auto text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.2 }
                            }
                        }}
                    >
                        {/* Top Tagline */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                            className="flex items-center justify-center gap-4 mb-6"
                        >
                            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-violet-500"></div>
                            <span className="text-violet-200 font-rajdhani tracking-[0.3em] uppercase text-sm md:text-base drop-shadow-[0_0_20px_rgba(139,92,246,0.8)]">
                                SRKR Engineering College
                            </span>
                            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-violet-500"></div>
                        </motion.div>

                        {/* Main Title - Neural Style */}
                        <div className="relative mb-8">
                            <motion.h1
                                className="text-[12vw] md:text-[10vw] leading-none font-black font-orbitron tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-violet-100 to-violet-400 drop-shadow-[0_0_50px_rgba(139,92,246,0.6)] select-none"
                                style={{
                                    textShadow: "0 0 80px rgba(139,92,246,0.8), 0 0 120px rgba(124,58,237,0.6)"
                                }}
                                variants={{
                                    hidden: { scale: 0.9, opacity: 0, filter: "blur(20px)" },
                                    visible: {
                                        scale: 1,
                                        opacity: 1,
                                        filter: "blur(0px)",
                                        transition: { duration: 1.5, ease: "circOut" }
                                    }
                                }}
                            >
                                PRAJWALAN
                            </motion.h1>

                            {/* Overlay/Glitch Effect */}
                            <motion.h1
                                className="absolute inset-0 text-[12vw] md:text-[10vw] leading-none font-black font-orbitron tracking-tighter text-violet-400 mix-blend-overlay blur-[3px] opacity-60 select-none"
                                animate={{
                                    opacity: [0.4, 0.7, 0.4],
                                    x: [-2, 2, -2],
                                }}
                                transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
                            >
                                PRAJWALAN
                            </motion.h1>
                        </div>

                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                            className="mb-12"
                        >
                            <span className="text-4xl md:text-5xl font-rajdhani font-bold text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                                2K26
                            </span>
                        </motion.div>

                        {/* Buttons similar to Neurathon */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
                            className="flex flex-col md:flex-row justify-center items-center gap-6"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 rounded-full border border-violet-500/50 bg-violet-900/20 backdrop-blur-md hover:bg-violet-900/40 text-violet-200 font-orbitron font-bold tracking-widest uppercase transition-all min-w-[220px] shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                            >
                                View Brochure
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-orbitron font-bold tracking-widest uppercase shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all min-w-[220px]"
                            >
                                Register Now
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}

        </section>
    );
};

export default Hero;