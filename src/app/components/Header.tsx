"use client";

import { useState, useEffect } from 'react';
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import Link from 'next/link';

const NAV_ITEMS = [
    { id: 0, label: 'Home', to: '/' },
    { id: 1, label: 'About', to: '/about' },
    { id: 2, label: 'Events', to: '/events' },
    { id: 3, label: 'Resources', to: '/resources' },
    { id: 4, label: 'Gym', to: '/gym' },
];

export function useIsMobile(MOBILE_BREAKPOINT = 768) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mql = window.matchMedia(`(maxwidth: ${MOBILE_BREAKPOINT - 1}px)`);

        const onChange = () => {
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        };

        mql.addEventListener("change", onChange);

        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);

        return () => {
            mql.removeEventListener("change", onChange);
        };
    }, [MOBILE_BREAKPOINT]);

    return !!isMobile;
}


export default function Header() {

    const isMobile = useIsMobile();
    const [openNavBar, setOpenNavBar] = useState(false);

    return (
        <>
            <header>
                {!isMobile ? (
                    <div className="flex justify-center p-5">
                        <nav className="fixed bg-white/80 flex flex-row border rounded-xl gap-9 px-9 py-2">
                            {NAV_ITEMS.map((item) => (
                                <Link key={item.id} href={item.to} className="hover:bg-blue-100 p-3 rounded-lg" >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                ) : (
                    <div className="absolute m-5 flex flex-col">
                        <div className="top-8 right-5 w-24 h-13 flex items-center justify-center fixed bg-white/80 flex-col border rounded-xl text-center">
                            Log Out
                        </div>
                        { openNavBar ? (
                            <nav className="top-25 right-5 fixed bg-white/80 flex flex-col border rounded-xl gap-5 py-2 text-center">
                                {NAV_ITEMS.map((item) => (
                                    <Link key={item.id} href={item.to} onClick={() => { setOpenNavBar(false); }} className="hover:bg-blue-100 p-2 m-1 rounded-lg" >
                                        {item.label}
                                    </Link>
                                ))}
                                <div className="flex justify-center" onClick={() => { setOpenNavBar(false); }}>
                                    <FiChevronUp className="h-8 w-8"/>
                                </div>
                            </nav>
                        ) : (
                            <div 
                                className="top-25 right-5 w-24 h-13 flex items-center justify-center fixed bg-white/80 border rounded-xl text-center" 
                                onClick={() => { setOpenNavBar(true); }}
                            >
                                <FiChevronDown className="h-8 w-8"/>
                            </div>
                        ) }
                    </div>
                )}
            </header>
        </>
    );
}
