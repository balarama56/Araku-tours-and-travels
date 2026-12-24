"use client";
import { useRef, useState, type PointerEvent } from "react";
import { galleryPhotos, homePhotos } from "./gallery-photos";
import { guidePlaces, places } from "./data";
import { X, Maximize2, ChevronRight, ChevronLeft, MapPin } from "lucide-react";
import "./gallery.css";
export { Explorer } from "./explorer";
export { Planner } from "./trip";

function tilt(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== "mouse") return;
  const tile = e.currentTarget,
    r = tile.getBoundingClientRect();
  tile.style.setProperty(
    "--x",
    ((e.clientX - r.left) / r.width - 0.5) * 7 + "deg",
  );
  tile.style.setProperty(
    "--y",
    (0.5 - (e.clientY - r.top) / r.height) * 7 + "deg",
  );
}
function reset(e: PointerEvent<HTMLButtonElement>) {
  e.currentTarget.style.removeProperty("--x");
  e.currentTarget.style.removeProperty("--y");
}
export function Gallery({ full = false }: { full?: boolean }) {
  const list = full ? galleryPhotos : homePhotos;
  const destinations = full ? guidePlaces : places;
  const [filter, set] = useState(-1),
    [index, view] = useState(0),
    [open, show] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef<[number, number] | null>(null);
  const photos = list.filter(
    (p) => filter === -1 || p.slug === destinations[filter].slug,
  );
  const active = photos[index] || photos[0];
  const advance = (by: number) =>
    view((i) => (i + by + photos.length) % photos.length);
  return (
    <section className="block" id="gallery">
      <div className="eyebrow">Andhra Pradesh, India</div>
      <div className="gallery-head">
        <h2>
          {full ? (
            <>
              Explore by <em>destination</em>
            </>
          ) : (
            "Travel gallery"
          )}
        </h2>
        <div
          role="group"
          aria-label="Filter photos by destination"
          className="actions filters"
        >
          {["All", ...destinations.map((p) => p.name)].map((n, i) => (
            <button
              key={n}
              aria-pressed={filter === i - 1}
              onClick={() => {
                set(i - 1);
                view(0);
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      {full && (
        <div className="photo-count" role="status">
          {photos.length} photographs
          {filter >= 0 && (
            <>
              {" "}
              ·{" "}
              <a href={"/" + destinations[filter].slug}>
                Explore {destinations[filter].name} ↗
              </a>
            </>
          )}
        </div>
      )}
      <div className="album" key={filter} data-count={photos.length}>
        {photos.map((p, i) => (
          <div
            className="frame"
            key={p.file}
            style={{ animationDelay: i * 45 + "ms" }}
          >
            <button
              className="print"
              aria-label={"Preview " + p.label + ", " + p.name}
              onPointerMove={tilt}
              onPointerLeave={reset}
              onPointerCancel={reset}
              onClick={() => {
                view(i);
                show(true);
                dialog.current?.showModal();
              }}
            >
              <span className="mat">
                <span className="glide">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={
                      full
                        ? p.preview
                        : "/" +
                          ([1, 2, 3, 4, 7].includes(p.photo)
                            ? "preview-"
                            : "") +
                          p.photo +
                          ".webp"
                    }
                    alt={p.alt}
                  />
                </span>
              </span>
              <span className="location">
                <MapPin size={15} />
                {full ? p.label : p.name}
              </span>
              <span className="expand">
                <Maximize2 size={16} />
              </span>
            </button>
          </div>
        ))}
      </div>
      <dialog
        className="viewer"
        data-lenis-prevent=""
        ref={dialog}
        aria-label="Travel photo preview"
        onClose={() => show(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            advance(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="viewer-bar">
          <span aria-live="polite">
            {active.name}　{index + 1} / {photos.length}
          </span>
          <button
            aria-label="Close photo"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div
          className="picture"
          onTouchStart={(e) => {
            start.current =
              e.touches.length === 1
                ? [e.touches[0].clientX, e.touches[0].clientY]
                : null;
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const [x, y] = start.current,
              dx = e.changedTouches[0].clientX - x,
              dy = e.changedTouches[0].clientY - y;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5))
              advance(dx < 0 ? 1 : -1);
            start.current = null;
          }}
        >
          {open && <img key={active.file} src={active.src} alt={active.alt} />}
        </div>
        <div className="viewer-foot">
          {photos.length > 1 && (
            <button aria-label="Previous photo" onClick={() => advance(-1)}>
              <ChevronLeft />
            </button>
          )}
          <div aria-live="polite">
            <strong>{active.label}</strong>
            <small>Photo by {active.author}</small>
          </div>
          {photos.length > 1 && (
            <button aria-label="Next photo" onClick={() => advance(1)}>
              <ChevronRight />
            </button>
          )}
        </div>
      </dialog>
      <details>
        <summary>Photo credits</summary>Resized Wikimedia Commons photos under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">
          CC BY-SA 4.0
        </a>
        .{!full && " The opening coastline is an AI illustration."}
        {list.map((p) => (
          <p key={p.file}>
            <a
              href={
                "https://commons.wikimedia.org/wiki/File:" + p.file + ".jpg"
              }
            >
              {p.file} · {p.author}
            </a>
          </p>
        ))}
      </details>
    </section>
  );
}
