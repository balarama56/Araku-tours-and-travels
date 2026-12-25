import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Clock3,
  Sun,
  MapPin,
  Compass,
} from "lucide-react";
import { site } from "./data";
import { type Entry, findEntry } from "./travel";
import { type PlaceGuide } from "./place-guides";
import { quote, fareFor } from "./vizag-offers";
import "./[slug]/vizag-packages.css";
import "./booking-page.css";
import "./place-page.css";

export function PlacePage({
  page: p,
  guide: g,
}: {
  page: Entry;
  guide: PlaceGuide;
}) {
  const image = "/places/" + p.slug;
  const destination = p.route === "vizag-tour-packages" ? "Vizag" : "Araku";
  const crumbs = [
    ["Home", ""],
    ["Destinations", "destinations"],
    [destination, destination.toLowerCase()],
    [p.title, p.slug],
  ];
  const url = site + "/" + p.slug;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristAttraction",
        name: p.title,
        url,
        image: site + image + ".webp",
        description: p.intro,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: site + "/" + path,
        })),
      },
      {
        "@type": "FAQPage",
        url: url + "#questions",
        mainEntity: g.faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <main className="vz stay poi">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet={image + "-small.webp"} />
          <img
            src={image + ".webp"}
            alt={g.alt}
            fetchPriority="high"
            style={{ objectPosition: g.focus }}
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            {g.area} · Sightseeing
          </div>
          <h1>{p.title}</h1>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="pill" href="#visit">
              Plan your visit <ArrowDown size={16} />
            </a>
            <a className="pill glass" href={"/" + g.tour.slug}>
              View itinerary <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="stay-content">
        <div className="stay-links" aria-label="Breadcrumb">
          {crumbs.slice(0, -1).map(([title, path]) => (
            <a key={path} href={"/" + path}>
              {title}
              <span>›</span>
            </a>
          ))}
          {p.title}
        </div>
        <section id="visit">
          <div className="poi-facts">
            <div>
              <small>
                <Clock3 size={16} />
                Allow
              </small>
              {g.time}
            </div>
            <div>
              <small>
                <Sun size={16} />
                When to go
              </small>
              {g.when}
            </div>
            <div>
              <small>
                <MapPin size={16} />
                Location
              </small>
              {g.area}
            </div>
          </div>
          <div className="stay-label">Sightseeing guide</div>
          <h2>{g.heading}</h2>
          <div className="stay-grid">
            {g.highlights.map(([title, body], i) => (
              <article key={title}>
                <strong>0{i + 1}</strong>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="stay-advice">
          <Compass size={32} />
          <div>
            <h3>Planning tip</h3>
            <p>{p.tips}</p>
          </div>
          <a href={"/" + p.route}>
            {destination} packages <ArrowUpRight size={16} />
          </a>
        </div>
        <section id="questions" className="stay-questions">
          <div>
            <div className="stay-label">{p.title}</div>
            <h2>Frequently asked questions</h2>
          </div>
          <div>
            {g.faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="poi-tour">
          <div>
            <small>Suggested itinerary · {g.tour.duration}</small>
            <h2>{g.tour.name}</h2>
            <p>
              {fareFor(g.tour)} · Confirm entry fees and optional stops before
              booking.
            </p>
          </div>
          <div className="stay-actions">
            <a href={"/" + g.tour.slug}>
              View full package <ArrowUpRight size={16} />
            </a>
            <a href={quote(g.tour.name + " including " + p.title)}>
              Get a quote
            </a>
          </div>
        </section>
        <section>
          <div className="stay-label">Explore further</div>
          <h2>More places to visit</h2>
          <div className="stay-grid">
            {g.nearby.map((slug) => (
              <a key={slug} className="poi-link" href={"/" + slug}>
                <img
                  loading="lazy"
                  alt=""
                  src={"/places/" + slug + "-small.webp"}
                />
                <h3>
                  {findEntry(slug)?.title}
                  <ArrowUpRight size={18} />
                </h3>
              </a>
            ))}
          </div>
        </section>
      </div>
      <a
        className="vz-whatsapp"
        href={quote("a trip to " + p.title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} /> Plan on WhatsApp
      </a>
    </main>
  );
}
