'use client';

import { useEffect } from 'react';

export default function ScrollToTop() {
    useEffect(() => {
        // Reset scroll ke paling atas (section #beranda) setiap kali halaman di-load/refresh
        window.history.scrollRestoration = 'manual';
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);

    return null;
}
