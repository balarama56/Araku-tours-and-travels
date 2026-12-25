import { ArrowUpRight, MapPin, MessageCircle, Plus } from "lucide-react";
import { site } from "../data";
import { sightGroups } from "../travel-menu";
import { placeGuides } from "../place-guides";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "../destinations/destinations.css";

const title = "11 Places to Visit in Vizag & Araku Valley | Sightseeing Guide";
const description =
  "Compare 11 sightseeing stops in Vizag and Araku Valley, from RK Beach to Borra Caves. See photos, suggested visit lengths and ideas for combining stops.";
const path = "/places-to-visit";
const url = site + path;
const social = {
  title,
  description,
  images: ["/places/chaparai-waterfalls.webp"],
};
export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...social, url, type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const notes: Record<string, string> = {
  "borra-caves-tour":
    "Follow the stairs beneath the Ananthagiri Hills. Look for slender points of limestone overhead and thicker columns rising from the cave floor.",
  "katiki-waterfalls":
    "Leave room in your morning for the local transfer and the final walk to this narrow cascade. Confirm the trail is open before leaving Borra.",
  "coffee-plantation-tour":
    "Pause at a permitted viewpoint on the ghat road. Beneath the canopy, rows of glossy coffee bushes follow the slope of the hill.",
  "pets-and-wings-araku-valley":
    "Break up the winding drive with a short family stop. Let children spot colours and markings on the birds before heading to the caves.",
  "tribal-museum-araku":
    "Look for the tools, baskets and household objects in the village scenes. They offer a glimpse of everyday work in the Eastern Ghats.",
  "araku-coffee-museum":
    "Trace the journey from fruit to roasted bean, then ask which coffees are brewing. Pair this stop with the Tribal Museum while you’re in town.",
  "padmapuram-gardens":
    "Take a shaded stroll past planted beds and raised huts. If the garden train is running, leave time for a ride before checkout.",
  "araku-pinery":
    "Catch the first light between tall trunks. A short walk along the edge of the trees gives you a wide view of the wooded slope.",
  "chaparai-waterfalls":
    "Watch the stream fan out over broad rock shelves near Dumbriguda. Visit in daylight and check local access after heavy rain.",
  kailasagiri:
    "Find the white Shiva and Parvati statues, then head to the lookout to trace the curve of the bay. Check the ropeway schedule before the climb.",
  "rk-beach":
    "Start beside the INS Kursura submarine and follow the waterfront as evening sets in. Arrive earlier if you’d like to step inside the museums.",
};
const stops = sightGroups.flatMap((group) => group.links);
const questions = [
  [
    "How many places can I visit on a day trip from Vizag to Araku?",
    "Start with three priorities. For a first visit, try Borra Caves, a coffee viewpoint and one museum in Araku. Check your return time after lunch before adding a fourth stop.",
  ],
  [
    "Which waterfall fits better with my route?",
    "Katiki is closer to Borra Caves and can involve a local vehicle and a walk. Chaparai fits a drive out of Araku towards Dumbriguda and pairs well with the pinery. Access at either site can change after rain.",
  ],
  [
    "Which places work well for a slower afternoon in Araku?",
    "Keep the cab in town and visit the Tribal Museum and Coffee Museum together. For more time outdoors, choose a walk through Padmapuram Gardens instead of the second museum.",
  ],
  [
    "Can I visit the Vizag seafront on the day I return from Araku?",
    "If you reach Vizag by evening, a walk on RK Beach is an easy final stop. Save Kailasagiri and the naval museums for a longer city visit if your train or flight leaves that night.",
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
        numberOfItems: stops.length,
        itemListElement: stops.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "TouristAttraction",
            "@id": site + "/" + p.slug,
            name: p.title,
            url: site + "/" + p.slug,
            image: site + "/places/" + p.slug + ".webp",
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "Places to Visit"].map((name, i) => ({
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

export default function PlacesToVisit() {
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
          <source
            media="(max-width:740px)"
            srcSet="/places/chaparai-waterfalls-small.webp"
          />
          <img
            src="/places/chaparai-waterfalls.webp"
            alt={placeGuides["chaparai-waterfalls"].alt}
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Vizag & Araku Valley
          </div>
          <h1>Places to Visit</h1>
          <p>
            Walk the Vizag waterfront, step inside Borra Caves or follow the
            coffee road into Araku. Compare 11 stops and see how much time to
            set aside at each.
          </p>
          <div className="actions">
            <a className="pill" href="#guides">
              See all 11 places <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/tour-packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> /{" "}
          <span aria-current="page">Places to Visit</span>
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
            Sightseeing guides
          </div>
          <h2>
            Where to stop <em>along the way</em>
          </h2>
          <div className="guide-grid">
            {stops.map((p) => {
              const { slug } = p;
              const { time, area, alt } = placeGuides[slug];
              return (
                <a key={slug} className="guide-tile" href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`/places/${slug}-small.webp`}
                      alt={alt}
                    />
                    <span>{time}</span>
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <MapPin size={14} />
                      {area}
                    </div>
                    <h3>{p.title}</h3>
                    <p>{notes[slug]}</p>
                    <strong>
                      View guide <ArrowUpRight size={16} />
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
              Which places <em>fit your trip?</em>
            </h2>
            <p>
              The times shown are estimates for each visit. Allow extra time for
              the drive, entry queues and meals, especially if you have a train
              to catch.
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
        href={quote("sightseeing in Vizag and Araku Valley")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </main>
  );
}
