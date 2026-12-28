import { createClient } from "@/lib/supabase/server";

type Event = { id: number; title: string; poster_url: string | null; description: string | null; location: string | null; starts_at: string };

const format = (value: string, options: Intl.DateTimeFormatOptions) =>
  new Date(value).toLocaleString("en-AU", { timeZone: "Australia/Sydney", ...options });

export default async function Events() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("events").select().order("starts_at", { ascending: false });
  if (error) console.error(error.message);

  const events: Event[] = data ?? [];
  const now = Date.now();
  const upcoming = events.filter((e) => Date.parse(e.starts_at) >= now).reverse();
  const past = events.filter((e) => Date.parse(e.starts_at) < now);

  return (
    <>
      <div>
        <h1 className="page-title">Compete weekly</h1>
        <p className="mt-3 text-lg text-neutral-300">Contests, workshops and socials.</p>
      </div>
      {error && <p role="alert">Events could not be loaded. Please refresh in a moment.</p>}

      <section>
        <h2 className="section-title">Upcoming events</h2>
        {!upcoming.length && !error && <p>No events scheduled yet. Check Discord for news.</p>}
        <div className="grid gap-5 md:grid-cols-2">
          {upcoming.map((e) => (
            <article key={e.id} className="card cut">
              <div className="cut">
                {e.poster_url && <img src={e.poster_url} alt={`Poster for ${e.title}`} className="mb-4 aspect-video w-full object-contain bg-black" />}
                <h3 className="text-2xl">{e.title}</h3>
                <p className="mt-2 font-semibold text-(--amber)">{format(e.starts_at, { dateStyle: "full", timeStyle: "short" })}</p>
                {e.location && <p>{e.location}</p>}
                <p className="my-3 whitespace-pre-line">{e.description}</p>
                <a className="btn cut" href="https://discord.gg/uhZbmVcpS7">Join on Discord</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Past events</h2>
        {!past.length && !error && <p>Past events will appear here.</p>}
        {past.length > 0 && (
          <table className="ranks">
            <thead><tr><th>Date</th><th>Event</th><th>Room</th></tr></thead>
            <tbody>
              {past.map((e) => (
                <tr key={e.id}><td>{format(e.starts_at, { dateStyle: "medium" })}</td><td>{e.title}</td><td>{e.location}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
