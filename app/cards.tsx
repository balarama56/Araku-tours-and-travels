"use client";
import { places, tours, phone } from "./data";
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  BedDouble,
  CarFront,
  Utensils,
  Camera,
  House,
  Clock3,
} from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import "./cards.css";

const serviceIcons = {
  Hotel: BedDouble,
  Cottage: House,
  Cab: CarFront,
  Meals: Utensils,
  Sightseeing: Camera,
};
const captions = [
  "Hills and farmland in Araku Valley",
  "Morning mist over Lambasingi",
  "Forest road in Maredumilli",
  "Valley near Lambasingi",
  "Vizag from Kailasagiri",
  "Araku Valley landscape",
  "Inside Borra Caves",
  "Katiki Waterfall",
];
function tilt(e: PointerEvent<HTMLElement>) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = e.currentTarget,
    b = el.getBoundingClientRect();
  const u = (e.clientX - b.left) / b.width - 0.5,
    v = (e.clientY - b.top) / b.height - 0.5;
  el.style.setProperty("--yaw", u * 10 + "deg");
  el.style.setProperty("--pitch", -v * 8 + "deg");
  el.style.setProperty("--light", 50 + u * 100 + "%");
}
function reset(e: PointerEvent<HTMLElement>) {
  for (const key of ["--yaw", "--pitch", "--light"])
    e.currentTarget.style.removeProperty(key);
}

export function VizagCard({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="tour vz-card"
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </article>
  );
}
type Tour = (typeof tours)[number];
export function TourServices({ tour: t }: { tour: Tour }) {
  return (
    <>
      {" "}
      {t.services ? (
        <ul className="tour-services" aria-label="Package inclusions">
          {t.services.map((label) => {
            const Icon = serviceIcons[label];
            return (
              <li key={label}>
                <Icon aria-hidden size={17} strokeWidth={1.65} />
                {label}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="tour-custom">Inclusions confirmed with your quote</p>
      )}{" "}
    </>
  );
}

export function WhatsAppBooking({
  tour,
  sticky = false,
}: {
  tour: Tour;
  sticky?: boolean;
}) {
  const text =
    "Hello Araku Tours & Travels! I’m interested in booking the " +
    tour.name +
    ". Could you share available dates, pricing, duration, transport, accommodation and inclusions?";
  return (
    <a
      className="tour-chat"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        (phone
          ? "Enquire on WhatsApp about "
          : "Choose a WhatsApp recipient for ") + tour.name
      }
      href={"https://wa.me/" + phone + "?text=" + encodeURIComponent(text)}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          d="M5 23A13 13 0 1 1 10 28L3 30Z"
        />
        <path d="M10 9q2-2 3 1l1 3-2 2q2 4 6 5l2-2 4 2q0 5-6 3Q9 19 9 12Z" />
      </svg>{" "}
      {sticky ? "Book on WhatsApp" : "WhatsApp"}
    </a>
  );
}
export function Cards({
  index,
  related,
}: {
  index?: number;
  related?: string[];
}) {
  const [expanded, setExpanded] = useState(false);
  const options = related
    ? related.map((slug) => tours.find((t) => t.slug === slug)!)
    : tours
        .filter((t) => index === undefined || t.route.includes(index))
        .sort((a, b) => Number(!a.price) - Number(!b.price));
  const featured = [
    "araku-day-trip-from-vizag",
    "araku-and-lambasingi-tour",
    "maredumilli-nature-escape",
    "vizag-and-araku-tour",
  ];
  if (!related && index === undefined) {
    const order = (slug: string) =>
      featured.includes(slug) ? featured.indexOf(slug) : featured.length;
    options.sort((a, b) => order(a.slug) - order(b.slug));
  }
  const limit =
    !related && index === undefined ? featured.length : options.length;
  useEffect(() => {
    if (related) return;
    // The cards provide their own WhatsApp actions in this section.
    const floating = document.querySelector<HTMLElement>(".wa");
    if (!floating) return;
    const watch = new IntersectionObserver(([entry]) => {
      floating.style.visibility = entry.isIntersecting ? "hidden" : "";
    });
    watch.observe(document.getElementById("packages")!);
    return () => {
      watch.disconnect();
      floating.style.visibility = "";
    };
  }, [related]);
  return (
    <section className="block" id="packages">
      <div className="eyebrow">Choose your route</div>
      <h2>
        {related
          ? "Compare other tours"
          : index === undefined
            ? "Tour packages"
            : places[index].name + " Tour Packages"}
      </h2>
      <p className="tour-note">
        Starting prices are for two guests. Stays and meals depend on the
        selected plan. Entry fees may be extra.
        {!phone && " WhatsApp opens a draft so you can choose the recipient."}
      </p>
      <div className="tours" id="package-list">
        {options.map((t, i) => (
          <article
            hidden={!expanded && i >= limit}
            key={t.slug}
            className="tour"
            onPointerMove={tilt}
            onPointerLeave={reset}
            onPointerCancel={reset}
          >
            <figure>
              <img
                decoding="async"
                loading="lazy"
                src={"/tour-" + t.image + ".webp"}
                alt={captions[t.image]}
                width="760"
                height="520"
              />
              <figcaption>
                <Clock3 size={13} aria-hidden />
                {t.days === 1 ? (
                  "Day Trip"
                ) : t.days ? (
                  <span aria-label={t.duration}>
                    {t.days - 1}N / {t.days}D
                  </span>
                ) : (
                  "Flexible dates"
                )}
              </figcaption>
            </figure>
            <div className="tour-body">
              <h3>
                <a href={"/" + t.slug}>{t.name}</a>
              </h3>
              <TourServices tour={t} />
              <details>
                <summary>
                  <span className="tour-rate">
                    {t.price ? (
                      <>
                        From <strong>₹{t.price.toLocaleString("en-IN")}</strong>{" "}
                        for two
                      </>
                    ) : (
                      <strong>Custom quote</strong>
                    )}
                  </span>
                  <span className="tour-toggle">
                    Itinerary <ChevronDown size={14} />
                  </span>
                </summary>
                <p className="tour-route">
                  <MapPin size={15} />
                  {t.route.map((i) => places[i].name).join(" · ") ||
                    "Choose your destinations"}
                </p>
                <ol className="suggestions">
                  {t.stops.map((stop) => (
                    <li key={stop}>{stop}</li>
                  ))}
                </ol>
                <p>{t.includes}</p>
                <a className="tour-link" href={"/" + t.slug}>
                  Full package details <ArrowUpRight size={15} />
                </a>
              </details>
              <div className="tour-actions">
                <a className="tour-book" href={"/#plan-" + t.slug}>
                  Book Now <ArrowUpRight size={16} />
                </a>
                <WhatsAppBooking tour={t} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {options.length > limit && (
        <button
          type="button"
          className="more-tours"
          aria-expanded={expanded}
          aria-controls="package-list"
          onClick={() => {
            if (expanded)
              document
                .getElementById("packages")
                ?.scrollIntoView({ block: "start" });
            setExpanded(!expanded);
          }}
        >
          {expanded
            ? "Show fewer packages"
            : "View all " + options.length + " packages"}{" "}
          <ChevronDown size={16} />
        </button>
      )}
    </section>
  );
}
