import { ArrowUpRight, MapPin, MessageCircle, Plus } from "lucide-react";
import { site } from "../data";
import { services } from "../travel-menu";
import { findEntry } from "../travel";
import { bookingGuides, photoURL } from "../booking-guides";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "../destinations/destinations.css";
import "../trips-by-group/groups.css";

const title =
  "Travel Services | Vizag & Kakinada Cabs, Bus Hire & Trip Planning";
const description =
  "Arrange a cab in Vizag or Kakinada, compare group vehicles from Vizag or plan your Araku stay and pickup together with the travel desk.";
const path = "/services";
const url = site + path;
const social = { title, description, images: ["/booking/hills.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...social, url, type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const notes: Record<string, [string, string, string]> = {
  "travel-desk": [
    "Trip planning",
    "Match your train or flight with hotel check-in and the drive into Araku. Ask the team to put your pickups, overnight stops and room choices into one plan.",
    "Visit the travel desk",
  ],
  "cab-service-in-vizag": [
    "Private cab",
    "Meet your driver at Vizag airport, spend a day along Beach Road or take the hill road to Borra Caves. Compare a single transfer with keeping a cab for several stops.",
    "See Vizag cab fares",
  ],
  "cab-services-in-kakinada": [
    "Station & city rides",
    "Choose Kakinada Town or Kakinada Port for your pickup. Add a hotel drop, a meeting across town or an onward drive and check how waiting time affects the fare.",
    "See Kakinada cab fares",
  ],
  "bus-travels-in-vizag": [
    "Group transport",
    "Choose a Tempo Traveller, minibus or coach for a wedding, college outing or office trip. Check seating, luggage space and parking at the final stop before you reserve.",
    "Compare group vehicles",
  ],
};
const cards = [findEntry("travel-desk")!, ...services].map(
  ({ slug, title }) => {
    const { location, photo } = bookingGuides[slug];
    const [label, copy, cta] = notes[slug];
    const [key, alt] =
      slug === "cab-service-in-vizag"
        ? ["/4", "View over Visakhapatnam from Kailasagiri"]
        : photo;
    return {
      slug,
      title,
      location,
      label,
      copy,
      cta,
      alt,
      image: photoURL(key),
      thumb: key.startsWith("/")
        ? "/tour-" + key.slice(1) + ".webp"
        : photoURL("sm-" + key),
    };
  },
);
const questions = [
  [
    "Should I book a transfer or keep a cab for the day?",
    "A transfer suits a direct journey from the station or airport to your hotel. For a museum visit, lunch and a beach stop, ask for a day rate with the included hours and kilometres. Compare it with the cost of individual rides.",
  ],
  [
    "Can I start in Kakinada and finish in Vizag?",
    "Send both addresses, your preferred departure time and any stops along the way. Ask for a one-way quote that states whether return kilometres, tolls and parking are included.",
  ],
  [
    "What if a coach cannot reach our hill hotel?",
    "Share the hotel entrance location before selecting a coach. Ask the operator to check the approach road and turning space. If a smaller vehicle is needed, confirm the meeting point, luggage transfer and cost for the last stretch.",
  ],
  [
    "Can the travel desk plan pickups for guests arriving separately?",
    "Send a list of arrival times, stations or terminals and passenger counts for each arrival. Ask for the cost of separate pickups and compare it with one shared departure, including any waiting charges.",
  ],
];
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url,
      name: title,
      description,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: cards.length,
        itemListElement: cards.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            "@id": site + "/" + p.slug,
            name: p.title,
            url: site + "/" + p.slug,
            image: site + p.image,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "Services"].map((name, i) => ({
        "@type": "ListItem",
        name,
        position: i + 1,
        item: i ? url : site + "/",
      })),
    },
    {
      "@type": "FAQPage",
      "@id": url + "#questions",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function Services() {
  return (
    <main className="vz destination-index group-index">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet="/booking/sm-hills.webp" />
          <img
            src="/booking/hills.webp"
            alt="Cars following a winding hill road through green plantations"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh
          </div>
          <h1>Services</h1>
          <p>
            From a station pickup in Kakinada to a coach trip from Vizag, choose
            a ride that fits your plans. For a longer stay in the hills, arrange
            your rooms and transport together.
          </p>
          <div className="actions">
            <a className="pill" href="#guides">
              Explore services <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/tour-packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">Services</span>
        </div>
        <div>
          <a href="#guides">Services</a>
          <a href="#questions">FAQs</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <div className="vg">
        <section id="guides">
          <div className="eyebrow">
            <i />
            Travel desk & transport
          </div>
          <h2>
            What do you <em>need for your trip?</em>
          </h2>
          <div className="guide-grid">
            {cards.map((p) => {
              const { slug } = p;

              return (
                <a key={slug} className="guide-tile" href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={p.thumb}
                      alt={p.alt}
                    />
                    <span>{p.label}</span>
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <MapPin size={14} />
                      {p.location}
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.copy}</p>
                    <strong>
                      {p.cta} <ArrowUpRight size={16} />
                    </strong>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <section id="questions" className="vg-split">
          <div>
            <div className="eyebrow">
              <i />
              Before you book
            </div>
            <h2>
              Planning <em>your pickup</em>
            </h2>
            <p>
              Share your pickup point, destination, travel date and number of
              bags for a more precise quote. If you need a room, include your
              check-in and checkout dates.
            </p>
            <div className="actions">
              <a className="pill" href="/contact-us">
                Send an enquiry <ArrowUpRight size={16} />
              </a>
            </div>
            <p>
              <a href="/faqs">All FAQs</a> ·{" "}
              <a href="/testimonials">Traveller feedback</a> ·{" "}
              <a href="/hotel-booking">Hotel bookings</a>
            </p>
          </div>
          <div>
            {questions.map(([q, a], i) => (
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
        href={quote("travel services in Andhra Pradesh")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Plan on WhatsApp
      </a>
    </main>
  );
}
