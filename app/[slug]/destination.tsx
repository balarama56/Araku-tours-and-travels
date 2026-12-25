import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  CarFront,
  MessageCircle,
  Plus,
} from "lucide-react";
import { guidePlaces as places, site, phone } from "../data";
import { vanjangiOffers } from "../vanjangi-offers";
import { VanjangiHills } from "./vanjangi-hills";
import { guides } from "../guides";
import { offers, quote } from "../vizag-offers";
import { hillOffers } from "../araku-offers";
import { lambasingiOffers } from "../lambasingi-catalogue";
import { forestOffers } from "../maredumilli-offers";
import { PackageGrid } from "./vizag-packages";
import { VizagCoast } from "./vizag-coast";
import { ArakuValley } from "./araku-valley";
import { LambasingiSunrise } from "./lambasingi-sunrise";
import { MaredumilliForest } from "./maredumilli-forest";
import "./destination.css";

const routes = {
  vizag: {
    offers,
    days: "1–3 days",
    origin: "Vizag",
    next: "araku",
    link: "Vizag & Araku",
    slug: "vizag-araku",
  },
  araku: {
    offers: hillOffers,
    days: "1–3 days",
    origin: "Vizag",
    next: "lambasingi",
    link: "Araku & Lambasingi",
    slug: "araku-lambasingi",
  },
  lambasingi: {
    offers: lambasingiOffers,
    days: "2–6 days",
    origin: "Vizag",
    next: "araku",
    link: "Vanjangi",
    slug: "vanjangi",
  },
  vanjangi: {
    offers: vanjangiOffers,
    days: "2–5 days",
    origin: "Vizag",
    next: "lambasingi",
    link: "Araku",
    slug: "araku",
  },
  maredumilli: {
    offers: forestOffers,
    days: "1, 2 or 4 days",
    origin: "Rajahmundry",
    next: "lambasingi",
    link: "Lambasingi",
    slug: "lambasingi",
  },
};
type Props = { place: (typeof places)[number]; slug: keyof typeof guides };
export function Destination({ place, slug }: Props) {
  const g = guides[slug],
    r = routes[slug],
    url = site + "/" + slug;
  const booking = quote("a trip to " + place.name);
  const next = places.find((p) => p.slug === r.next)!;
  const faq = {
    "@type": "FAQPage",
    "@id": url + "#questions",
    name: place.name + " travel FAQs",
    about: { "@id": url + "#destination" },
    mainEntity: g.faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const list = {
    "@type": "ItemList",
    name: "Places to visit in " + place.name,
    "@id": url + "#places",
    itemListElement: g.sights.map(([name, description], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      description,
      url: url + "#sight-" + (i + 1),
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [faq, list],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source
            media="(max-width:740px)"
            srcSet={`/tour-${place.photo}.webp`}
          />
          <img src={`/${place.photo}.webp`} alt={g.alt} fetchPriority="high" />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            {g.region}, Andhra Pradesh
          </div>
          <h1>{place.name}</h1>
          <p>{g.intro}</p>
          <div className="actions">
            <a href="#places" className="pill">
              Places to visit <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="#packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <a href="/destinations">Destinations</a> / <span aria-current="page">{place.name}</span>
        </div>
        <div>
          <a href="#places">Sights</a>
          {slug === "vizag" && <a href="#coast">Day plan</a>}
          {slug === "araku" && <a href="#valley">Two days</a>}
          {slug === "lambasingi" && <a href="#sunrise">Two days</a>}
          {slug === "maredumilli" && <a href="#forest">Two days</a>}
          {slug === "vanjangi" && <a href="#ridge">Two days</a>}
          <a href="#inclusions">Travel tips</a>
          <a href="#packages">Tours</a>
          <a href="#questions">FAQs</a>
        </div>
      </div>
      <div className="vg">
        <section className="vg-split" id="places">
          <div className="destination-intro">
            <div className="eyebrow">
              <i />
              Destination guide
            </div>
            <h2>
              Places to visit in <em>{place.name}</em>
            </h2>
            <p>{g.overview}</p>
            <dl>
              <div>
                <dt>Suggested stay</dt>
                <dd>{r.days}</dd>
              </div>
              <div>
                <dt>Start from</dt>
                <dd>{r.origin}</dd>
              </div>
              <div>
                <dt>Trips for two</dt>
                <dd>
                  From ₹
                  {Math.min(...r.offers.map((o) => o.price)).toLocaleString(
                    "en-IN",
                  )}
                </dd>
              </div>
            </dl>
            <a href={g.source[1]} target="_blank" rel="noopener noreferrer">
              {g.source[0]} ↗
            </a>
          </div>
          <div>
            {g.sights.map(([name, copy], i) => (
              <div className="vg-stop" id={"sight-" + (i + 1)} key={name}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                    {slug === "araku" && name === "Katiki Waterfalls" && (
                      <img className="katiki-photo" src="/tour-7.webp" alt="Katiki Waterfalls cascading over forest rocks near Borra" loading="lazy" decoding="async" />
                    )}
                </div>
              </div>
            ))}
          </div>
        </section>
        {slug === "vizag" && <VizagCoast />}
        {slug === "araku" && <ArakuValley />}
        {slug === "lambasingi" && <LambasingiSunrise />}
        {slug === "maredumilli" && <MaredumilliForest />}
        {slug === "vanjangi" && <VanjangiHills />}
        <div className="desk-links">
          {slug !== "vanjangi" && <a href={"/"+slug+"-hotels"}>Compare stays ↗</a>}
          {slug === "vizag" && <a href="/cab-service-in-vizag">Cab services ↗</a>}
          {slug === "araku" && <a href="/borra-caves-tour">Borra Caves ↗</a>}
          <a href="/travel-desk">Travel desk ↗</a>
        </div>
        <section id="inclusions">
          <div className="eyebrow">
            <i />
            Travel tips
          </div>
          <h2>
            Plan your visit to <em>{place.name}</em>
          </h2>
          <div className="vg-services">
            {[CarFront, BedDouble, CalendarDays].map((Icon, i) => (
              <div key={i}>
                <Icon aria-hidden />
                <h3>
                  {["Getting there", "How long to stay", "Before you leave"][i]}
                </h3>
                <p>{g.tips[i]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="destination-tours">
        <h2>{place.name} tour packages</h2>
        <a href={"/" + slug + "-tour-packages"}>
          Compare all {r.offers.length} tours ↗
        </a>
      </div>
      <PackageGrid
        title={place.name + " tours"}
        offers={r.offers}
        forest={slug === "maredumilli"}
        vanjangi={slug === "vanjangi"}
        lambasingi={slug === "lambasingi"}
      />
      <div className="vg">
        <section className="vg-split" id="questions">
          <div>
            <div className="eyebrow">
              <i />
              Before you go
            </div>
            <h2>
              {place.name} travel <em>FAQs</em>
            </h2>
            <p>
              Share your arrival time and the sights you most want to see. We’ll
              help you choose a route for your dates.
            </p>
            <div className="actions">
              <a className="pill" href={booking}>
                Request a quote <ArrowUpRight size={16} />
              </a>
              {phone && <a href={"tel:+" + phone}>Call us ↗</a>}
            </div>
            <a href={"/" + next.slug}>{next.name} guide ↗</a> ·{" "}
            <a href={"/" + r.slug + "-tour-packages"}>{r.link} tours ↗</a>
          </div>
          <div>
            {g.faq.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Plus size={18} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <a
        className="vz-whatsapp"
        href={booking}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </>
  );
}
