'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Utensils, Home, LayoutList, Image as ImageIcon, MessageSquare, Map, Menu, X } from 'lucide-react';

const navLinks = [
    { href: '#beranda', label: 'Home', icon: Home },
    { href: '#menu', label: 'Menu', icon: LayoutList },
    { href: '#galeri', label: 'Gallery', icon: ImageIcon },
    { href: '#testimoni', label: 'Testimonial', icon: MessageSquare },
    { href: '#kontak', label: 'Contact & Location', icon: Map },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 top-0 left-0 bg-brand-green/95 backdrop-blur-md border-b border-brand-cream/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-green">
                        <Utensils size={20} />
                    </div>
                    <span className="font-serif text-2xl font-bold tracking-wider text-brand-cream">Warisan Bumi</span>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-brand-cream/80">
                    {navLinks.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className="hover:text-brand-gold transition-colors flex items-center gap-2"
                        >
                            <Icon size={14} className="text-brand-gold" />
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Opening Hours — desktop only */}
                <div className="hidden md:flex items-center">
                    <div className="border border-brand-gold bg-brand-gold/10 rounded-full px-5 py-2.5 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse shrink-0"></div>
                        <div className="leading-snug">
                            <p className="text-brand-gold text-xs font-bold tracking-wide">Mon – Sun&nbsp;&nbsp;11:00 AM – 10:00 PM</p>
                        </div>
                    </div>
                </div>

                {/* Hamburger — mobile only */}
                <button
                    className="md:hidden text-brand-cream hover:text-brand-gold transition-colors p-2"
                    onClick={() => setMobileOpen(prev => !prev)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    } bg-brand-green/98 border-t border-brand-cream/10`}
            >
                <div className="px-6 py-4 space-y-1">
                    {navLinks.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 py-3 px-4 rounded-xl text-brand-cream/80 hover:text-brand-gold hover:bg-brand-cream/5 transition-all duration-200 text-sm font-semibold uppercase tracking-widest"
                        >
                            <Icon size={16} className="text-brand-gold shrink-0" />
                            {label}
                        </Link>
                    ))}

                    {/* Opening Hours di mobile */}
                    <div className="mt-4 pt-4 border-t border-brand-cream/10">
                        <div className="flex items-center gap-3 px-4 py-2">
                            <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse shrink-0"></div>
                            <div className="leading-snug">
                                <p className="text-brand-gold text-xs font-bold tracking-wide">Mon – Sun&nbsp;&nbsp;11:00 AM – 10:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
