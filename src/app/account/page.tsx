import { redirect } from "next/navigation";
import Header from "@/app/components/Header";
import { createClient } from "@/lib/supabase/server";
import AccountForm from "./account-form";

type Result = { rank: number; solved: number; hardest: number | null; contests: { name: string; held_on: string } };

const MESSAGES: Record<string, string> = {
  saved: "Your details are saved.",
  handle: "A Codeforces handle is 3 to 24 letters, numbers, dots, dashes or underscores.",
  taken: "Another account already uses that Codeforces handle. Contact an exec if it’s yours.",
  failed: "Your details weren’t saved. Please try again.",
};

export default async function Account({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect("/login");
  const { message } = await searchParams;

  const { data: member, error } = await supabase.from("members").select().eq("id", auth.claims.sub).single();
    const { data: claimsData } = await supabase.auth.getClaims();


  if (error) console.error(error.message);
  const { data } = member?.cf_handle
    ? await supabase.from("results").select("rank,solved,hardest,contests(name,held_on)").eq("cf_handle", member.cf_handle)
    : { data: [] };
  const results = ((data ?? []) as unknown as Result[]).sort((a, b) => b.contests.held_on.localeCompare(a.contests.held_on));

  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" });
  const start = `${today.slice(0, 4)}-${today.slice(5, 7) < "07" ? "01" : "07"}-01`;
  const semester = results.filter((r) => r.contests.held_on >= start);
  const hardest = Math.max(0, ...results.map((r) => r.hardest ?? 0));
  const stats = [
    ["Problems solved", results.reduce((n, r) => n + r.solved, 0), "All weekly contests"],
    ["Weekly contests joined", semester.length, "This semester"],
    ["Best rank", semester.length ? Math.min(...semester.map((r) => r.rank)) : "–", "This semester"],
    ["Highest rated problem", hardest || "–", "All time"],
  ];

  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-14">
        <div>
          <h1 className="page-title">Your dashboard</h1>
          <p className="mt-3 break-all text-lg text-neutral-300">
          {
          // {member?.name || String(auth.claims.email)}{member?.cf_handle && `, ${member.cf_handle}`}
          }
          {claimsData?.claims.user_metadata?.name || String(auth.claims.email)}
          </p>

        </div>
        {message && MESSAGES[message] && <p role="status" className="border-l-4 border-(--orange) bg-neutral-900 p-4">{MESSAGES[message]}</p>}
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([label, value, note]) => (
            <div key={label} className="card cut"><div className="cut">
              <dt className="font-semibold">{label}</dt>
              <dd className="display my-2 text-6xl text-(--amber)">{value}</dd>
              <dd className="text-sm text-neutral-300">{note}</dd>
            </div></div>
          ))}
        </dl>
        {!member?.cf_handle && <p>Add your Codeforces handle below to see your contest stats.</p>}
        {results.length > 0 && (
          <section>
            <h2 className="section-title">Recent contests</h2>
            <div className="overflow-x-auto">
              <table className="ranks">
                <thead><tr><th>Date</th><th>Contest</th><th>Rank</th><th>Solved</th></tr></thead>
                <tbody>
                  {results.slice(0, 8).map((r) => (
                    <tr key={`${r.contests.held_on}-${r.contests.name}`}><td>{r.contests.held_on}</td><td>{r.contests.name}</td><td>{r.rank}</td><td>{r.solved}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <section>
          <h2 className="section-title">Your details</h2>
          {member ? <AccountForm member={member} /> : <p role="alert">Your profile couldn’t be loaded. Please refresh.</p>}
        </section>
        <form action="/auth/signout" method="post"><button className="cursor-pointer border border-(--orange) bg-black px-6 py-3">Sign out</button></form>
      </main>
    </>
  );
}
