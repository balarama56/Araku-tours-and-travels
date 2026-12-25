import {
  ArrowDown,
  ArrowUpRight,
  BedDouble,
  ChevronDown,
  Clock3,
  Compass,
  MessageCircle,
  Users,
} from "lucide-react";
import { site } from "./data";
import { audiences, type Entry, findEntry } from "./travel";
import { groupOptions, type GroupGuide } from "./group-guides";
import { quote } from "./vizag-offers";
import "./[slug]/vizag-packages.css";
import "./booking-page.css";
import "./group-page.css";

export function GroupPage({
  page: p,
  guide: g,
}: {
  page: Entry;
  guide: GroupGuide;
}) {
  const options = groupOptions(p.slug, g);
  const url = site + "/" + p.slug;
  const crumbs = [
    ["Home", ""],
    ["Trips by Group", "trips-by-group"],
    [p.title, p.slug],
  ];
  const [heading, tip, help] = g.help;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url,
        name: p.title,
        description: p.intro,
        image: site + "/" + g.hero + ".webp",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: options.length,
          itemListElement: options.map(
            ({ name, price, description, image }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "TouristTrip",
                name,
                description,
                url: url + "#option-" + (i + 1),
                image: site + image,
                offers: {
                  "@type": "Offer",
                  url: url + "#option-" + (i + 1),
                  price,
                  priceCurrency: "INR",
                  description: "Starting fare per " + g.unit,
                },
              },
            }),
          ),
        },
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
        "@id": url + "#questions",
        mainEntity: g.faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <main className="vz stay group-trips">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source
            media="(max-width:740px)"
            srcSet={"/tour-" + g.hero + ".webp"}
          />
          <img src={"/" + g.hero + ".webp"} alt={g.alt} fetchPriority="high" />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Trips by group · From Vizag
          </div>
          <h1>{p.title}</h1>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="pill" href="#choices">
              Compare trips <ArrowDown size={16} />
            </a>
            <a className="pill glass" href="/#plan">
              Build your trip <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="stay-content">
        <div className="stay-links" aria-label="Breadcrumb">
          {crumbs.slice(0, -1).map(([name, path]) => (
            <a key={path} href={"/" + path}>
              {name}
              <span>›</span>
            </a>
          ))}
          {p.title}
        </div>
        <section id="choices">
          <div className="stay-label">
            <Users size={17} />
            Trips from Vizag
          </div>
          <h2>{g.heading}</h2>
          <p>
            Starting prices are per {g.unit}. The itinerary links show the
            standard route. Request a quote for the named package to confirm
            your vehicle, rooms, meals and entry fees.
          </p>
          <div className="stay-grid">
            {options.map(
              ({ name, price, route, description, image, alt }, i) => (
                <article key={name} id={"option-" + (i + 1)}>
                  <div className="group-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={image}
                      alt={alt}
                    />
                    <small>
                      <Clock3 size={14} />
                      {route.duration}
                    </small>
                  </div>
                  <div className="group-copy">
                    <h3>{name}</h3>
                    <strong>
                      From ₹{price.toLocaleString("en-IN")} / {g.unit}
                    </strong>
                    <div className="group-night">
                      <BedDouble size={17} />
                      {route.stay}
                    </div>
                    <p>{description}</p>
                    <div className="stay-actions">
                      <a href={"/" + route.slug}>
                        Itinerary <ArrowUpRight size={16} />
                      </a>
                      <a href={quote(name + " (" + g.unit + ")")}>Get quote</a>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>
        <div className="stay-advice">
          <Compass size={32} />
          <div>
            <h3>{heading}</h3>
            <p>{tip}</p>
          </div>
          <a href={"/" + help}>
            {findEntry(help)?.title ?? "Places to Visit"}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <section id="questions" className="stay-questions">
          <div>
            <div className="stay-label">Before you book</div>
            <h2>Frequently asked questions</h2>
            <p>{p.tips}</p>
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
        <div className="stay-related">
          <h3>More trips by group</h3>
          {audiences
            .filter((e) => e.slug !== p.slug)
            .map((e) => (
              <a key={e.slug} href={"/" + e.slug}>
                {e.title}
                <ArrowUpRight size={15} />
              </a>
            ))}
        </div>
      </div>
      <a
        className="vz-whatsapp"
        href={quote(p.title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} />
        Plan on WhatsApp
      </a>
    </main>
  );
}
