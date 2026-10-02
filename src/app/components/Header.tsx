// import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_ITEMS = [
    { id: 0, label: 'Home', to: '/' },
    { id: 1, label: 'About', to: '/about' },
    { id: 2, label: 'Events', to: '/events' },
    { id: 3, label: 'Resources', to: '/resources' },
    { id: 4, label: 'Gym', to: '/gym' },
];

export default function Header() {

    // const [isMobileOpen, setIsMobileOpen] = useState(false);
    //
    // useEffect(() => {
    //     if (typeof window === 'undefined') return;
    //
    //     const mediaQuery = window.matchMedia('(min-width: 768px)');
    //     const handleChange = (event: MediaQueryListEvent) => {
    //         if (event.matches) {
    //             setIsMobileOpen(false);
    //         }
    //     };
    //
    //     if (mediaQeury.matches) {
    //         setIsMobileOpen(false);
    //     }
    //
    //     if (mediaQuery.addEventListener) {
    //         mediaQuery.addEventListener('change', handleChange);
    //     }
    //     else {
    //         mediaQuery.addListener(handleChange);
    //     }
    //
    //     return () => {
    //         if (mediaQuery.removeEventListern) {
    //             mediaQuery.removeEventListener('change', handleChange);
    //         }
    //         else {
    //             mediaQuery.removeListener(handleChange);
    //         }
    //     };
    // }, []);
    //
    // useEffect(() => {
    //     if (typeof document === 'undefined') return;
    //
    //     const originalOverflow = document.body.style.overflow;
    //
    //     if (isMobileOpen) {
    //         document.body.style.overflow = 'hidden';
    //     }
    //     else {
    //         document.body.style.overflow = originalOverflow;
    //     }
    //
    //     return () => {
    //         document.body.style.overflow = originalOverflow;
    //     };
    // }, [isMobileOpen]);
    //

    return (
        <>
            <header>
                <nav className="flex flex-row gap-2">
                    {NAV_ITEMS.map((item) => (
                        <Link key={item.id} href={item.to} className="" >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </header>
        </>
    );
}
