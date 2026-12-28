import { createClient } from "@/lib/supabase/server";

// Add your executives' names here.
const EXECS = [
  { role: "President", name: "" },
  { role: "Vice President", name: "" },
  { role: "Technical Director", name: "" },
  { role: "Treasurer", name: "" },
];

const SECTIONS = [
  { title: "What we work on", text: "Codeforces ladders, LeetCode sets, AtCoder tasks and our own write-ups, rotating through data structures, graphs, DP and geometry. Sessions mix walkthroughs, paired solving and contest practice." },
  { title: "ICPC and SPAR", text: "ICPC is the gold standard for university problem solving. We qualify through SPAR, and our Gym sets mirror its pacing." },
  { title: "All levels", text: "Chasing your first AC or preparing for World Finals, you’re welcome. We pair newcomers with a pod so you can ramp up without pressure." },
];

const LINKS = [
  ["Discord", "https://discord.gg/uhZbmVcpS7"],
  ["Instagram", "https://www.instagram.com/scpc_usyd/"],
  ["ICPC South Pacific", "https://sppcontests.org/south-pacific-icpc/"],
  ["SPAR past problems", "https://sppcontests.org/about/"],
];

const COLOURS = ["#ffc247", "#ff6a00", "#ffffff", "#8a3b0b", "#777777"];

type Stat = { kind: string; label: string; total: number };

function Donut({ title, data }: { title: string; data: Stat[] }) {
  const sum = data.reduce((n, d) => n + Number(d.total), 0);
  let end = 0;
  const slices = data.map((d, i) => {
    const start = end;
    end += (Number(d.total) / sum) * 100;
    return `${COLOURS[i % COLOURS.length]} ${start}% ${end}%`;
  });
  return (
    <div className="card cut"><div className="cut">
      <h3 className="text-2xl">{title}</h3>
      {!sum ? <p className="mt-3">Member figures will appear as people sign up.</p> : (
        <>
          <div aria-hidden className="mx-auto my-5 size-44 rounded-full" style={{ background: `conic-gradient(${slices.join(",")})`, mask: "radial-gradient(transparent 52%, #000 53%)" }} />
          <ul>
            {data.map((d, i) => (
              <li key={d.label} className="flex items-center gap-2">
                <span aria-hidden className="size-3" style={{ background: COLOURS[i % COLOURS.length] }} />
                {d.label}: {d.total}
              </li>
            ))}
          </ul>
        </>
      )}
    </div></div>
  );
}

export default async function About() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("member_stats");
  if (error) console.error(error.message);
  const stats: Stat[] = data ?? [];

  return (
    <>
      <div>
        <h1 className="page-title">Solve it together</h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-300">A student-led crew at the University of Sydney who think algorithms are more fun with friends. Founded in 2024, we grew out of late-night library sessions.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {SECTIONS.map((s, i) => (
          <div key={s.title} className={`card cut ${i === 2 ? "hot" : ""}`}><div className="cut">
            <h2 className="mb-2 text-2xl">{s.title}</h2>
            <p>{s.text}</p>
          </div></div>
        ))}
      </div>
      <section>
        <h2 className="section-title">Our members</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Donut title="By starting year" data={stats.filter((s) => s.kind === "year")} />
          <Donut title="By degree" data={stats.filter((s) => s.kind === "degree")} />
        </div>
      </section>
      <section>
        <h2 className="section-title">Executives</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXECS.map((e) => (
            <div key={e.role} className="card cut"><div className="cut">
              <h3 className="text-xl">{e.role}</h3>
              <p>{e.name || "Name coming soon"}</p>
            </div></div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-title">Find us</h2>
        <div className="flex flex-wrap gap-3">
          {LINKS.map(([label, url]) => <a key={url} className="btn cut" href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
        </div>
      </section>
    </>
  );
}
