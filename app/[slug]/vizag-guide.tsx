import { arakuGuide } from "./araku-guide";
import { sunriseGuide } from "./sunrise-guide";
import { lambasingiGuide } from "./lambasingi-guide";
import { maredumilliGuide } from "./maredumilli-guide";
import { vanjangiGuide } from "./vanjangi-guide";
import { catalogueGuide } from "../tour-packages/guide";
import {
  ArrowUpRight,
  CarFront,
  BedDouble,
  Tickets,
  Plus,
  Phone,
  MapPin,
} from "lucide-react";
import { phone, site } from "../data";
import { offers, quote } from "../vizag-offers";
import { arakuOffers } from "../vizag-araku";
import { valleyHighlights, valleyQuestions } from "./valley-guide";
import "./vizag-guide.css";

const highlights = [
  [
    "The waterfront in a day",
    "Rushikonda Beach and Kailasagiri give you two views of the same coast. On Beach Road, step inside the INS Kursura submarine and visit the TU-142 aircraft museum before a walk at RK Beach.",
  ],
  [
    "A second day for the harbour",
    "With a night in Vizag, you can visit Simhachalam Temple and spend time south of the harbour at Yarada Beach, the lighthouse and Dolphin’s Nose. The city circuit also adds Visakha Museum and Ramanaidu Studio.",
  ],
  [
    "More time on the north coast",
    "Two nights leave room for Bheemili Beach and Indira Gandhi Zoological Park. The seafront museums and VUDA Park get their own outing, so a family can enjoy the zoo without rushing to Beach Road.",
  ],
];
const questions = [
  [
    "How much does a Vizag tour cost for two?",
    offers
      .map((o) => o.name + " starts at ₹" + o.price.toLocaleString("en-IN"))
      .join(". ") +
      ". These are starting fares per couple. Your dates, vehicle and room selection determine the final quote.",
  ],
  [
    "Which Vizag package works for a weekend?",
    "Choose Vizag 2D/1N if you have two full sightseeing days. A late Saturday arrival and an early Sunday departure leave less time. In that case, ask for a shorter route built around the sights you most want to see.",
  ],
  [
    "Can I start at Visakhapatnam railway station or the airport?",
    "Yes. Share your train or flight number, scheduled arrival and preferred drop point. For a same-day trip, include your return departure time so the driver can plan the museum visits and return journey.",
  ],
  [
    "Can I book for children, senior travellers or a group?",
    "Ask for a group quote with the number of adults, children’s ages, luggage and rooms needed. Mention any difficulty with steps or longer walks so the team can suggest suitable stops and a vehicle.",
  ],
  [
    "What if the zoo or a museum is closed?",
    "Share the attractions you consider essential before booking. Ask the team to check opening days for your dates and agree on an alternative or a change in the order of visits.",
  ],
  [
    "How do I confirm my booking?",
    "Request a written quote with the pickup time, route, vehicle, hotel and room type, meals, tickets and final amount. Review the deposit and cancellation terms before you pay.",
  ],
];

const guides = {
  city: {
    route: "Vizag",
    packages: offers,
    photo: 4,
    alt: "Vizag’s curved coastline seen from Kailasagiri",
    caption: "Kailasagiri, Visakhapatnam",
    heading: "How many days do you need",
    highlights,
    questions,
    pickup:
      "Start at your city hotel, railway station or airport. Your fare covers the listed sightseeing route, driver allowance, tolls and parking, with a drop in Vizag.",
    stay: "The day trip returns the same evening. The two-day package includes one night in Vizag and the three-day package includes two. Confirm the hotel and room category for your dates.",
    extras:
      "Set aside a separate budget for meals, entry tickets, optional activities and personal expenses unless your written quote covers them. Check the cost of extra stops in advance.",
    prompt:
      "Already have your travel dates? Send your arrival time, group size and preferred sights for a tailored quote.",
  },
  valley: {
    route: "Vizag & Araku",
    packages: arakuOffers,
    photo: 0,
    alt: "Green fields below the hills of Araku Valley",
    caption: "Araku Valley, Eastern Ghats",
    heading: "How long should you spend",
    highlights: valleyHighlights,
    questions: valleyQuestions,
    pickup:
      "Choose pickup at your Vizag hotel, the railway station or the airport. Your private cab covers the listed stops and return to Vizag, including driver allowance, tolls and parking.",
    stay: "There’s no hotel on the day trip. The two-day plan includes a night in Vizag. On longer trips, the final night is in Araku and the earlier nights are in Vizag. Confirm both hotels before paying.",
    extras:
      "Allow for meals, cave and museum entry, personal expenses and optional local transfers unless your quote covers them. Ask for a breakdown if you want to add Katiki Waterfalls.",
    prompt:
      "Tell us when you reach Vizag, how many people are travelling and whether you want to wake up in Araku. We’ll help you choose a route.",
  },
  araku: arakuGuide,
  sunrise: sunriseGuide,
  lambasingi: lambasingiGuide,
  forest: maredumilliGuide,
  vanjangi: vanjangiGuide,
  catalogue: catalogueGuide,
};
type GuideProps = { kind: keyof typeof guides };
export function VizagLinks({ kind }: GuideProps) {
  return (
    <div className="vg-links">
      <div>
        <a href="/">Home</a> /{" "}
        {kind !== "catalogue" && (
          <>
            <a href="/tour-packages">Tour packages</a> /{" "}
          </>
        )}
        <span aria-current="page">
          {kind === "catalogue" ? "Tour packages" : guides[kind].route}
        </span>
      </div>
      <div>
        <a href="#places">
          {kind === "catalogue" ? "Route guide" : "Places covered"}
        </a>
        <a href="#inclusions">Inclusions</a>
        <a href="#questions">FAQs</a>
      </div>
    </div>
  );
}
export function VizagGuide({
  url,
  kind,
  title,
}: GuideProps & { url: string; title: string }) {
  const guide = guides[kind];
  const { route, packages, photo } = guide;
  const city = {
    "@type": "City",
    name: "Visakhapatnam",
    alternateName: "Vizag",
  };
  const hills = { "@type": "Place", name: "Araku Valley" };
  const mist = { "@type": "Place", name: "Lambasingi" };
  const destinations = {
    catalogue: { "@type": "AdministrativeArea", name: "Andhra Pradesh" },
    vanjangi: [{ "@type": "Place", name: "Vanjangi" }, hills, mist, city],
    city,
    valley: [city, hills],
    araku: hills,
    sunrise: [hills, mist],
    lambasingi: [mist, hills, city],
    forest: [
      { "@type": "Place", name: "Maredumilli" },
      { "@type": "City", name: "Rajahmundry" },
      mist,
      hills,
      city,
    ],
  };
  const hero = {
    catalogue: "hero",
    vanjangi: "1",
    city: "hero",
    valley: "hero",
    araku: "0",
    sunrise: "1",
    lambasingi: "1",
    forest: "2",
  };
  return (
    <div className="vg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": url + "#page",
            url,
            name: title,
            image: site + "/" + hero[kind] + ".webp",
            about: destinations[kind],
            mainEntity: { "@id": url + "#packages" },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                ["Home", site + "/"],
                ["Tour packages", site + "/tour-packages"],
                ...(kind === "catalogue" ? [] : [[route, url]]),
              ].map(([name, item], i) => ({
                "@type": "ListItem",
                name,
                item,
                position: i + 1,
              })),
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section id="places" className="vg-split">
        <figure>
          <img
            src={`/${photo}.webp`}
            srcSet={`/tour-${photo}.webp 760w, /${photo}.webp 1500w`}
            sizes="(max-width: 820px) 90vw, 42vw"
            alt={guide.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <MapPin size={16} />
            {guide.caption}
          </figcaption>
        </figure>
        <div>
          <div className="eyebrow">
            <i />
            {kind === "catalogue" ? "Route guide" : "Places covered"}
          </div>
          <h2>
            {guide.heading}{" "}
            <em>in {kind === "valley" ? "Vizag and Araku" : route}?</em>
          </h2>
          {guide.highlights.map(([heading, copy], i) => (
            <div className="vg-stop" key={heading}>
              <span>0{i + 1}</span>
              <div>
                <h3>{heading}</h3>
                <p>{copy}</p>
                <a href={"/" + packages[i].slug}>
                  {packages[i].name}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="inclusions">
        <div className="eyebrow">
          <i />
          Before you book
        </div>
        <h2>
          What’s included in your <em>{route} tour?</em>
        </h2>
        <div className="vg-services">
          <div>
            <CarFront />
            <h3>Private cab &amp; pickup</h3>
            <p>{guide.pickup}</p>
          </div>
          <div>
            <BedDouble />
            <h3>{kind === "forest" ? "Cottages & hotels" : "Hotel stays"}</h3>
            <p>{guide.stay}</p>
          </div>
          <div>
            <Tickets />
            <h3>
              {kind === "forest" ? "Meals & extra costs" : "Costs to allow for"}
            </h3>
            <p>{guide.extras}</p>
          </div>
        </div>
      </section>
      <section id="questions" className="vg-split">
        <div>
          <div className="eyebrow">
            <i />
            Trip planning
          </div>
          <h2>
            {route} tour <em>FAQs</em>
          </h2>
          <p>{guide.prompt}</p>
          <div className="actions">
            <a className="pill" href={quote("a private " + route + " tour")}>
              Request a quote <ArrowUpRight size={16} />
            </a>
            {phone && (
              <a href={"tel:+" + phone}>
                <Phone size={16} />
                Call us
              </a>
            )}
          </div>
          {kind === "catalogue" ? (
            <a href="/#plan">Plan my trip ↗</a>
          ) : kind === "forest" ? (
            <a href="/maredumilli">Maredumilli guide ↗</a>
          ) : kind === "sunrise" ||
            kind === "lambasingi" ||
            kind === "vanjangi" ? (
            <a href="/lambasingi">Lambasingi guide ↗</a>
          ) : kind === "araku" ? (
            <a href="/vizag-araku-tour-packages">Vizag &amp; Araku tours ↗</a>
          ) : (
            <a href="/vizag">Vizag travel guide ↗</a>
          )}{" "}
          ·{" "}
          {kind !== "city" && kind !== "catalogue" && (
            <>
              {kind === "forest" ? (
                <a href="/lambasingi">Lambasingi guide ↗</a>
              ) : (
                <a href="/araku">Araku Valley guide ↗</a>
              )}{" "}
              ·{" "}
            </>
          )}
          <a href="/policies#cancellation">Cancellation policy ↗</a>
        </div>
        <div>
          {guide.questions.map(([q, a]) => (
            <details key={q}>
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
