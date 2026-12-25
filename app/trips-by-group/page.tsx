import { ArrowUpRight, Users, MessageCircle, Plus } from "lucide-react";
import { site } from "../data";
import { audiences, inventory } from "../travel";
import { groupGuide } from "../group-guides";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "../destinations/destinations.css";
import "./groups.css";

const title = "Trips by Group | Araku Honeymoon, Couple, Family & Group Tours";
const description =
  "Compare Araku trips from Vizag for honeymooners, couples, families and groups of eight or more. See starting fares, room options and sightseeing ideas.";
const path = "/trips-by-group";
const url = site + path;
const social = { title, description, images: ["/places/araku-pinery.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...social, url, type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const notes: Record<string, string> = {
  "araku-honeymoon-package":
    "Choose an evening in Araku for a quiet dinner or stay in Lambasingi to catch the first light together. Leave an afternoon free if you’re planning a surprise at the hotel.",
  "araku-couple-package":
    "Take a day away from Vizag for Borra Caves and the coffee road. With a night in the valley, you can start the next morning with a walk through Padmapuram Gardens.",
  "araku-family-package":
    "Mix a short stop at Pets and Wings with time in the gardens. For a trip with grandparents, choose a base near meals and check the walk from the cab to each attraction.",
  "araku-group-tour-package":
    "Bring friends, classmates or colleagues together at one pickup point in Vizag. Compare a day in the hills with a longer route that leaves time for a group sunrise outing.",
};
const groups = audiences.map(({ slug, title }) => {
  const { hero, alt, unit } = groupGuide(slug)!;
  return { slug, title, hero, alt, unit, offers: inventory[slug] };
});
const questions = [
  [
    "Should we choose a honeymoon or couple package?",
    "Both show fares for two people. Start with the honeymoon trips if you’re choosing a hotel around a celebration. The couple trips are a good starting point for comparing day trips and weekend stays. Ask for a separate price for any room decoration or special dinner.",
  ],
  [
    "How do we compare prices for different group sizes?",
    "Each card shows the lowest starting fare in that collection and the party size it covers. For a fair comparison, request totals for the same dates, room arrangements and pickup point before calculating a cost per traveller.",
  ],
  [
    "Which option should seven travellers choose?",
    "The family fares cover four to six people and the group fares start at eight. For seven, request a custom quote with your luggage count and room split so the team can price a suitable vehicle and stay.",
  ],
  [
    "What should we decide before asking for a route?",
    "Agree on your arrival and return times in Vizag, one stop everyone wants to see and how early the group can leave. Add any children’s ages and walking limits so the team can plan breaks and overnight stops.",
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
        numberOfItems: groups.length,
        itemListElement: groups.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CollectionPage",
            "@id": site + "/" + p.slug,
            name: p.title,
            url: site + "/" + p.slug,
            image: site + "/" + p.hero + ".webp",
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "Trips by Group"].map((name, i) => ({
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

export default function TripsByGroup() {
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
          <source
            media="(max-width:740px)"
            srcSet="/places/araku-pinery-small.webp"
          />
          <img
            src="/places/araku-pinery.webp"
            alt="Sunlight filtering through tall pine trees in Araku Valley"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Vizag & Araku Valley
          </div>
          <h1>Trips by Group</h1>
          <p>
            A sunrise for two, a family weekend or a coach full of friends. Find
            an Araku trip from Vizag that fits your group, your dates and your
            budget.
          </p>
          <div className="actions">
            <a className="pill" href="#guides">
              Compare trips <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/tour-packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">Trips by Group</span>
        </div>
        <div>
          <a href="#guides">Trip types</a>
          <a href="#questions">FAQs</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <div className="vg">
        <section id="guides">
          <div className="eyebrow">
            <i />
            Araku tours from Vizag
          </div>
          <h2>
            Who’s <em>travelling?</em>
          </h2>
          <div className="guide-grid">
            {groups.map((p) => {
              const { slug } = p;
              const price = Math.min(...p.offers.map((o) => o.price));
              return (
                <a key={slug} className="guide-tile" href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={"/tour-" + p.hero + ".webp"}
                      alt={p.alt}
                    />
                    <span>
                      From ₹{price.toLocaleString("en-IN")} / {p.unit}
                    </span>
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <Users size={14} />
                      {p.offers.length} packages
                    </div>
                    <h3>{p.title}</h3>
                    <p>{notes[slug]}</p>
                    <strong>
                      Compare packages <ArrowUpRight size={16} />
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
              Planning <em>together</em>
            </h2>
            <p>
              For a tailored quote, share your travel dates, headcount and
              preferred number of rooms. Confirm the vehicle, meals and entry
              fees before booking.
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
        href={quote("an Araku trip for my group")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Plan on WhatsApp
      </a>
    </main>
  );
}
