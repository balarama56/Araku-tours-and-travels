"use client";
import { useState, type ReactNode } from "react";
export function Catalogue({
  options,
  children,
}: {
  options: { route: string; days: number }[];
  children: ReactNode[];
}) {
  const [route, setRoute] = useState(""),
    [length, setLength] = useState("");
  const matches = children.filter(
    (_, i) =>
      (!route || options[i].route === route) &&
      (!length || String(options[i].days) === length),
  );
  function clear() {
    setRoute("");
    setLength("");
  }
  return (
    <section id="packages" aria-label="Compare tour packages">
      <div className="catalogue-tools">
        <strong role="status">
          {matches.length} {matches.length === 1 ? "package" : "packages"}
        </strong>
        <label>
          Route
          <select value={route} onChange={(e) => setRoute(e.target.value)}>
            <option value="">All routes</option>
            {Array.from(new Set(options.map((o) => o.route))).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label>
          Duration
          <select value={length} onChange={(e) => setLength(e.target.value)}>
            <option value="">Any duration</option>
            {[1, 2, 3, 4, 5, 6, 0].map((n) => (
              <option key={n} value={n}>
                {n === 0
                  ? "Flexible dates"
                  : n === 1
                    ? "Day trip"
                    : n + " days"}
              </option>
            ))}
          </select>
        </label>
        <button type="button" disabled={!route && !length} onClick={clear}>
          Reset
        </button>
      </div>
      {matches.length ? (
        matches
      ) : (
        <p className="catalogue-empty">
          No trips match those filters. Try another duration or{" "}
          <a href="/#plan">plan a custom trip</a>.
        </p>
      )}
    </section>
  );
}
