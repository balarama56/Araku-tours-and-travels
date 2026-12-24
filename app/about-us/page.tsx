import {
  ArrowUpRight,
  BedDouble,
  CarFront,
  MapPin,
  MessageCircle,
  Plus,
  Route,
} from "lucide-react";
import { business, guidePlaces, phone, site } from "../data";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "../destinations/destinations.css";
import "./about.css";

const title = "About Araku Tours & Travels | Travel Agency in Visakhapatnam";
const description =
  "Meet Araku Tours & Travels, a Visakhapatnam travel agency planning private cab tours, hotel stays and sightseeing in Vizag, Araku Valley and the Eastern Ghats.";
const social = { title, description, images: ["/8.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: "/about-us" },
  openGraph: { ...social, url: "/about-us", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const routes = [
  {
    slug: "vizag",
    region: "Visakhapatnam",
    name: "A day on the coast",
    alt: "Vizag city and the coast seen from Kailasagiri",
    text: "If you have an evening train, we can keep the last stops close together. Visit the naval museums on Beach Road and leave time for a walk along RK Beach.",
  },
  {
    slug: "araku",
    region: "Araku Valley",
    name: "A night in the hills",
    alt: "Fields and wooded slopes in Araku Valley",
    text: "For a family visiting Borra Caves, we can split the drive over two days. Stay in Araku and give the children a morning at Padmapuram Gardens before the return trip.",
  },
  {
    slug: "maredumilli",
    region: "Maredumilli",
    name: "A forest weekend",
    alt: "A winding road beneath the trees in Maredumilli",
    text: "Starting in Rajahmundry? We can pair an afternoon at Pamuleru Vaagu with a cottage stay. The next morning leaves room for the coffee plantations and Jalatarangini Falls if access allows.",
  },
];
const services = [
  {
    Icon: CarFront,
    name: "Pickup and transport",
    text: "Tell us your train or flight time, how many people are coming and how much luggage you have. We’ll use those details to suggest a cab and a meeting point.",
  },
  {
    Icon: BedDouble,
    name: "Where to stay",
    text: "For sunrise at Vanjangi, we plan the previous night near Araku. For a morning at Thajangi Reservoir, we suggest staying near Lambasingi. That choice shapes the next day’s drive.",
  },
  {
    Icon: Route,
    name: "The daily route",
    text: "Share the sights you care about most and how far you’re comfortable walking. We’ll help you decide where to spend longer and which detours to leave open.",
  },
];
const questions = [
  [
    "Can I change a listed tour before booking?",
    "Yes. Send us the package name, your travel dates and the stops you want to add or skip. We’ll check how the changes affect driving time, hotel nights and the quote.",
  ],
  [
    "Can you help if our group has different walking needs?",
    "Tell us about stairs, uneven paths or long walks that might be difficult. For places such as Borra Caves and Vanjangi, we can discuss the approach and suggest alternatives before you choose a route.",
  ],
  [
    "What should I check in my quote?",
    "Check the vehicle, room arrangements, meals, pickup and final drop. Ask which entry tickets and local jeep transfers are separate, especially if you plan to visit Katiki Waterfalls or Vanjangi.",
  ],
  [
    "Does sending a WhatsApp request confirm my trip?",
    "A request starts the conversation. Confirm availability for your dates, review the itinerary and payment terms, and ask for written booking confirmation before travelling.",
  ],
];

const url = site + "/about-us";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      url,
      name: title,
      description,
      mainEntity: {
        "@type": "TravelAgency",
        "@id": site + "/#agency",
        name: "Araku Tours & Travels",
        url: site,
        image: site + "/4.webp",
        areaServed: "Andhra Pradesh, India",
        address: business.address,
        email: business.email,
        sameAs: [business.instagram],
        ...(phone ? { telephone: "+" + phone } : {}),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "About Us"].map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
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

export default function AboutUs() {
  return (
    <main className="vz destination-index">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet="/tour-8.webp" />
          <img
            src="/8.webp"
            alt="Travellers watching the sun rise above the clouds at Vanjangi"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Visakhapatnam, India
          </div>
          <h1>About Us</h1>
          <p>
            We’re Araku Tours &amp; Travels, a travel agency based in
            Visakhapatnam. We plan private cab trips, stays and sightseeing for
            couples, families and groups across Andhra Pradesh.
          </p>
          <div className="actions">
            <a className="pill" href="/#plan">
              Plan my trip <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="#questions">
              Talk to us
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">About Us</span>
        </div>
        <div>
          <a href="#routes">Our region</a>
          <a href="#inclusions">How we plan</a>
          <a href="#questions">Contact &amp; FAQs</a>
        </div>
      </div>
      <div className="vg">
        <section id="routes">
          <div className="eyebrow">
            <i />
            Araku Tours &amp; Travels
          </div>
          <h2>
            What would you like <em>more time for?</em>
          </h2>
          <p style={{ maxWidth: "68ch" }}>
            That’s one of the first things we ask. A few extra hours can mean a
            walk by the sea, a slower morning in the valley or an evening in a
            forest cottage. Here’s how we build a trip around those choices.
          </p>
          <div className="guide-grid">
            {routes.map(({ slug, region, name, alt, text }) => {
              const place = guidePlaces.find((p) => p.slug === slug)!;
              return (
                <a className="guide-tile" key={slug} href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`/tour-${place.photo}.webp`}
                      srcSet={`/tour-${place.photo}.webp 760w, /${place.photo}.webp 1500w`}
                      sizes="(max-width:700px) 90vw, (max-width:1000px) 60vw, 30vw"
                      alt={alt}
                    />
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <MapPin size={14} />
                      {region}
                    </div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <strong>
                      Explore {place.name} <ArrowUpRight size={16} />
                    </strong>
                  </div>
                </a>
              );
            })}
          </div>
          <details className="guide-credits">
            <summary>
              Photo credits <Plus size={16} />
            </summary>
            <p>
              Resized Wikimedia Commons photos under{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              .
            </p>
            {guidePlaces
              .filter(
                (p) =>
                  p.slug === "vanjangi" ||
                  routes.some((r) => r.slug === p.slug),
              )
              .map((p) => (
                <p key={p.slug}>
                  <a
                    href={
                      "https://commons.wikimedia.org/wiki/File:" +
                      p.file +
                      ".jpg"
                    }
                  >
                    {p.name}
                  </a>{" "}
                  by {p.author}
                </p>
              ))}
          </details>
        </section>
        <section id="inclusions">
          <div className="eyebrow">
            <i />
            How we plan
          </div>
          <h2>
            From your first pickup <em>to the ride home</em>
          </h2>
          <div className="vg-services">
            {services.map(({ Icon, name, text }) => (
              <div key={name}>
                <Icon size={25} aria-hidden />
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            <a href="/destinations" className="pill">
              All destinations <ArrowUpRight size={16} />
            </a>
            <a href="/tour-packages">Compare tour packages ↗</a>
          </div>
        </section>
        <section id="questions" className="vg-split">
          <div>
            <div className="eyebrow">
              <i />
              Contact our Vizag team
            </div>
            <h2>
              Before you <em>book</em>
            </h2>
            <p>{business.address}</p>
            <div className="actions">
              {phone && (
                <a className="pill" href={"tel:+" + phone}>
                  Call +{phone}
                </a>
              )}
              <a
                style={{ overflowWrap: "anywhere" }}
                href={"mailto:" + business.email}
              >
                {business.email}
              </a>
            </div>
            <p>{business.hours}</p>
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
        className="vz-whatsapp about-chat"
        aria-label="Chat on WhatsApp"
        href={quote("a trip in Andhra Pradesh")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        <span>Chat on WhatsApp</span>
      </a>
    </main>
  );
}
