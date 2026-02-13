'use client';

import { motion, useTransform, MotionValue } from 'framer-motion';

interface TourbillonExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function TourbillonExperience({
    scrollYProgress,
}: TourbillonExperienceProps) {
    // Opacity transforms for each section based on scroll progress

    // HERO: 0% - 30%
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // DESIGN: 35% - 60%
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.65], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.65], [50, 0, -50]);

    // ENGINE: 70% - 100%
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 0.95, 1], [0, 1, 1, 1]); // Stays visible until end
    const engineY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    return (
        <div className="fixed inset-0 z-10 w-full h-full pointer-events-none flex flex-col justify-center">

            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
            >
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-black font-orbitron tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                    Bugatti
                    <br />
                    <span className="text-bugatti-user-accent text-5xl md:text-7xl block mt-2 text-bugatti-blue">Tourbillon</span>
                </motion.h1>

                <div className="mt-8 flex flex-col items-center gap-2">
                    <div className="h-[1px] w-24 bg-bugatti-accent-blue/50 mb-4"></div>
                    <p className="text-lg md:text-xl font-rajdhani tracking-widest text-gray-300">
                        STARTING AT <span className="text-white font-bold ml-2">$3,800,000</span>
                    </p>
                </div>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute inset-0 flex items-center justify-start p-8 md:pl-24 lg:pl-48"
            >
                <div className="max-w-xl backdrop-blur-sm bg-black/10 p-8 border-l-2 border-bugatti-accent-blue/50">
                    <h2 className="text-4xl md:text-5xl font-orbitron mb-6 text-white uppercase tracking-wider">
                        Design
                    </h2>
                    <p className="text-lg md:text-2xl font-rajdhani leading-relaxed text-gray-200">
                        “A new era of hypercar craftsmanship. The Tourbillon merges aerospace-grade materials with timeless mechanical artistry, featuring a skeletonized instrument cluster developed with Swiss watchmakers and a carbon composite chassis engineered for generational longevity.”
                    </p>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute inset-0 flex items-center justify-end p-8 md:pr-24 lg:pr-48 text-right"
            >
                <div className="max-w-xl backdrop-blur-sm bg-black/10 p-8 border-r-2 border-bugatti-accent-blue/50">
                    <h2 className="text-4xl md:text-5xl font-orbitron mb-6 text-white uppercase tracking-wider">
                        Engine
                    </h2>
                    <div className="space-y-6 font-rajdhani">
                        <div>
                            <h3 className="text-xl text-bugatti-accent-blue font-bold tracking-widest mb-1">POWERTRAIN</h3>
                            <p className="text-2xl md:text-3xl text-white">8.3L Naturally Aspirated V16</p>
                            <p className="text-gray-400">Developed with Cosworth + 3 Electric Motors</p>
                        </div>
                        <div>
                            <h3 className="text-xl text-bugatti-accent-blue font-bold tracking-widest mb-1">PERFORMANCE</h3>
                            <p className="text-2xl md:text-3xl text-white">1,800 HP</p>
                            <p className="text-gray-400">Combined Hybrid Output</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] tracking-[0.3em] font-rajdhani uppercase text-gray-500">Scroll to Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-bugatti-accent-blue to-transparent"></div>
            </motion.div>

        </div>
    );
}
