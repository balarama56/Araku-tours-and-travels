import {
  ArrowUpRight,
  ArrowDown,
  Phone,
  MessageCircle,
  ChevronDown,
  MapPin,
  BedDouble,
  CarFront,
  BusFront,
  Check,
} from "lucide-react";
import { phone, site } from "./data";
import { entries, inventory, type Entry } from "./travel";
import {
  bookingGuides,
  photoURL,
  type BookingGuide,
  hotelHighlights,
} from "./booking-guides";
import { stays, services } from "./travel-menu";
import "./[slug]/vizag-packages.css";
import "./booking-page.css";

const money = (n: number) => "₹" + n.toLocaleString("en-IN");
const hotelLinks: Record<string, string> = {
  "Apple Resorts": "apple-resorts-araku",
  "Hotel Rajadhani Grand": "hotel-rajadhani-grand-araku",
};
const mobilePhoto = (key: string) =>
  key.startsWith("/")
    ? key === "/maredumilli-river-1152"
      ? "/maredumilli-river-640.webp"
      : "/tour-" + key.slice(1) + ".webp"
    : photoURL("sm-" + key);

export function BookingPage({
  page: p,
  guide: g,
}: {
  page: Entry;
  guide: BookingGuide;
}) {
  const { slug, title } = p;
  const ride = p.category === 4;
  const desk = slug === "travel-desk";
  const directory = slug === "hotel-booking" || desk;
  const areas = desk
    ? [...services, entries.find((e) => e.slug === "hotel-booking")!]
    : stays;
  const hotels = inventory[slug];
  const url = site + "/" + slug;
  const [img, alt] = g.photo;
  const picture = photoURL(img);
  const Icon = ride
    ? slug.startsWith("bus")
      ? BusFront
      : CarFront
    : BedDouble;
  const ask = (name: string) =>
    desk
      ? "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(
          "Hello Araku Tours & Travels! Please help me plan my transport and accommodation.",
        )
      : "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(
          "Hello Araku Tours & Travels! Please check " +
            name +
            (ride
              ? ". I need a fare for my date, pickup, drop and passenger count, including any extra charges."
              : ". Please confirm availability, room options and the total with meals and taxes for my dates."),
        );
  const parents =
    ride || desk
      ? ["Services", "services"]
      : ["Hotel bookings", "hotel-booking"];
  const crumbs = [
    ["Home", ""],
    ...(slug !== "hotel-booking" ? [parents] : []),
    ...(g.gallery ? [["Araku hotels", "araku-hotels"]] : []),
    [title, slug],
  ];
  const items =
    hotels?.map((h) => h.name) ??
    (directory ? areas.map((s) => s.title) : g.options.map((o) => o[0]));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#page",
        url,
        name: g.title,
        description: p.intro,
        image: site + picture,
        breadcrumb: { "@id": url + "#trail" },
        mainEntity: { "@id": url + "#choices" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#trail",
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: site + "/" + path,
        })),
      },
      {
        "@type": "ItemList",
        "@id": url + "#choices",
        name: g.heading,
        numberOfItems: items.length,
        itemListElement: items.map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          url: url + "#option-" + (i + 1),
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
      ...(ride
        ? [
            {
              "@type": "Service",
              name: title,
              serviceType: title,
              areaServed: g.location,
              url,
              provider: {
                "@type": "TravelAgency",
                name: "Araku Tours & Travels",
                url: site,
                telephone: "+" + phone,
              },
            },
          ]
        : []),
    ],
  };
  return (
    <main className="vz stay">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet={mobilePhoto(img)} />
          <img
            src={picture}
            alt={alt}
            fetchPriority="high"
            style={{
              objectPosition:
                img === "coach"
                  ? "center bottom"
                  : img === "hills"
                    ? "center 68%"
                    : "center",
            }}
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            {g.location} ·{" "}
            {desk ? "Trip planning" : ride ? "Transport" : "Stays"}
          </div>
          <h1>{title}</h1>
          <p>{p.intro}</p>
          <div className="actions">
            <a className="pill" href="#choices">
              {desk
                ? "Explore services"
                : ride
                  ? "Compare rides"
                  : directory
                    ? "Explore stays"
                    : hotels
                      ? "Compare hotels"
                      : "Room options"}{" "}
              <ArrowDown size={16} />
            </a>
            <a className="pill glass" href={"tel:+" + phone}>
              <Phone size={15} /> Call us
            </a>
          </div>
        </div>
      </section>
      <div className="stay-content">
        <div className="stay-links" aria-label="Breadcrumb">
          {crumbs.map(([label, path], i) =>
            i === crumbs.length - 1 ? (
              <span key={path}>{label}</span>
            ) : (
              <a key={path} href={"/" + path}>
                {label} <span aria-hidden> / </span>
              </a>
            ),
          )}
        </div>
        <section id="choices">
          <div className="stay-label">
            <Icon size={17} />
            {desk
              ? "Transport & hotels"
              : ride
                ? "Routes & fares"
                : directory
                  ? "Four destinations"
                  : hotels
                    ? "Rates per night"
                    : "Stay options"}
          </div>
          <h2>{g.heading}</h2>
          {hotels && (
            <p>
              Compare starting rates for one night. Ask which amenities,
              transfers and meals are included for your dates.
            </p>
          )}
          <div className={"stay-grid" + (directory ? " stay-areas" : "")}>
            {directory
              ? areas.map((s, i) => {
                  const stay = bookingGuides[s.slug],
                    rate = desk
                      ? 0
                      : Math.min(...inventory[s.slug].map((h) => h.price));
                  return (
                    <a
                      key={s.slug}
                      id={"option-" + (i + 1)}
                      href={"/" + s.slug}
                      className="stay-area"
                    >
                      <img
                        src={mobilePhoto(stay.photo[0])}
                        alt={stay.photo[1]}
                        loading="lazy"
                      />
                      <div>
                        <h3>
                          {desk ? s.title : stay.location}{" "}
                          <ArrowUpRight size={20} />
                        </h3>
                        <p>{s.intro}</p>
                        <strong>
                          {desk
                            ? "View options"
                            : "From " + money(rate) + " / night"}
                        </strong>
                      </div>
                    </a>
                  );
                })
              : hotels
                ? hotels.map((h, i) => (
                    <article id={"option-" + (i + 1)} key={h.name}>
                      <small>
                        <MapPin size={14} />
                        {h.area}
                      </small>
                      <h3>{h.name}</h3>
                      <strong>From {money(h.price)} / night</strong>
                      <p>{hotelHighlights[h.name]}</p>
                      <div className="stay-actions">
                        {hotelLinks[h.name] && (
                          <a href={"/" + hotelLinks[h.name]}>View stay</a>
                        )}
                        <a href={ask(h.name + " in " + g.location)}>
                          Check dates <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  ))
                : g.options.map(([name, price, copy], i) => (
                    <article key={name} id={"option-" + (i + 1)}>
                      <small>
                        <Icon size={16} /> {ride ? "Ride" : "Stay"} 0{i + 1}
                      </small>
                      <h3>{name}</h3>
                      <strong>{price}</strong>
                      <p>{copy}</p>
                      <div className="stay-actions">
                        <a href={ask(title + " – " + name)}>
                          Request a quote <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  ))}
          </div>
          {(ride || desk) && (
            <p className="stay-caption">
              Transport photos are illustrative. Confirm your vehicle model,
              seats and luggage space with the operator.
            </p>
          )}
        </section>
        {g.gallery && (
          <div className="stay-gallery">
            {g.gallery.map(([file, caption]) => (
              <figure key={file}>
                <img
                  loading="lazy"
                  src={photoURL(file)}
                  srcSet={
                    mobilePhoto(file) + " 480w, " + photoURL(file) + " 940w"
                  }
                  sizes="(max-width:650px) 90vw, 45vw"
                  alt={caption}
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="stay-advice">
          <Check size={25} />
          <div>
            <h3>Before you book</h3>
            <p>{p.tips}</p>
          </div>
          <a href="/contact-us#enquiry">
            Send enquiry <ArrowUpRight size={16} />
          </a>
        </div>
        <section id="questions" className="stay-questions">
          <div>
            <div className="stay-label">Travel desk</div>
            <h2>Frequently asked questions</h2>
            <p>{title}</p>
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
        {desk && (
          <div className="stay-related">
            <h3>Trip ideas and guides</h3>
            {entries
              .filter(
                (e) => e.category === 1 || e.category === 2 || e.category === 5,
              )
              .map((e) => (
                <a key={e.slug} href={"/" + e.slug}>
                  {e.title} <ArrowUpRight size={14} />
                </a>
              ))}
          </div>
        )}
        <div className="stay-related">
          <h3>Plan the rest of your trip</h3>
          {g.links.map(([label, path]) => (
            <a key={path} href={"/" + path}>
              {label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>
      <a
        className="vz-whatsapp"
        href={ask(title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} />{" "}
        {desk
          ? "Chat on WhatsApp"
          : ride
            ? "Get a fare on WhatsApp"
            : "Check dates on WhatsApp"}
      </a>
    </main>
  );
}
