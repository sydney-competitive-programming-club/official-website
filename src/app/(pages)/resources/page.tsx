import Tutorials from "./Tutorials";

// One problem a day, rotating through this list. Add more as you like.
const DAILY = [
  ["4/A", "Watermelon"], ["71/A", "Way Too Long Words"], ["231/A", "Team"], ["158/A", "Next Round"],
  ["50/A", "Domino Piling"], ["282/A", "Bit++"], ["263/A", "Beautiful Matrix"], ["339/A", "Helpful Maths"],
];

const PRACTICE = [
  { title: "Problemsets", links: [["Codeforces", "https://codeforces.com/problemset"], ["CSES", "https://cses.fi/problemset/"], ["oj.uz", "https://oj.uz/problems"]] },
  { title: "Online contests", links: [["Codeforces", "https://codeforces.com/contests"], ["AtCoder", "https://atcoder.jp/contests"]] },
  { title: "Guides", links: [["Competitive Programmer’s Handbook", "https://cses.fi/book/book.pdf"], ["USACO Guide", "https://usaco.guide/dashboard"], ["CP Algorithms", "https://cp-algorithms.com/"]] },
];

export const dynamic = "force-dynamic";

export default function Resources() {
  // Changes at midnight in Sydney.
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" });
  const [id, name] = DAILY[(Date.parse(today) / 86_400_000) % DAILY.length];

  return (
    <>
      <div>
        <h1 className="page-title">Practise more</h1>
        <p className="mt-3 text-lg text-neutral-300">The main way to improve at competitive programming is to practise.</p>
      </div>
      <div className="card hot cut"><div className="cut">
        <h2 className="text-xl">Problem of the day</h2>
        <p className="display my-3 text-5xl">{name}</p>
        <a className="cut inline-block bg-black px-6 py-3 text-white" href={`https://codeforces.com/problemset/problem/${id}`} target="_blank" rel="noopener noreferrer">Solve on Codeforces</a>
      </div></div>
      <section>
        <h2 className="section-title">Weekly contest tutorials</h2>
        <Tutorials />
      </section>
      <section>
        <h2 className="section-title">Where to practise</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {PRACTICE.map((p) => (
            <div key={p.title} className="card cut"><div className="cut">
              <h3 className="mb-2 text-2xl">{p.title}</h3>
              <ul>{p.links.map(([label, url]) => <li key={url}><a className="text-(--amber) underline" href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
            </div></div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-title">Add a Discord bot</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card cut"><div className="cut">
            <h3 className="mb-2 text-2xl">Post to your channel</h3>
            <p>In Discord, open Server Settings, then Integrations, then Webhooks, and create a webhook for your channel. It gives a link that a script can post messages to. Keep that link private.</p>
          </div></div>
          <div className="card cut"><div className="cut">
            <h3 className="mb-2 text-2xl">Full Codeforces bot</h3>
            <p>TLE adds duels, graphs and practice picks. It needs its own always-on server.</p>
            <a className="text-(--amber) underline" href="https://codeforces.com/blog/entry/68927" target="_blank" rel="noopener noreferrer">Read about TLE</a>
          </div></div>
        </div>
      </section>
    </>
  );
}
