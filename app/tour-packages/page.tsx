import {
  ArrowUpRight,
  Clock3,
  ChevronDown,
  MessageCircle,
  Sparkles,
  CarFront,
  Camera,
  BedDouble,
  Utensils,
  House,
} from "lucide-react";
import { specials } from "../specials";
import { audiences } from "../travel";
import { site, tours } from "../data";
import { offers, quote } from "../vizag-offers";
import { arakuOffers } from "../vizag-araku";
import { hillOffers } from "../araku-offers";
import { sunriseOffers } from "../lambasingi-offers";
import { coastalOffers } from "../lambasingi-catalogue";
import { forestOffers } from "../maredumilli-offers";
import { vanjangiOffers } from "../vanjangi-offers";
import { VizagCard, TourServices } from "../cards";
import { Catalogue } from "./catalogue";
import { VizagGuide, VizagLinks } from "../[slug]/vizag-guide";
import "../[slug]/vizag-packages.css";
import "./catalogue.css";
import "../travel.css";

const title = "Andhra Pradesh Tour Packages | Vizag, Araku & Lambasingi";
const description =
  "Compare 1 to 6-day trips from Vizag and Rajahmundry to Araku, Lambasingi, Vanjangi and Maredumilli. Check prices for two, overnight stays and pickup points.";
const social = { title, description, images: ["/hero.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: "/tour-packages" },
  openGraph: { ...social, url: "/tour-packages", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

// A destination collection can feature an itinerary owned by another collection.
// Use the original detail page as the source for its name and fare.
const groups = [
  ["Vizag", offers],
  ["Vizag & Araku", arakuOffers],
  ["Araku", hillOffers],
  ["Araku", specials],
  ["Araku & Lambasingi", sunriseOffers],
  ["Vizag, Araku & Lambasingi", coastalOffers],
  ["Vanjangi", vanjangiOffers],
  ["Maredumilli", forestOffers],
] as const;
const scheduled = groups.flatMap(([route, list]) =>
  list.map((o, i) => ({
    route,
    o,
    days: o.days.length,
    cityImage: route === "Vizag" ? i + 1 : 0,
  })),
);
const additional = tours
  .filter((t) => t.slug !== "vizag-tour-packages")
  .map((o) => ({
    route: !o.price
      ? "Custom trips"
      : o.route
          .map((n) => ["Vizag", "Araku", "Lambasingi", "Maredumilli"][n])
          .join(" & ")
          .replace("Vizag & Araku & Lambasingi", "Vizag, Araku & Lambasingi"),
    o,
    days: o.days,
    cityImage: 0,
  }));
const items = [...scheduled, ...additional].sort(
  (a, b) => Number(!a.o.price) - Number(!b.o.price),
);

export default function AllPackages() {
  const url = site + "/tour-packages";
  const minimum = Math.min(
    ...items.map(({ o }) => o.price).filter((price) => price > 0),
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": url + "#packages",
    name: "Tour Packages",
    url,
    numberOfItems: items.length,
    itemListElement: items.map(({ o }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: o.name,
      url: site + "/" + o.slug,
    })),
  };
  return (
    <main className="vz catalogue">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet="/hero-small.webp" />
          <img src="/hero.webp" alt="" fetchPriority="high" />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh, India
          </div>
          <h1>Tour Packages</h1>
          <p>
            Compare {items.length} trips across Andhra Pradesh, starting at ₹
            {minimum.toLocaleString("en-IN")} per couple. Choose a day on the
            Vizag coast, a sunrise in the hills or a forest stay from
            Rajahmundry.
          </p>
          <div className="actions">
            <a className="pill" href="#packages">
              Compare packages <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/#plan">
              Plan my trip
            </a>
          </div>
        </div>
      </section>
      <VizagLinks kind="catalogue" />
      <div className="desk-links" style={{width:"90%",margin:"22px auto",justifyContent:"center"}}>{audiences.map(a=><a key={a.slug} href={"/"+a.slug}>{a.title} ↗</a>)}</div>
      <Catalogue options={items.map(({ route, days }) => ({ route, days }))}>
        {items.map(({ o, cityImage, days }) => {
          const popular = [
            offers[1],
            arakuOffers[2],
            hillOffers[1],
            sunriseOffers[1],
            forestOffers[1],
            vanjangiOffers[0],
            vanjangiOffers[2],
          ].some((t) => t.slug === o.slug);
          const cottage = o.slug === "maredumilli-2-days-tour-package";
          return (
            <VizagCard key={o.slug} id={"card-" + o.slug}>
              <figure className="vz-image">
                {"image" in o ? (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={"/tour-" + o.image + ".webp"}
                    alt={"photo" in o ? o.photo : ""}
                  />
                ) : (
                  <div role="img" aria-label={o.photo} data-city={cityImage} />
                )}
                <figcaption>
                  <Clock3 size={13} aria-hidden />
                  {o.duration}
                </figcaption>
                {popular && (
                  <b>
                    <Sparkles size={12} aria-hidden />
                    Most popular
                  </b>
                )}
              </figure>
              <div className="tour-body vz-content">
                <h2>
                  <a href={"/" + o.slug}>{o.name}</a>
                </h2>
                {"route" in o ? (
                  <TourServices tour={o} />
                ) : (
                  <ul className="tour-services" aria-label="Package inclusions">
                    {days > 1 && (
                      <li>
                        {cottage ? (
                          <>
                            <House />
                            Cottage
                          </>
                        ) : (
                          <>
                            <BedDouble />
                            Hotel
                          </>
                        )}
                      </li>
                    )}
                    <li>
                      <CarFront />
                      Cab
                    </li>
                    <li>
                      <Camera />
                      Sightseeing
                    </li>
                    {"meals" in o && !!o.meals && (
                      <li>
                        <Utensils />
                        Meals
                      </li>
                    )}
                    {"breakfast" in o && !!o.breakfast && (
                      <li>
                        <Utensils />
                        Breakfast
                      </li>
                    )}
                  </ul>
                )}
                <details>
                  <summary>
                    <span className="vz-fare">
                      {o.price ? (
                        <>
                          Starting from{" "}
                          <strong>₹{o.price.toLocaleString("en-IN")}</strong>
                          /couple
                        </>
                      ) : (
                        <strong>Custom quote</strong>
                      )}
                    </span>
                    <span className="tour-toggle">
                      Details <ChevronDown size={14} />
                    </span>
                  </summary>
                  {"stay" in o ? (
                    <>
                      <p>
                        <strong>Stay</strong> · {o.stay}
                      </p>
                      <p>
                        <strong>Best for</strong> · {o.best}
                      </p>
                    </>
                  ) : (
                    <>
                      <p>{o.intro}</p>
                      <p>{o.includes}</p>
                    </>
                  )}
                </details>
                <div className="tour-actions vz-buttons">
                  <a className="tour-book" href={"/" + o.slug}>
                    View full package <ArrowUpRight size={14} aria-hidden />
                  </a>
                  <a
                    className="tour-chat"
                    href={quote(o.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden />
                    Get quote
                  </a>
                </div>
              </div>
            </VizagCard>
          );
        })}
      </Catalogue>
      <VizagGuide url={url} kind="catalogue" title="Tour Packages" />
      <a
        className="vz-whatsapp"
        href={quote("an Andhra Pradesh trip")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </main>
  );
}
