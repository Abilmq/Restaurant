import Link from 'next/link';
import { Utensils, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#0b1f14] pt-20 pb-10 border-t border-brand-green">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-[#0b1f14]">
                                <Utensils size={20} />
                            </div>
                            <span className="font-serif text-3xl font-bold tracking-wider text-brand-gold">Warisan Bumi</span>
                        </div>
                        <p className="text-brand-cream/60 font-sans leading-relaxed max-w-sm mb-8">
                            Authentic heritage in every bite. Bringing the finest Indonesian culinary experience to the world table.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:text-brand-green transition-all duration-300">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:text-brand-green transition-all duration-300">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:text-brand-green transition-all duration-300">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-sans font-bold text-brand-cream uppercase tracking-widest mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-brand-cream/60 font-sans">
                            <li><Link href="#beranda" className="hover:text-brand-gold transition-colors">Home</Link></li>
                            <li><Link href="#tentang-kami" className="hover:text-brand-gold transition-colors">Our Story</Link></li>
                            <li><Link href="#menu" className="hover:text-brand-gold transition-colors">Menu</Link></li>
                            <li><Link href="#galeri" className="hover:text-brand-gold transition-colors">Gallery</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-sans font-bold text-brand-cream uppercase tracking-widest mb-6">Support</h4>
                        <ul className="space-y-4 text-brand-cream/60 font-sans">
                            <li><Link href="#reservasi" className="hover:text-brand-gold transition-colors">Reservation</Link></li>
                            <li><Link href="#kontak" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-brand-gold transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-brand-green/30 pt-8 flex flex-col md:flex-row items-center justify-between">
                    <p className="text-brand-cream/40 font-sans text-sm">
                        &copy; {new Date().getFullYear()} Warisan Bumi Restaurant. All rights reserved.
                    </p>
                    <p className="text-brand-cream/40 font-sans text-sm mt-4 md:mt-0">
                        Designed with <span className="text-brand-gold">♥</span> in Indonesia
                    </p>
                </div>
            </div>
        </footer>
    );
}
