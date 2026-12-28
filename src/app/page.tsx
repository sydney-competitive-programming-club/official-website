import Link from "next/link";
import { AiOutlineDiscord, AiOutlineInstagram, AiOutlineBarChart } from "react-icons/ai";
import { CgGym } from "react-icons/cg";
import Header from "@/app/components/Header";
import { createClient } from "@/lib/supabase/server";
import s from "./home.module.css";

const CODE = [
  "#include <bits/stdc++.h>",
  "using namespace std;",
  "",
  "int main() {",
  "    string you = \"curious\";",
  "    while (you != \"unstoppable\") {",
  "        you = solve_with_friends(you);",
  "    }",
  "}",
];
const TOPICS = ["Data structures", "Graphs", "Dynamic programming", "Geometry", "Greedy", "Number theory", "ICPC", "Interview prep"];
const STEPS = [
  ["01", "Show up", "Come along on Tuesday. All levels are welcome, and newcomers are paired with a pod."],
  ["02", "Solve", "Work through curated sets and weekly Codeforces Gym contests, with people who get it."],
  ["03", "Climb", "Earn points, track your progress and chase the top of the semester leaderboard."],
];
const ACTIONS = [
  { href: "https://discord.gg/uhZbmVcpS7", label: "Join the Discord", Icon: AiOutlineDiscord },
  { href: "https://www.instagram.com/scpc_usyd", label: "Follow on Instagram", Icon: AiOutlineInstagram },
  { href: "/resources", label: "Explore Practice Resources", Icon: CgGym },
  { href: "https://codeforces.com/", label: "Compete on Codeforces", Icon: AiOutlineBarChart },
];

export default async function Home() {
  const supabase = await createClient();
  const { data: next } = await supabase.from("events").select("title,starts_at,location")
    .gte("starts_at", new Date().toISOString()).order("starts_at").limit(1).maybeSingle();

  return (
    <>
      <Header />
      <div className={s.page}>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-20">
        <div className={s.hero}>
          <div className={`flex flex-col items-start gap-6 ${s.rise}`}>
            <img src="/assets/scpc_logo_name.png" alt="Sydney Competitive Programming Club" width={320} height={320} className="h-auto w-64" />
            <h1 className={`page-title ${s.headline}`}>Solve harder problems with people who get it.</h1>
            <p className="max-w-xl text-lg text-neutral-300">Weekly sessions, curated practice sets, and a supportive crew at the University of Sydney who love cracking problems together. Jump in for interview prep, contest reps, or just to get better at building things fast.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/login?mode=signup" className={`btn cut ${s.lift}`}>Join the club</Link>
              <Link href="/about" className="border border-(--orange) px-6 py-3 hover:bg-neutral-900">Learn more about us</Link>
            </div>
            <p className="text-(--amber)">Weekly Tuesday · J12 SIT Lecture Room 123 · Open to everyone</p>
          </div>
          <div className={s.stage} aria-hidden="true">
            <div className={`cut ${s.editor}`}>
              <div className="border-b border-[#ff7a1a55] px-5 py-3 text-sm">you.cpp</div>
              <pre className={s.code}>{CODE.map((line, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{line || " "}</span>)}</pre>
              <div className={`display px-5 py-3 text-2xl ${s.verdict}`}>Accepted ✓</div>
            </div>
          </div>
        </div>

        <div className={s.ticker} aria-hidden="true">
          <div className={`display ${s.track}`}>{[...TOPICS, ...TOPICS].map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>

        <section>
          <h2 className="section-title">How it works</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            {STEPS.map(([n, title, text]) => (
              <li key={n} className={`card cut ${s.lift}`}><div className="cut">
                <p className="display text-6xl text-(--orange)">{n}</p>
                <h3 className="my-2 text-2xl">{title}</h3>
                <p>{text}</p>
              </div></li>
            ))}
          </ol>
        </section>

        {next && (
          <Link href="/events" className={`card hot cut ${s.lift}`}><div className="cut">
            <p className="font-semibold">Next up</p>
            <p className="display text-4xl">{next.title}</p>
            <p>{new Date(next.starts_at).toLocaleString("en-AU", { timeZone: "Australia/Sydney", dateStyle: "full", timeStyle: "short" })}{next.location && ` · ${next.location}`}</p>
          </div></Link>
        )}

        <section className="text-center">
          <h2 className="page-title text-[3rem]">Your next AC starts here.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIONS.map(({ href, label, Icon }) => (
              <Link key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} className={`card cut ${s.lift}`}>
                <div className="cut flex flex-col items-center gap-3"><Icon className="size-9 text-(--orange)" />{label}</div>
              </Link>
            ))}
          </div>
          <p className="mt-6"><Link href="/login" className="text-(--amber) underline">Already a member? Log in</Link></p>
        </section>
      </main>
      </div>
    </>
  );
}
