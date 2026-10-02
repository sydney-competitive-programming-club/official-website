import Link from "next/link";
import Image from 'next/image';
import type { ReactNode } from "react";
import { AiOutlineDiscord, AiOutlineBarChart, AiOutlineInstagram } from "react-icons/ai";
import { CgGym } from "react-icons/cg";
import logo from "$/assets/scpc_logo_name.png";

export default async function Home() {
    return (
        <>
            <div className="p-12 flex flex-col gap-4">
                <div className="">
                    <Image
                        src={logo}
                        alt="Logo with name (orange)"
                        width={500}
                        height={500}
                    />
                </div>
                <h1 className="text-[30px] text-center">
                    Solve harder problems with people who get it.
                </h1>
                <p className="text-center">
                    Weekly sessions, curated practice sets, and a supportive crew at the University of Sydney who love cracking problems together.
                    Jump in for interview prep, contest reps, or just to get better at building things fast.
                </p>
                <div className="flex flex-col gap-3">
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
                <div className="flex flex-col gap-3">
                    <div className="border border-black rounded-lg p-3 hover:bg-blue-50">
                        <Link href="/about">
                            <p className="text-center">Learn more about us!</p>
                        </Link>
                    </div>
                    <div className="border border-black rounded-lg p-3 hover:bg-blue-50">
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
            className="border border-black rounded-lg p-3 flex flex-row gap-3 justify-center hover:bg-blue-50"
        >
            {icon}
            <p className="">{label}</p>
        </Link>
    );
}
