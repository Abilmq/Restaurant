'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

type MenuItem = {
    id: number;
    name: string;
    desc: string;
    longDesc: string;
    price: string;
    image: string;
    tags: string[];
    serving: string;
};

const menuItems: MenuItem[] = [
    {
        id: 1,
        name: "WAGYU SATE LILIT",
        desc: "Premium wagyu beef minced with Balinese spices, wrapped on lemongrass stalks, grilled to perfection.",
        longDesc: "Our pride and joy: fresh premium wagyu minced with authentic Balinese aromatics — lemongrass, candlenut, ginger, and red chili — then wrapped around fresh lemongrass stalks before being grilled over charcoal. The result is a perfect harmony of premium wagyu richness and the fragrant aroma of Indonesian spices.",
        price: "$42",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
        tags: ["Grilled", "Signature", "Beef"],
        serving: "2–3 portions"
    },
    {
        id: 2,
        name: "TRUFFLE AYAM BETUTU",
        desc: "Oven-roasted whole young chicken stuffed with Balinese spices and a hint of black truffle.",
        longDesc: "Selected young free-range chicken fully stuffed with 'base genep' — a signature Balinese 11-spice paste — wrapped in banana leaves, and slow-roasted for 4 hours. Slices of black truffle are tucked beneath the skin, imparting a luxurious, earthy aroma to every bite.",
        price: "$55",
        image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=800&auto=format&fit=crop",
        tags: ["Slow-Roasted", "Signature", "Truffle"],
        serving: "2–4 portions"
    },
    {
        id: 3,
        name: "SMOKED BEBEK TIMBUNGAN",
        desc: "Traditional Balinese smoked duck cooked inside bamboo for 8 hours, incredibly tender.",
        longDesc: "Bebek timbungan is a Balinese culinary heritage that we have revived. Selected duck is marinated overnight with spices, placed inside fresh bamboo, and smoked over coals for 8 hours. The result is incredibly tender, juicy meat with a distinct natural bamboo aroma.",
        price: "$52",
        image: "https://images.unsplash.com/photo-1502301103665-0b95cc738daf?q=80&w=800&auto=format&fit=crop",
        tags: ["Smoked", "Heritage", "Duck"],
        serving: "2–3 portions"
    },
    {
        id: 4,
        name: "BARRAMUNDI PESMOL",
        desc: "Pan-seared pristine Barramundi fillet glazed with Sundanese sweet and sour yellow spice paste.",
        longDesc: "Fresh Barramundi from Indonesian waters, seared perfectly to a golden crisp. Served with Sundanese pesmol sauce — a unique blend of shallots, turmeric, tamarind, and candlenut that creates a palate-pleasing sweet, sour, and savory flavor profile.",
        price: "$45",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop",
        tags: ["Pan-Seared", "Seafood", "Sundanese"],
        serving: "1–2 portions"
    },
    // Tambahan menu agar tombol View Full Menu berfungsi menampilkan sisa array
    {
        id: 5,
        name: "NASI TUMPENG WARISAN",
        desc: "Grand heritage sharing platter featuring yellow coconut rice and 7 authentic side dishes.",
        longDesc: "A majestic Indonesian feast designed for celebrations or sharing. Pandan and coconut milk-infused yellow rice is surrounded by seven traditional, flavor-rich side dishes ranging from shredded 'pelalah' chicken and vegetable 'urap', to authentic royal 'matah' sambal.",
        price: "$88",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
        tags: ["Sharing", "Heritage", "Rice"],
        serving: "4–6 portions"
    },
    {
        id: 6,
        name: "RENDANG WAGYU PERANAKAN",
        desc: "Rich and complex dry curry of slow-cooked wagyu beef, infused with toasted coconut.",
        longDesc: "A traditional slow-cooked rendang simmered over a wood fire for hours. We combine melt-in-your-mouth Wagyu cuts with Minang rendang spices, rich caramelized coconut milk, and toasted coconut (kerisik), resulting in its eternal dark hue and extraordinarily tender texture.",
        price: "$60",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
        tags: ["Slow-Cooked", "Premium", "Beef"],
        serving: "2–3 portions"
    },
    {
        id: 7,
        name: "SAMBAL UDANG BAKAR",
        desc: "Char-grilled tiger prawns coated in our signature fiery sweet chili and lime leaf sambal.",
        longDesc: "Fresh, giant ocean tiger prawns, peeled leaving only the tail, and grilled over coconut charcoal. The true delight lies in our chef's secret sweet-and-spicy grilled sambal glaze, generously sprinkled with fresh kaffir lime leaves.",
        price: "$48",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop", // Grilled prawns
        tags: ["Grilled", "Seafood", "Spicy"],
        serving: "1–2 portions"
    },
    {
        id: 8,
        name: "SOP BUNTUT KENCANA",
        desc: "Double-boiled clear oxtail soup served with potatoes, carrots, and emping crackers.",
        longDesc: "Sop buntut ala Jakarta yang melalui proses perebusan ganda perlahan (double-boiled), menghasilkan kaldu bening yang kaya kaldu daging namun tidak berminyak. Potongan buntut yang sangat empuk disajikan taburan bawang goreng brebes dan kerupuk emping.",
        price: "$40",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop", // Placeholder
        tags: ["Comfort Food", "Soup", "Beef"],
        serving: "1–2 porsi"
    }
];

export default function Menu() {
    const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
    const [showAllMenu, setShowAllMenu] = useState(false);

    const closeModal = () => setSelectedItemIndex(null);

    const prevItem = () => {
        setSelectedItemIndex((prev) =>
            prev !== null ? (prev - 1 + displayedMenu.length) % displayedMenu.length : null
        );
    };

    const nextItem = () => {
        setSelectedItemIndex((prev) =>
            prev !== null ? (prev + 1) % displayedMenu.length : null
        );
    };

    // Saat menggeser, kita merujuk pada `displayedMenu` agar Next/Prev tidak keluar batas dari array yg sedang di-render
    const displayedMenu = showAllMenu ? menuItems : menuItems.slice(0, 4);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedItemIndex === null) return;
            if (e.key === 'ArrowLeft') prevItem();
            if (e.key === 'ArrowRight') nextItem();
            if (e.key === 'Escape') closeModal();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedItemIndex, showAllMenu]);

    const selectedItem = selectedItemIndex !== null ? displayedMenu[selectedItemIndex] : null;

    return (
        <>
            <section id="menu" className="py-24 bg-brand-green/95 relative border-y border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center justify-center gap-3 mb-4">
                            <div className="h-[1px] w-8 bg-brand-gold"></div>
                            <span className="text-brand-gold font-sans uppercase tracking-widest text-sm font-semibold">Signature Menu</span>
                            <div className="h-[1px] w-8 bg-brand-gold"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-cream">A Culinary Journey</h2>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-4 gap-8"
                        variants={containerVariants} // Ini tetap untuk masuk awal
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {displayedMenu.map((item, index) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedItemIndex(index)}
                                className="group relative bg-[#133023] rounded-sm overflow-hidden border border-brand-cream/5 hover:border-brand-gold/50 transition-colors duration-500 shadow-xl cursor-pointer"
                            >
                                {/* Image Container */}
                                <div className="relative h-72 w-full overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#133023] via-transparent to-transparent opacity-90"></div>
                                    <div className="absolute inset-0 bg-brand-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                                        <span className="text-brand-gold text-xs font-sans uppercase tracking-widest border border-brand-gold/50 px-4 py-1 rounded-full backdrop-blur-sm">
                                            View Details
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative p-8 text-center -mt-12">
                                    <div className="bg-brand-green border border-brand-gold text-brand-gold w-fit mx-auto px-4 py-1 rounded-full text-sm font-serif italic mb-4">
                                        {item.price}
                                    </div>
                                    <h3 className="text-2xl font-serif text-brand-cream font-bold mb-3 tracking-wide">{item.name}</h3>
                                    <div className="h-[1px] w-12 bg-brand-gold/30 mx-auto mb-4"></div>
                                    <p className="text-brand-cream/70 text-sm leading-relaxed font-sans">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-center mt-16"
                    >
                        <button
                            onClick={() => setShowAllMenu(!showAllMenu)}
                            className="inline-block px-8 py-3 border border-brand-gold bg-transparent text-brand-gold hover:bg-brand-gold hover:text-brand-green uppercase tracking-widest text-xs font-bold transition-all duration-300"
                        >
                            {showAllMenu ? "View Less" : "View Full Menu"}
                        </button>
                    </motion.div>
                </div>

                {/* Background Decor */}
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
            </section>

            {/* === MODAL POPUP === */}
            <AnimatePresence>
                {selectedItem && selectedItemIndex !== null && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeModal}
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

                        {/* Navigation Arrows */}
                        <button
                            onClick={(e) => { e.stopPropagation(); prevItem(); }}
                            className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors hidden md:flex"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <button
                            onClick={(e) => { e.stopPropagation(); nextItem(); }}
                            className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors hidden md:flex"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Modal card */}
                        <motion.div
                            key={selectedItemIndex} // This creates a new element when index changes so it animates
                            className="relative bg-[#0d2a1b] border border-brand-gold/30 rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl"
                            initial={{ scale: 0.85, opacity: 0, x: 20 }}
                            animate={{ scale: 1, opacity: 1, x: 0 }}
                            exit={{ scale: 0.85, opacity: 0, x: -20 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Tombol tutup */}
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-green transition-all duration-200"
                            >
                                <X size={18} />
                            </button>

                            {/* Mobile Navigation Arrows */}
                            <button
                                onClick={(e) => { e.stopPropagation(); prevItem(); }}
                                className="md:hidden absolute top-1/2 -translate-y-1/2 left-2 z-10 w-8 h-8 rounded-full bg-black/60 border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-green transition-all"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); nextItem(); }}
                                className="md:hidden absolute top-1/2 -translate-y-1/2 right-2 z-10 w-8 h-8 rounded-full bg-black/60 border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-green transition-all"
                            >
                                <ChevronRight size={16} />
                            </button>

                            {/* Gambar atas */}
                            <div className="relative h-64 w-full">
                                <Image
                                    src={selectedItem.image}
                                    alt={selectedItem.name}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a1b] via-[#0d2a1b]/30 to-transparent" />
                            </div>

                            {/* Konten detail */}
                            <div className="p-8 -mt-10 relative">
                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {selectedItem.tags.map(tag => (
                                        <span key={tag} className="text-xs font-sans uppercase tracking-widest px-3 py-1 rounded-full border border-brand-gold/40 text-brand-gold/80">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Nama & Harga */}
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <h3 className="text-2xl md:text-3xl font-serif text-brand-cream leading-tight">{selectedItem.name}</h3>
                                    <span className="text-brand-gold font-serif text-2xl italic shrink-0">{selectedItem.price}</span>
                                </div>

                                {/* Divider */}
                                <div className="h-[1px] w-full bg-brand-gold/20 mb-5" />

                                {/* Deskripsi panjang */}
                                <p className="text-brand-cream/80 font-sans leading-relaxed text-sm mb-6 min-h-[80px]">
                                    {selectedItem.longDesc}
                                </p>

                                {/* Info & CTA */}
                                <div className="flex items-center justify-between flex-wrap gap-4">
                                    <div className="flex items-center gap-2 text-brand-cream/50 text-sm font-sans">
                                        <Star size={14} className="text-brand-gold fill-brand-gold" />
                                        <Star size={14} className="text-brand-gold fill-brand-gold" />
                                        <Star size={14} className="text-brand-gold fill-brand-gold" />
                                        <Star size={14} className="text-brand-gold fill-brand-gold" />
                                        <Star size={14} className="text-brand-gold fill-brand-gold" />
                                        <span className="ml-1">Chef&apos;s Recommendation · {selectedItem.serving}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-brand-cream/40 text-xs font-sans">
                                            {selectedItemIndex + 1} / {displayedMenu.length}
                                        </div>
                                        <Link
                                            href="#reservasi"
                                            onClick={closeModal}
                                            className="px-6 py-2 bg-brand-gold text-brand-green text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-gold/90 transition-colors duration-200"
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
