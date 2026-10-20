import { ReactNode } from 'react';
import Image from 'next/image';
import about_us from "$/assets/about.png";

type DocSection = {
    heading: string;
    blocks: ReactNode[];
};

export default function About() {
  const sections: DocSection[] = [
    {
      heading: 'What do we work on?',
      blocks: [
        'Each training block mixes Codeforces ladders, LeetCode sets, AtCoder tasks, and in-house write-ups. We rotate themes (data structures, graph theory, DP, geometry) so there is always a clear focus.',
        'Sessions alternate between guided walkthroughs, paired problem solving, and contest simulations. If you enjoy learning by doing, you will feel at home here.'
      ]
    },
    {
      heading: 'How we stay organised',
      blocks: [
        <>Announcements live on <a href="https://www.instagram.com/scpc_usyd/" target="_blank" rel="noopener noreferrer" className="text-orange-300 transition hover:text-orange-200">Instagram</a> — follow us to know when the next session kicks off.</>,
        <>Prefer chat? The <a href="https://discord.gg/uhZbmVcpS7" target="_blank" rel="noopener noreferrer" className="text-orange-300 transition hover:text-orange-200">Discord</a> announcements channel mirrors the schedule, and we keep dedicated threads for accountability, editorials, and help.</>
      ]
    },
    {
      heading: 'Why ICPC and SPAR?',
      blocks: [
        <>The <strong>ICPC</strong> circuit is the gold standard for collegiate problem solving. Learn more about our region: <a href="https://sppcontests.org/south-pacific-icpc/" target="_blank" rel="noopener noreferrer" className="text-orange-300 transition hover:text-orange-200">ICPC South Pacific</a>.</>,
        <>We qualify through <strong>SPAR</strong>. See expectations and past problems at <a href="https://sppcontests.org/about/" target="_blank" rel="noopener noreferrer" className="text-orange-300 transition hover:text-orange-200">sppcontests.org</a>. We structure our Gym sets to mirror their pacing so everyone feels ready by contest day.</>,
        'New to competitive programming? We pair newcomers with a pod so you can ramp up without pressure.'
      ]
    }
  ];

    return (
        <>
            <div className="flex flex-col gap-10 md:p-10 lg:p-20 xl:px-40 justify-center m-auto">
                <div className="flex flex-col md:flex-row m-auto">
                    <img
                        src="./assets/about.png"
                        alt="Logo with about"
                        width={500}
                        height={500}
                        className="md:w-100 md:h-100"
                        loading="eager"
                    />
                    <div className="flex flex-col gap-3 p-2 max-w-160 m-auto">
                        <h1 className="text-[28px] font-semibold">Sydney Competitive Programming Club</h1>
                        <p>
                            We&apos;re a student-led crew at the University of Sydney who think algorithms are more fun with friends. Founded in 2024, we grew out of late-night library sessions where we realised competitive programming is easier—and a lot more enjoyable—when you have a squad solving alongside you.
                        </p>
                        <p>
                            We aim to keep things welcoming for every skill level: whether you&apos;re chasing your first AC or preparing for ICPC World Finals, you&apos;ll find peers, guidance, and plenty of chances to practice together.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-6 lg:m-10">
                    {sections.map(({ heading, blocks }, idx) => (
                        <article key={idx}>
                            <h2 className="text-[24px] my-2">{heading}</h2>
                            <div className="flex flex-col gap-3 max-w-260">
                                {blocks.map((content, index) => (
                                    <p key={index}>{content}</p>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </>
    );
}
