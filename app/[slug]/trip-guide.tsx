import {
  ArrowUpRight,
  MapPin,
  Plus,
  Phone,
  Route,
  Camera,
  CircleHelp,
  ListChecks,
} from "lucide-react";
import { phone, site } from "../data";
import { quote } from "../vizag-offers";
import { notes } from "./sightseeing";
import "./vizag-guide.css";
import "./trip-guide.css";

const photos: Record<number, string> = {
  0: "Araku Valley",
  1: "Lambasingi hills",
  2: "Maredumilli forest",
  4: "Vizag from Kailasagiri",
  5: "Araku highlands",
  6: "Inside Borra Caves",
  7: "Katiki Waterfalls",
};
export function TripLinks({ custom = false }: { custom?: boolean }) {
  return (
    <div
      className="trip-links"
      role="group"
      aria-label="Jump to trip information"
    >
      <a href="#itinerary">
        <Route />
        {custom ? "Trip ideas" : "Itinerary"}
      </a>
      <a href="#included">
        <ListChecks />
        {custom ? "Quote details" : "Inclusions"}
      </a>
      <a href="#places">
        <Camera />
        Sightseeing
      </a>
      <a href="#questions">
        <CircleHelp />
        FAQs
      </a>
    </div>
  );
}
type Props = {
  trip: { slug: string; name: string; price: number };
  pickup: string;
  stay?: string;
  extras: string;
  custom?: boolean;
};
export function TripGuide({
  trip,
  pickup,
  stay,
  extras,
  custom = false,
}: Props) {
  const { slug, name, price } = trip;
  const { photo, heading, sights, question, answer } = notes[slug];
  const qs = [
    [question, answer],
    price
      ? [
          "What is the starting price for two?",
          `${name} starts at ₹${price.toLocaleString("en-IN")} for two travellers. Ask for a written total for your dates, vehicle and group size before paying.`,
        ]
      : [
          "How is the price calculated?",
          "Your quote depends on the agreed route, dates, vehicle, room sharing and number of guests. Request a total for the group and an itemised list of optional costs.",
        ],
    [
      custom ? "Can we choose our pickup point?" : "Where does the trip start?",
      pickup,
    ],
    ...(stay ? [["Where do we stay overnight?", stay]] : []),
    [
      custom
        ? "What should we confirm in the quote?"
        : "Which costs should I check before booking?",
      extras,
    ],
  ];
  const url = site + "/" + slug;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": url + "#questions",
    url: url + "#questions",
    name: name + " FAQs",
    about: { "@id": url + "#trip" },
    mainEntity: qs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <div className="vg trip-guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section id="places" className="vg-split">
        <figure>
          <img
            loading="lazy"
            decoding="async"
            src={`/${photo}.webp`}
            srcSet={`/tour-${photo}.webp 760w, /${photo}.webp 1500w`}
            sizes="(max-width:870px) 90vw, 39vw"
            alt={photos[photo]}
          />
          <figcaption>
            <MapPin size={16} />
            {photos[photo]}
          </figcaption>
        </figure>
        <div>
          <div className="eyebrow">
            <i />
            {custom ? "Suggested sights" : "Sightseeing guide"}
          </div>
          <h2>{heading}</h2>
          {custom && (
            <p>
              Choose the stops you like. Your final route and inclusions depend
              on the agreed quote.
            </p>
          )}
          {sights.map(([place, copy], i) => (
            <div className="vg-stop" key={place}>
              <span>0{i + 1}</span>
              <div>
                <h3>{place}</h3>
                <p>{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="questions" className="vg-split">
        <div>
          <div className="eyebrow">
            <i />
            Before you book
          </div>
          <h2>
            Trip <em>FAQs</em>
          </h2>
          <p>
            Request a quote for <strong>{name}</strong>. Include your dates,
            group size and arrival time.
          </p>
          <div className="actions">
            <a
              href={quote(name)}
              className="pill"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a quote <ArrowUpRight size={16} />
            </a>
            {phone && (
              <a href={"tel:+" + phone}>
                <Phone size={15} />
                Call us
              </a>
            )}
          </div>
          <a href="/policies#cancellation">Cancellation policy ↗</a> ·{" "}
          <a href="/tour-packages">All packages ↗</a>
        </div>
        <div>
          {qs.map(([q, a],i) => (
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
  );
}
