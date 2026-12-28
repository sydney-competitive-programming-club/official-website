import { createClient } from "@/lib/supabase/server";

type Row = { cf_handle: string; rank: number; solved: number };
type Total = { handle: string; points: number; contests: number };

const PODIUM = [10, 7, 5];
const points = (r: Row) => (r.solved < 1 ? 0 : (PODIUM[r.rank - 1] ?? 1));

export default async function Leaderboard() {
  const supabase = await createClient();
  // Semester 1 starts in January, Semester 2 in July (Sydney time).
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" });
  const start = `${today.slice(0, 4)}-${today.slice(5, 7) < "07" ? "01" : "07"}-01`;
  const { data, error } = await supabase.from("results")
    .select("cf_handle,rank,solved,contests!inner(held_on)")
    .gte("contests.held_on", start);
  if (error) console.error(error.message);

  const totals = new Map<string, Total>();
  for (const r of (data ?? []) as Row[]) {
    const t = totals.get(r.cf_handle) ?? { handle: r.cf_handle, points: 0, contests: 0 };
    t.points += points(r);
    t.contests += 1;
    totals.set(r.cf_handle, t);
  }
  const all = [...totals.values()];
  const ranked = [...all].sort((a, b) => b.points - a.points || a.handle.localeCompare(b.handle));
  const byContests = [...all].sort((a, b) => b.contests - a.contests || a.handle.localeCompare(b.handle));
  // Include everyone tied with third place.
  const keenest = byContests.filter((t) => t.contests >= byContests[Math.min(2, byContests.length - 1)]?.contests);
  // Equal points share a place.
  const place = (t: Total) => ranked.findIndex((o) => o.points === t.points) + 1;

  return (
    <>
      <div>
        <h1 className="page-title">Leaderboard</h1>
        <p className="mt-3 text-lg text-neutral-300">1st earns 10 points, 2nd 7, 3rd 5, and every other solver earns 1.</p>
      </div>
      {error && <p role="alert">The leaderboard could not be loaded. Please refresh in a moment.</p>}
      {!error && !ranked.length && <p>No results this semester yet. Join the next weekly contest.</p>}
      {ranked.length > 0 && (
        <>
          <div className="grid gap-5 md:grid-cols-3">
            {ranked.slice(0, 3).map((t, i) => (
              <div key={t.handle} className={`card cut ${i === 0 ? "hot" : ""}`}>
                <div className="cut">
                  <h2 className="text-xl">Place {place(t)}</h2>
                  <p className="display text-6xl">{t.points}</p>
                  <p className="break-all">{t.handle}</p>
                </div>
              </div>
            ))}
          </div>
          <section>
            <h2 className="section-title">This semester</h2>
            <div className="overflow-x-auto">
              <table className="ranks podium">
                <thead><tr><th>Place</th><th>Codeforces handle</th><th>Contests</th><th>Points</th></tr></thead>
                <tbody>
                  {ranked.map((t) => (
                    <tr key={t.handle}><td>{place(t)}</td><td>{t.handle}</td><td>{t.contests}</td><td>{t.points}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="card cut">
            <div className="cut">
              <h2 className="text-2xl">Most weekly contests joined</h2>
              <p className="my-2">The top 3 win SCPC merch. Ties are all listed.</p>
              <ul>
                {keenest.map((t) => <li key={t.handle}>{t.handle} ({t.contests})</li>)}
              </ul>
            </div>
          </section>
        </>
      )}
    </>
  );
}

