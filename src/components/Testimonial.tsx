import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
    {
        id: 1,
        name: "Eleanor Richards",
        country: "United Kingdom",
        text: "An absolute culinary masterpiece. The way they blend traditional Indonesian spices with modern fine dining presentation is simply breathtaking. A must-visit when in town.",
        avatar: "https://i.pravatar.cc/150?u=eleanor"
    },
    {
        id: 2,
        name: "Kenji Sato",
        country: "Japan",
        text: "The harmony of flavors in their signature Tumpeng is incredible. The elegant atmosphere and impeccable service made our anniversary dinner truly unforgettable.",
        avatar: "https://i.pravatar.cc/150?u=kenji"
    },
    {
        id: 3,
        name: "Sarah Wijaya",
        country: "Indonesia",
        text: "Bringing Indonesian cuisine to a world-class level. Quite proud to see local dishes presented so luxuriously without losing their authentic flavors.",
        avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        id: 4,
        name: "Marco Bellini",
        country: "Italy",
        text: "As a chef myself, I am deeply impressed by the precision and authenticity of every dish. The rendang here rivals anything I have tasted across Southeast Asia.",
        avatar: "https://i.pravatar.cc/150?u=marco"
    },
    {
        id: 5,
        name: "Amara Diallo",
        country: "France",
        text: "The ambiance transports you to another world. Every detail—from the decor to the aroma of the kitchen—tells a story. An unforgettable experience from start to finish.",
        avatar: "https://i.pravatar.cc/150?u=amara"
    },
];

// Duplikat untuk seamless looping
const doubled = [...testimonials, ...testimonials];

export default function Testimonial() {
    return (
        <section id="testimoni" className="py-24 bg-[#0d2a1b] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 blur-[100px]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 mb-16">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center gap-3 mb-4">
                        <div className="h-[1px] w-8 bg-brand-gold"></div>
                        <span className="text-brand-gold font-sans uppercase tracking-widest text-sm font-semibold">Testimonials</span>
                        <div className="h-[1px] w-8 bg-brand-gold"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-brand-cream">What Our Guests Say</h2>
                </div>
            </div>

            {/* Marquee container */}
            <div className="relative w-full overflow-hidden">
                {/* Fade edge kiri */}
                <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0d2a1b] to-transparent z-10 pointer-events-none" />
                {/* Fade edge kanan */}
                <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0d2a1b] to-transparent z-10 pointer-events-none" />

                {/* Track bergerak */}
                <div className="flex gap-6 animate-marquee w-max mt-8 pb-6">
                    {doubled.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="bg-brand-green opacity-70 hover:opacity-100 transition-opacity duration-300 p-8 rounded-2xl border border-brand-cream/10 relative w-[360px] shrink-0"
                        >
                            {/* Icon quote */}
                            <div className="absolute -top-6 left-8 bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                                <Quote size={20} className="text-brand-green fill-brand-green" />
                            </div>

                            {/* Rating */}
                            <div className="flex gap-1 mb-6 mt-4 opacity-50">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
                                ))}
                            </div>

                            {/* Teks ulasan */}
                            <p className="text-brand-cream/80 font-sans italic mb-8 leading-relaxed min-h-[100px]">
                                &quot;{item.text}&quot;
                            </p>

                            {/* Profil */}
                            <div className="flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold shrink-0">
                                    <Image src={item.avatar} alt={item.name} fill className="object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-brand-cream font-semibold text-lg">{item.name}</h4>
                                    <p className="text-brand-gold text-xs font-sans uppercase tracking-wider">{item.country}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

