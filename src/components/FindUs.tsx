'use client';

import { MapPin, Phone, Clock } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.18 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export default function FindUs() {
    return (
        <section id="kontak" className="py-24 bg-[#FAFAEE]">
            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16">

                {/* Contact Info — slide in from left */}
                <motion.div
                    className="w-full lg:w-1/3 space-y-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div variants={itemVariants}>
                        <div className="inline-flex items-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-brand-green"></div>
                            <span className="text-brand-green font-sans uppercase tracking-widest text-sm font-bold">Contact Us</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-green">Find Us</h2>
                    </motion.div>

                    <div className="space-y-6">
                        <motion.div variants={itemVariants} className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                                <MapPin className="text-brand-green" size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-green font-sans text-lg mb-1">Address</h4>
                                <p className="text-brand-green/70 font-sans leading-relaxed">
                                    Jl. Sudirman No. 123, SCBD<br />
                                    Jakarta Selatan, DKI Jakarta 12190
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                                <Clock className="text-brand-green" size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-green font-sans text-lg mb-1">Opening Hours</h4>
                                <p className="text-brand-green/70 font-sans leading-relaxed">
                                    Mon - Sun: 11:00 AM - 10:00 PM<br />
                                    (Last order 09:30 PM)
                                </p>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0">
                                <Phone className="text-brand-green" size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-brand-green font-sans text-lg mb-1">Reservation</h4>
                                <p className="text-brand-green/70 font-sans leading-relaxed">
                                    +62 812 3456 7890<br />
                                    +62 21 555 1234
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Google Maps Embed — slide in from right */}
                <motion.div
                    className="w-full lg:w-2/3 h-[500px] rounded-2xl overflow-hidden shadow-xl border-4 border-white"
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <iframe
                        src="https://maps.google.com/maps?q=Jl.+Jenderal+Sudirman%2C+Jakarta+Selatan%2C+DKI+Jakarta&z=15&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps Location"
                    ></iframe>
                </motion.div>

            </div>
        </section>
    );
}

