"use client";
import { useEffect, useRef, useState } from "react";
import { places } from "./data";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { mountMap } from "./terrain";

export function Explorer() {
  const [selected, set] = useState(1),
    [focus, zoom] = useState(-1);
  const p = places[selected];
  const host = useRef<HTMLDivElement>(null),
    map = useRef<ReturnType<typeof mountMap>>(undefined),
    current = useRef(-1);
  function pick(i: number) {
    if (i >= 0) set(i);
    current.current = i;
    zoom(i);
    map.current?.focus(i);
  }
  useEffect(() => {
    const root = host.current!;
    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const img = new Image();
        img.src = "/ghats.png";
        Promise.all([import("./terrain"), img.decode()])
          .then(([m]) => {
            if (disposed) return;
            map.current = m.mountMap(root, img);
            if (map.current) {
              root.classList.add("live");
              map.current.focus(current.current);
            }
          })
          .catch(() => root.classList.remove("live"));
      },
      { rootMargin: "350px" },
    );
    observer.observe(root);
    return () => {
      disposed = true;
      observer.disconnect();
      map.current?.dispose();
    };
  }, []);
  return (
    <section className="block split" id="map">
      <div className="mapcopy">
        <div className="eyebrow">Destination explorer</div>
        <div aria-live="polite">
          <h2>{p.name}</h2>
          <p>{p.spots}</p>
        </div>
        <a className="pill" href={"/" + p.slug}>
          Explore packages <ArrowRight size={18} />
        </a>
      </div>
      <div className="atlas">
        <div ref={host} className="relief">
          <canvas aria-hidden />
          {places.map((q, i) => (
            <button
              key={q.slug}
              className="pin"
              aria-pressed={i === focus}
              onClick={() => pick(i)}
              style={{
                left: [84, 66, 50, 16][i] + "%",
                top: [72, 30, 58, 78][i] + "%",
              }}
            >
              {q.name}
            </button>
          ))}
          <button className="overview" onClick={() => pick(-1)}>
            <Maximize2 size={15} />
            All stops
          </button>
          <small>
            Illustrative route ·{" "}
            <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
              Mapzen · USGS · NOAA
            </a>
          </small>
        </div>
        <div className="stops" aria-label="Zoom to a destination">
          {places.map((q, i) => (
            <button
              key={q.slug}
              aria-pressed={i === selected}
              onClick={() => pick(i)}
            >
              {q.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
