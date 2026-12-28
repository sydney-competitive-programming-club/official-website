"use client";

import { useState } from "react";

// Add new tutorials here.
const SEMESTERS = [
  { label: "2027 Semester 1", weeks: [] },
  { label: "2026 Semester 2", weeks: [5, 7, 10].map((w) => ({ week: w, url: `https://kiwirafe.github.io/en/scpc-week-${w}-solutions/` })) },
];

export default function Tutorials() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        {SEMESTERS.map((s, i) => (
          <button key={s.label} aria-pressed={active === i} onClick={() => setActive(i)}
            className={`cut cursor-pointer px-5 py-3 font-semibold ${active === i ? "btn" : "bg-neutral-900"}`}>
            {s.label}
          </button>
        ))}
      </div>
      {!SEMESTERS[active].weeks.length && <p>Tutorials appear after the first contest.</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {SEMESTERS[active].weeks.map((w) => (
          <div key={w.week} className="card cut"><div className="cut">
            <h3 className="text-2xl">Week {w.week}</h3>
            <a className="text-(--amber) underline" href={w.url} target="_blank" rel="noopener noreferrer">Read the solutions</a>
          </div></div>
        ))}
      </div>
    </>
  );
}

