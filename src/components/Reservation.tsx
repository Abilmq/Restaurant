"use client";

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

type MenuItem = {
    id: number;
    name: string;
    desc: string;
    price: string;
    image: string;
};

const menuOptions: MenuItem[] = [
    {
        id: 1,
        name: "Wagyu Sate Lilit",
        desc: "Premium wagyu · Grilled",
        price: "$42",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Truffle Ayam Betutu",
        desc: "Slow-roasted · Truffle",
        price: "$55",
        image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Smoked Bebek Timbungan",
        desc: "8-hour bamboo smoked",
        price: "$52",
        image: "https://images.unsplash.com/photo-1502301103665-0b95cc738daf?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Barramundi Pesmol",
        desc: "Pan-seared · Sundanese",
        price: "$45",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Nasi Tumpeng Warisan",
        desc: "Heritage sharing platter",
        price: "$88",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Rendang Wagyu Peranakan",
        desc: "Slow-cooked · Rich spice",
        price: "$60",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop"
    },
];

export default function Reservation() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [menuQty, setMenuQty] = useState<Record<number, number>>({});

    const increase = (id: number) =>
        setMenuQty(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    const decrease = (id: number) =>
        setMenuQty(prev => {
            const next = { ...prev };
            if ((next[id] ?? 0) <= 1) delete next[id];
            else next[id]--;
            return next;
        });

    const totalItems = Object.values(menuQty).reduce((a, b) => a + b, 0);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setMessage("Your reservation has been successfully submitted! We will contact you shortly.");
            setLoading(false);
            setMenuQty({});
            (e.target as HTMLFormElement).reset();
        }, 1500);
    };

    return (
        <section id="reservasi" className="py-24 bg-brand-green relative">
            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="bg-[#184F3B] p-8 md:p-12 rounded-[40px] shadow-2xl border border-brand-gold/20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-gold mb-4">Book Your Table</h2>
                        <p className="text-brand-cream/80 font-sans max-w-lg mx-auto">
                            Reserve your spot for an unforgettable dining experience. For parties larger than 8, please contact us directly.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* --- Form fields --- */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Full Name</label>
                                <input required type="text" className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors" placeholder="e.g. John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Email Address</label>
                                <input required type="email" className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors" placeholder="johndoe@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Phone Number</label>
                                <input required type="tel" className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors" placeholder="+62 812 3456 7890" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Number of Guests</label>
                                <select required className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors appearance-none">
                                    <option value="1" className="bg-brand-green">1 Person</option>
                                    <option value="2" className="bg-brand-green">2 People</option>
                                    <option value="3" className="bg-brand-green">3 People</option>
                                    <option value="4" className="bg-brand-green">4 People</option>
                                    <option value="5+" className="bg-brand-green">5+ People</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Date</label>
                                <input required type="date" className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-brand-cream text-sm font-sans tracking-wide">Time</label>
                                <input required type="time" className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors" />
                            </div>
                        </div>

                        {/* --- Pilih Menu --- */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="h-[1px] flex-1 bg-brand-cream/10" />
                                <label className="text-brand-gold text-sm font-sans uppercase tracking-widest font-semibold shrink-0">
                                    Pre-Select Menu <span className="text-brand-cream/40 normal-case tracking-normal">(optional)</span>
                                </label>
                                <div className="h-[1px] flex-1 bg-brand-cream/10" />
                            </div>
                            <p className="text-brand-cream/50 text-xs font-sans text-center">
                                Choose the dishes you would like to enjoy — our team will prepare them in advance.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {menuOptions.map((item) => {
                                    const qty = menuQty[item.id] ?? 0;
                                    const selected = qty > 0;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`relative rounded-xl overflow-hidden group text-left transition-all duration-200 border-2 ${selected
                                                ? 'border-brand-gold shadow-[0_0_20px_rgba(222,199,99,0.3)]'
                                                : 'border-transparent hover:border-brand-cream/20'
                                                }`}
                                        >
                                            {/* Gambar */}
                                            <div className="relative h-28 w-full">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                            </div>

                                            {/* Info makanan */}
                                            <div className={`p-3 transition-colors duration-200 ${selected ? 'bg-brand-gold/15' : 'bg-white/5'}`}>
                                                <div className="relative inline-block w-full">
                                                    <p className="text-brand-cream text-xs font-bold uppercase tracking-wide truncate">{item.name}</p>
                                                    <span className={`block h-[1px] bg-brand-gold transition-all duration-300 ${selected ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                                                </div>
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className="text-brand-gold text-xs font-serif italic">{item.price}</span>

                                                    {/* Tombol +/- */}
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => decrease(item.id)}
                                                            disabled={!selected}
                                                            className="w-6 h-6 rounded-full border border-brand-cream/30 text-brand-cream text-sm flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                                                        >
                                                            −
                                                        </button>
                                                        <span className="text-brand-cream text-xs font-bold w-4 text-center">{qty}</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => increase(item.id)}
                                                            className="w-6 h-6 rounded-full border border-brand-cream/30 text-brand-cream text-sm flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Rangkuman pilihan */}
                            {totalItems > 0 && (
                                <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-xl px-4 py-3 text-sm font-sans text-brand-cream/80 space-y-1">
                                    <p>✅ <span className="text-brand-gold font-semibold">{totalItems} portions</span> from {Object.keys(menuQty).length} selected menu:</p>
                                    <ul className="pl-4 space-y-0.5">
                                        {menuOptions
                                            .filter(m => (menuQty[m.id] ?? 0) > 0)
                                            .map(m => (
                                                <li key={m.id} className="text-brand-cream/60 text-xs">
                                                    {m.name} <span className="text-brand-gold">× {menuQty[m.id]}</span>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* --- Special Requests --- */}
                        <div className="space-y-2">
                            <label className="text-brand-cream text-sm font-sans tracking-wide">Special Requests (Optional)</label>
                            <textarea className="w-full bg-transparent border-b border-brand-cream/30 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors resize-none" rows={3} placeholder="Dietary requirements, special occasion, etc." />
                        </div>

                        {message && (
                            <div className="bg-brand-gold/10 border border-brand-gold text-brand-gold px-4 py-3 rounded-md text-sm text-center">
                                {message}
                            </div>
                        )}

                        <div className="pt-4 text-center">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-brand-gold text-brand-green font-bold uppercase tracking-widest py-4 px-12 rounded-full hover:bg-white hover:-translate-y-1 transition-all duration-300 shadow-[0_10px_30px_rgba(222,199,99,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Processing...' : 'Reserve Table'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
