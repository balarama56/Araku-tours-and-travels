import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site } from "./data";
import { categories, entries, inventory, type Entry } from "./travel";
import { specials } from "./specials";
import { quote } from "./vizag-offers";
import { Reviews } from "./reviews";
import "./travel.css";

const faq = [
  [
    "What does a starting price cover?",
    "Check the unit beside each price. Standard tours usually show the fare for two, while family and group offers use the stated party size. Room type and travel dates can change the total.",
  ],
  [
    "Can we arrive by train?",
    "Yes. Share your station and arrival time. A train ride to Araku needs its own confirmed ticket unless your quote expressly includes it.",
  ],
  [
    "Which costs should I check?",
    "Ask for an itemised quote for rooms, meals, entry fees, driver allowance, tolls and parking. Local jeeps and optional waterfall visits may cost extra.",
  ],
  [
    "Can we adjust a sunrise visit?",
    "Agree on a backup with your driver the previous evening. Visibility, local access and road conditions can change the route.",
  ],
  [
    "Does an enquiry confirm a booking?",
    "No. Wait for written availability, the final price and payment and cancellation terms before making arrangements.",
  ],
];
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export function TravelPage({ page: p }: { page: Entry }) {
  const { slug, title, category } = p;
  const tour = specials.find((o) => o.slug === slug);
  const list = inventory[slug];
  const hotel = category === 3;
  const group = slug.includes("group-tour"),
    family = slug === "araku-family-package";
  const unit = hotel
    ? "night"
    : group
      ? "group of 8+"
      : family
        ? "family of 4–6"
        : "couple";
  const routeLinks = [
    "araku-one-day-tour-package",
    "2-days-araku-tour-package",
    "araku-lambasingi-2-days-tour-package",
    "araku-lambasingi-3-days-tour-package",
    group || family
      ? "vizag-and-araku-3-days-tour-package"
      : "araku-lambasingi-4-days-tour-package",
    "vizag-araku-lambasingi-5-days-tour-package",
  ];
  const url = site + "/" + slug;
  const schema = {
    "@context": "https://schema.org",
    "@type": tour
      ? "TouristTrip"
      : category === 5 && slug !== "blog"
        ? "Article"
        : "WebPage",
    name: title,
    headline: title,
    description: p.intro,
    url,
    image: site + "/tour-" + p.image + ".webp",
    ...(tour
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: tour.price,
            url,
          },
        }
      : {}),
  };
  return (
    <main className="desk">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="desk-top">
        <img src={"/tour-" + p.image + ".webp"} alt="" fetchPriority="high" />
        <div>
          <a
            href={
              category === 0
                ? "/"
                : category === 5 && slug !== "blog"
                  ? "/blog"
                  : "/travel-desk"
            }
          >
            Araku Tours &amp; Travels / {categories[category]}
          </a>
          <h1>{title}</h1>
          <p>{p.intro}</p>
          {tour && (
            <strong>
              From {money(tour.price)} per couple · {tour.duration}
            </strong>
          )}
        </div>
      </section>
      <div className="desk-wrap">
        <div className="desk-panel">
          <div>
            <strong>{tour ? tour.stay : "Planning your visit"}</strong>
            <p>{p.tips}</p>
          </div>
          <a className="desk-btn" href={quote(title)}>
            <MessageCircle size={17} /> WhatsApp enquiry
          </a>
        </div>
        {tour && (
          <>
            <h2>Day by day</h2>
            {tour.days.map(([heading, body], i) => (
              <article key={heading}>
                <small>Day {i + 1}</small>
                <h3>{heading}</h3>
                <p>{body}</p>
              </article>
            ))}
            <div className="desk-grid">
              <article>
                <h3>Included</h3>
                <p>{tour.includes}</p>
              </article>
              <article>
                <h3>Budget separately</h3>
                <p>{tour.extra}</p>
              </article>
            </div>
          </>
        )}
        {list && (
          <>
            <h2>{hotel ? "Where to stay" : "Compare routes"}</h2>
            <p>
              Starting rates per {unit}. Confirm dates, availability and the
              full amount before booking.
              {!hotel &&
                " Route links show the standard itinerary. Request the named offer for your party size."}
            </p>
            <div className="desk-grid">
              {list.map((item, i) => {
                const route = hotel
                  ? slug === "araku-hotels"
                    ? ["apple-resorts-araku", "hotel-rajadhani-grand-araku"][i]
                    : null
                  : routeLinks[i];
                return (
                  <article key={item.name}>
                    <small>{item.area || "From Vizag"}</small>
                    <h3>{item.name}</h3>
                    <strong>
                      From {money(item.price)} / {unit}
                    </strong>
                    <div className="desk-links">
                      {route && (
                        <a href={"/" + route}>
                          {hotel ? "View stay" : "See route"}
                        </a>
                      )}
                      <a href={quote(item.name + " (" + unit + ")")}>
                        Get quote ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
        {slug === "faqs" &&
          faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        {slug === "testimonials" && <Reviews />}
        {category !== 0 && (
          <div className="desk-links">
            <a href={"/" + p.route}>
              {p.route === "contact-us"
                ? "Share feedback"
                : p.route.replaceAll("-", " ")}{" "}
              ↗
            </a>
            <a href="/#plan">Build your own trip ↗</a>
          </div>
        )}
        {categories.map((label, i) => {
          if (!i || (category !== 0 && category !== i)) return null;
          const others = entries.filter(
            (e) => e.category === i && e.slug !== slug,
          );
          const cards =
            category === 0 || slug === "blog" || slug === "hotel-booking"
              ? others
              : others
                  .filter((e) => e.image === p.image)
                  .concat(others.filter((e) => e.image !== p.image))
                  .slice(0, 3);
          if (!cards.length) return null;
          return (
            <section key={label}>
              <h2>{label}</h2>
              <div className="desk-grid">
                {cards.map((e) => (
                  <a key={e.slug} className="desk-card" href={"/" + e.slug}>
                    <img
                      loading="lazy"
                      src={"/tour-" + e.image + ".webp"}
                      alt=""
                    />
                    <span>{e.title}</span>
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
