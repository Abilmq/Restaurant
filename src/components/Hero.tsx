'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="beranda" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Image Setup */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[#0d2a1b]/90 mix-blend-multiply z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a1b] via-[#0d2a1b]/80 to-transparent z-10"></div>
                <Image
                    src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=2000&auto=format&fit=crop"
                    alt="Indonesian feast background"
                    fill
                    className="object-cover object-right"
                    priority
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-serif text-brand-gold leading-tight mb-6">
                            Authentic Heritage in <br />
                            <span className="text-brand-cream font-light italic">Every Bite</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <p className="text-brand-cream/80 text-sm md:text-base leading-relaxed mb-10 max-w-lg font-sans">
                            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it look like readable English.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <button className="px-8 py-3 border border-brand-green bg-transparent rounded-full text-brand-gold hover:bg-brand-gold hover:text-brand-green transition-all duration-300 font-medium tracking-wide">
                            Explore our menu
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Dots */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute top-1/4 right-[20%] w-3 h-3 rounded-full bg-brand-gold z-20 shadow-[0_0_15px_rgba(222,199,99,0.8)] animate-pulse"
            ></motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute top-1/3 left-[5%] w-3 h-3 rounded-full bg-brand-gold z-20 shadow-[0_0_15px_rgba(222,199,99,0.8)]"
            ></motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1.4 }}
                className="absolute bottom-[20%] right-[5%] w-4 h-4 rounded-full bg-brand-gold z-20 shadow-[0_0_15px_rgba(222,199,99,0.8)]"
            ></motion.div>
        </section>
    );
}

