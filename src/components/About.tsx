'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

export default function About() {
    return (
        <section id="tentang-kami" className="py-24 bg-brand-green relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

                {/* Images Grid */}
                <motion.div
                    className="w-full md:w-1/2 relative"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <motion.div variants={itemVariants} className="relative h-64 rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop"
                                    alt="Restaurant interior"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                            <motion.div variants={itemVariants} className="relative h-48 rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
                                    alt="Chef preparing food"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        </div>
                        <div className="space-y-4">
                            <motion.div variants={itemVariants} className="relative h-48 rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop"
                                    alt="Fine dining table"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                            <motion.div variants={itemVariants} className="relative h-64 rounded-2xl overflow-hidden shadow-2xl p-6 bg-brand-gold flex items-center justify-center text-brand-green text-center">
                                <div>
                                    <h3 className="text-4xl font-serif font-bold mb-2">15+</h3>
                                    <p className="font-sans font-medium uppercase tracking-wider text-sm">Years of Culinary Excellence</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Text Area */}
                <motion.div
                    className="w-full md:w-1/2 space-y-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-3">
                        <div className="h-[1px] w-8 bg-brand-gold"></div>
                        <span className="text-brand-gold font-sans uppercase tracking-widest text-sm font-semibold">Our Story</span>
                    </motion.div>
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif text-brand-cream leading-tight">
                        Nusantara Heritage,<br />
                        <span className="italic font-light text-brand-gold">Served with Love</span>
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-brand-cream/80 font-sans leading-relaxed text-lg">
                        Warisan Bumi serves as an oasis for food enthusiasts seeking an authentic dining experience with a modern touch. We blend the rich spices of the archipelago with high-level culinary techniques, creating an unforgettable symphony of flavors.
                    </motion.p>
                    <motion.p variants={itemVariants} className="text-brand-cream/80 font-sans leading-relaxed">
                        Every dish is a story from various corners of the country, presented elegantly amidst a warm and exclusive atmosphere. Rediscover the magic of ancestral heritage in every bite.
                    </motion.p>

                    <motion.div variants={itemVariants} className="pt-4">
                        <Image
                            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg"
                            alt="Chef Signature"
                            width={150}
                            height={60}
                            className="opacity-70 invert"
                        />
                        <p className="font-serif mt-2 text-brand-gold italic">Executive Chef</p>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}
