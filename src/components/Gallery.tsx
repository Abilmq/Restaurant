'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

const galleryImages = [
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567521464027-f127ff144326?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
];

export default function Gallery() {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);

    const prev = () =>
        setLightboxIndex(i => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));

    const next = () =>
        setLightboxIndex(i => (i !== null ? (i + 1) % galleryImages.length : null));

    // Keyboard navigation
    const handleKey = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'Escape') closeLightbox();
    };

    return (
        <>
            <section id="galeri" className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center justify-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-brand-green"></div>
                            <span className="text-brand-green font-sans uppercase tracking-widest text-sm font-semibold">Gallery</span>
                            <div className="h-[1px] w-8 bg-brand-green"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-green">An Immersive Experience</h2>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {galleryImages.map((src, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className={`relative overflow-hidden group rounded-2xl shadow-md cursor-pointer ${index % 4 === 0 || index % 4 === 3 ? 'md:col-span-2 h-80' : 'h-80'
                                    }`}
                                onClick={() => openLightbox(index)}
                            >
                                <Image
                                    src={src}
                                    alt={`Gallery image ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-brand-green/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                                    <ZoomIn size={28} className="text-brand-gold" />
                                    <span className="text-brand-gold border border-brand-gold px-6 py-2 rounded-full font-serif italic tracking-wide text-sm">
                                        View Image
                                    </span>
                                </div>

                                {/* Nomor gambar */}
                                <div className="absolute bottom-3 right-4 text-brand-cream/40 text-xs font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {index + 1} / {galleryImages.length}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* === LIGHTBOX === */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeLightbox}
                        onKeyDown={handleKey}
                        tabIndex={0}
                    >
                        {/* Tombol tutup */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        {/* Counter */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm font-sans">
                            {lightboxIndex + 1} / {galleryImages.length}
                        </div>

                        {/* Tombol prev */}
                        <button
                            onClick={(e) => { e.stopPropagation(); prev(); }}
                            className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        {/* Gambar utama */}
                        <motion.div
                            key={lightboxIndex}
                            className="relative w-[90vw] max-w-4xl h-[75vh] rounded-xl overflow-hidden"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={galleryImages[lightboxIndex]}
                                alt={`Gallery image ${lightboxIndex + 1}`}
                                fill
                                className="object-contain"
                                priority
                            />
                        </motion.div>

                        {/* Tombol next */}
                        <button
                            onClick={(e) => { e.stopPropagation(); next(); }}
                            className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Thumbnail strip */}
                        <div
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {galleryImages.map((src, i) => (
                                <button
                                    key={i}
                                    onClick={() => setLightboxIndex(i)}
                                    className={`relative w-12 h-8 rounded overflow-hidden border-2 transition-all duration-200 ${i === lightboxIndex ? 'border-brand-gold scale-110' : 'border-white/20 opacity-50 hover:opacity-80'
                                        }`}
                                >
                                    <Image src={src} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
