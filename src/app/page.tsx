import Link from "next/link";
import Image from 'next/image';
import type { ReactNode } from "react";
import { AiOutlineDiscord, AiOutlineBarChart, AiOutlineInstagram } from "react-icons/ai";
import { CgGym } from "react-icons/cg";
// import logo from "./assets/scpc_logo_name.png";

export default async function Home() {
    return (
        <>
            <div className="p-12 py-20 md:p-20 lg:p-30 xl:p-40 flex flex-col gap-4">
                <div className="flex justify-center">
                    <img 
                        src="/assets/scpc_logo_name.png" 
                        alt="Logo with name (orange)"
                        width={700}
                        height={700}
                        loading="eager"
                    />
                </div>
                <h1 className="text-[30px] text-center">
                    Solve harder problems with people who get it.
                </h1>
                <div className="flex justify-center">
                    <p className="text-center xl:w-200">
                        Weekly sessions, curated practice sets, and a supportive crew at the University of Sydney who love cracking problems together.
                        Jump in for interview prep, contest reps, or just to get better at building things fast.
                    </p>
                </div>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 mx-auto">
                    <ActionLink
                        href="https://www.instagram.com/scpc_usyd"
                        label="Follow on Instagram"
                        icon={<AiOutlineInstagram className="h-5.5 w-5.5"/>}
                    />
                    <ActionLink
                        href="https://discord.gg/uhZbmVcpS7"
                        label="Join the Discord"
                        icon={<AiOutlineDiscord className="h-5.5 w-5.5"/>}
                    />
                    <ActionLink
                        href="/gym"
                        label="Explore Practice Gym"
                        icon={<CgGym className="h-5.5 w-5.5"/>}
                    />
                    <ActionLink
                        href="https://codeforces.com/"
                        label="Compete on Codeforces"
                        icon={<AiOutlineBarChart className="h-5.5 w-5.5"/>}
                    />
                </div>
                <p className="text-center">
                    Weekly Tuesday · J12 SIT Lecture Room 123 · Open to everyone
                </p>
                <div className="flex flex-col gap-3 justify-center items-center">
                    <div className="w-70 md:w-60 border border-black rounded-lg p-3 hover:bg-blue-50">
                        <Link href="/about">
                            <p className="text-center">Learn more about us!</p>
                        </Link>
                    </div>
                    <div className="w-70 md:w-60 border border-black rounded-lg p-3 hover:bg-blue-50">
                        <Link href="/login">
                            <p className="text-center">Login / Signup</p>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

function ActionLink({
    href,
    label,
    icon,
}: {
    href: string,
    label: string,
    icon: ReactNode,
}) {
    return (
        <Link
            href={href}
            target="_blank"
            className="border border-black rounded-lg max-w-100 p-3 flex flex-row gap-3 justify-center hover:bg-blue-50"
        >
            {icon}
            <p className="">{label}</p>
        </Link>
    );
}
