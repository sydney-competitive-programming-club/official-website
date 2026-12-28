"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [["Home", "/"], ["About", "/about"], ["Events", "/events"], ["Leaderboard", "/events/leaderboard"], ["Resources", "/resources"], ["Account", "/account"]];

export default function Header() {
  const path = usePathname();
  return (
    <header className="border-b border-(--orange)/40">
      <nav aria-label="Main" className="flex flex-wrap items-center gap-1 px-[5%] py-3">
        <Link href="/" className="mr-auto text-3xl text-(--orange) display">SCPC</Link>
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
            className="border-b-3 border-transparent px-3 py-2 hover:text-(--amber) aria-[current=page]:border-(--orange)">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
