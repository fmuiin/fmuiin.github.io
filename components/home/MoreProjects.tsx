"use client";

import { useState } from "react";
import { moreProjects } from "@/content/data/home";

const categories = ["All", ...new Set(moreProjects.map((p) => p.category))];

export function MoreProjects() {
  const [active, setActive] = useState("All");
  const shown = moreProjects.filter(
    (p) => active === "All" || p.category === active
  );

  return (
    <>
      <div className="ft" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === active}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div id="list">
        {shown.map((p) => (
          <details key={p.name}>
            <summary>
              <h3>{p.name}</h3>
              <span className="m">{p.summary}</span>
            </summary>
            <div className="bd">
              <p>{p.detail}</p>
              <p className="m">{p.stack}</p>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
