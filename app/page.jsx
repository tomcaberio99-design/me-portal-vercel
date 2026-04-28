"use client";

import { useDeferredValue, useState } from "react";
import { categories, portalItems } from "./data";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ToolIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.5h16M7 4v7m10-7v4m-5 3 8 0m-8 4h8M4 12h5m-5 4h5M4 4h8v16H4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const deferredSearch = useDeferredValue(search);

  const filteredItems = portalItems.filter((item) => {
    const haystack = `${item.title} ${item.description} ${item.category} ${item.source}`.toLowerCase();
    const matchesSearch = haystack.includes(deferredSearch.trim().toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">DSWD FO Caraga</p>
          <h1>M&E Innovation Portal</h1>
          <p className="lede">
            A cleaner Vercel-ready hub for launching dashboards, trackers, support tools,
            and monitoring systems from one polished entry point.
          </p>
          <div className="hero-stats">
            <article>
              <strong>{portalItems.length}</strong>
              <span>Active tools</span>
            </article>
            <article>
              <strong>Vercel</strong>
              <span>Ready to deploy</span>
            </article>
            <article>
              <strong>Search</strong>
              <span>Fast access</span>
            </article>
          </div>
        </div>

        <aside className="hero-aside">
          <div className="signal-card">
            <span className="signal-label">Portal Status</span>
            <strong>Operational</strong>
            <p>Designed as a modern launchpad for M&E dashboards and field tools.</p>
          </div>
          <div className="signal-grid">
            <div>
              <span>Core Focus</span>
              <strong>Monitoring</strong>
            </div>
            <div>
              <span>Extra Layer</span>
              <strong>Support + Risk</strong>
            </div>
          </div>
        </aside>
      </section>

      <section className="control-panel">
        <label className="search-box">
          <span>Search tools</span>
          <input
            type="text"
            placeholder="Search monitoring, tickets, risks..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="chip-row" role="tablist" aria-label="Categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={category === activeCategory ? "chip active" : "chip"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="results-head">
        <div>
          <p className="eyebrow">Tool Directory</p>
          <h2>Launch the right workspace faster</h2>
        </div>
        <p className="results-count">{filteredItems.length} tool{filteredItems.length === 1 ? "" : "s"} visible</p>
      </section>

      <section className="card-grid">
        {filteredItems.map((item) => (
          <a
            key={item.title}
            className={`tool-card accent-${item.accent}`}
            href={item.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="card-topline" />
            <div className="card-icon">
              <ToolIcon />
            </div>
            <div className="card-body">
              <div className="card-meta">
                <span>{item.category}</span>
                <span>{item.source}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <div className="card-footer">
              <span>Open tool</span>
              <ArrowIcon />
            </div>
          </a>
        ))}

        {!filteredItems.length ? (
          <div className="empty-state">
            <h3>No matching tools</h3>
            <p>Try a different keyword or switch back to the All category.</p>
          </div>
        ) : null}
      </section>
    </main>
  );
}
