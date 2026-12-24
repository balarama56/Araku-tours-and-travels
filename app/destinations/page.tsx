import { ArrowUpRight, MapPin, MessageCircle, Plus } from "lucide-react";
import { guidePlaces, site } from "../data";
import { guides } from "../guides";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "./destinations.css";

const title = "Andhra Pradesh Destinations | Vizag, Araku & the Eastern Ghats";
const description =
  "Explore five destinations from Vizag and Rajahmundry. Compare beach days, coffee country, sunrise viewpoints and forest stays with practical sightseeing guides.";
const social = { title, description, images: ["/5.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: "/destinations" },
  openGraph: { ...social, url: "/destinations", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const notes = {
  vizag: [
    "Bay of Bengal",
    "1–3 days",
    "Look down on the crescent of the bay from Kailasagiri, then follow Beach Road to the submarine and aircraft museums.",
  ],
  araku: [
    "Coffee country",
    "1–3 days",
    "Descend into Borra Caves on the way to Araku. Stay overnight for a morning among the gardens and the rock pools at Chaparai.",
  ],
  lambasingi: [
    "Misty hills",
    "2–5 days",
    "Sleep close to the ridge for a dawn start. After sunrise, visit a seasonal strawberry farm or linger by Thajangi Reservoir.",
  ],
  maredumilli: [
    "Forest streams",
    "1, 2 or 4 days",
    "Follow the forest road from Rajahmundry to Pamuleru Vaagu. A cottage night leaves time for the gardens and Jalatarangini Falls.",
  ],
  vanjangi: [
    "Sunrise ridge",
    "2–5 days",
    "Take a jeep and walk the last stretch to the viewpoint above Paderu. Watch the ridgelines emerge, then visit Modakondamma Temple.",
  ],
};

const questions = [
  [
    "Which destination fits a single day from Vizag?",
    "Choose Vizag for a shorter drive between the coast, hill park and naval museums. Choose Araku if you prefer the mountain road, caves and coffee plantations and can leave early.",
  ],
  [
    "Should I choose Vanjangi or Lambasingi for sunrise?",
    "Vanjangi suits travellers who want a jeep transfer and a walk to the ridge. Lambasingi pairs an early viewpoint visit with a slower morning by Thajangi Reservoir. Cloud cover varies at both places.",
  ],
  [
    "Can I combine Araku, Vanjangi and Lambasingi?",
    "The four-day route from Vizag spends two nights near Araku and one near Lambasingi. Madagada, Vanjangi and Lambasingi each get a separate morning. Add a fifth day if you also want the Vizag waterfront.",
  ],
  [
    "Where should I start for Maredumilli?",
    "The day trip and cottage stay both start and finish in Rajahmundry. The four-day route starts there too, then continues to Lambasingi and Araku before finishing in Vizag. Check your return station before booking.",
  ],
];

const url = site + "/destinations";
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
        numberOfItems: guidePlaces.length,
        itemListElement: guidePlaces.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "TouristDestination",
            "@id": site + "/" + p.slug + "#destination",
            name: p.name,
            url: site + "/" + p.slug,
            image: site + "/" + p.photo + ".webp",
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "Destinations"].map((name, i) => ({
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

export default function Destinations() {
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
          <source media="(max-width:740px)" srcSet="/tour-5.webp" />
          <img
            src="/5.webp"
            alt="Golden fields below the hills of Araku Valley"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh, India
          </div>
          <h1>Destinations</h1>
          <p>
            Start on the Vizag coast or take the forest road from Rajahmundry.
            Explore five places to visit in Andhra Pradesh and see which ones
            fit together in a single trip.
          </p>
          <div className="actions">
            <a className="pill" href="#guides">
              Explore guides <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/tour-packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">Destinations</span>
        </div>
        <div>
          <a href="#guides">Travel guides</a>
          <a href="#questions">FAQs</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <div className="vg">
        <section id="guides">
          <div className="eyebrow">
            <i />
            Destination guides
          </div>
          <h2>
            From the coast <em>to the Eastern Ghats</em>
          </h2>
          <div className="guide-grid">
            {guidePlaces.map((p) => {
              const slug = p.slug as keyof typeof notes;
              const [theme, days, copy] = notes[slug];
              return (
                <a key={slug} className="guide-tile" href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`/tour-${p.photo}.webp`}
                      srcSet={`/tour-${p.photo}.webp 760w, /${p.photo}.webp 1500w`}
                      sizes="(max-width:700px) 90vw, (max-width:1000px) 45vw, 36vw"
                      alt={guides[slug].alt}
                    />
                    <span>{days}</span>
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <MapPin size={14} />
                      {theme}
                    </div>
                    <h3>{p.name}</h3>
                    <p>{copy}</p>
                    <strong>
                      Explore {p.name} <ArrowUpRight size={16} />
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
            {[
              {
                file: "Scenic_view_in_Araku_Valley",
                name: "Araku fields",
                author: "Raj",
              },
              ...guidePlaces,
            ].map((p) => (
              <p key={p.file}>
                <a
                  href={
                    "https://commons.wikimedia.org/wiki/File:" + p.file + ".jpg"
                  }
                >
                  {p.name}
                </a>{" "}
                by {p.author}
              </p>
            ))}
          </details>
        </section>
        <section id="questions" className="vg-split">
          <div>
            <div className="eyebrow">
              <i />
              Before you book
            </div>
            <h2>
              Which places <em>fit your trip?</em>
            </h2>
            <p>
              The durations above cover the full tour, including travel and
              stops along the way. Use your arrival city and number of nights to
              narrow the choice.
            </p>
            <div className="actions">
              <a className="pill" href="/tour-packages">
                Compare tours <ArrowUpRight size={16} />
              </a>
            </div>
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
        href={quote("a trip in Andhra Pradesh")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </main>
  );
}
