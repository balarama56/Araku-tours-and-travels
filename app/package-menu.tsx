import { ArrowUpRight, ChevronDown, Map } from "lucide-react";
import { AudienceMenu } from "./travel-menu";
import { specials } from "./specials";
import { tours } from "./data";
import { offers } from "./vizag-offers";
import { arakuOffers, arakuCollection } from "./vizag-araku";
import { hillOffers, hillCollection } from "./araku-offers";
import { sunriseOffers, sunriseCollection } from "./lambasingi-offers";
import { coastalOffers, lambasingiCollection } from "./lambasingi-catalogue";
import { forestOffers, forestCollection } from "./maredumilli-offers";
import { vanjangiOffers, vanjangiCollection } from "./vanjangi-offers";

export const groups = [
  { slug: "vizag-tour-packages", name: "Vizag", image: 4, trips: offers },
  { ...arakuCollection, name: "Vizag & Araku", image: 5, trips: arakuOffers },
  { ...hillCollection, name: "Araku Valley", image: 0, trips: [...hillOffers,...specials] },
  {
    ...sunriseCollection,
    name: "Araku & Lambasingi",
    image: 6,
    trips: sunriseOffers,
  },
  {
    ...lambasingiCollection,
    name: "Lambasingi",
    image: 1,
    trips: coastalOffers,
  },
  { ...vanjangiCollection, name: "Vanjangi", image: 3, trips: vanjangiOffers },
  { ...forestCollection, name: "Maredumilli", image: 2, trips: forestOffers },
];
export const more = tours.filter((t) => t.slug !== "vizag-tour-packages");
export function PackageMenu() {
  return (
    <>
      <a className="pm-all" href="/tour-packages">
        <Map size={19} aria-hidden />
        All tour packages <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-grid">
        {groups.map((g) => (
          <a key={g.slug} href={"/" + g.slug}>
            <img
              src={"/tour-" + g.image + ".webp"}
              alt=""
              width="46"
              height="38"
              loading="lazy"
            />
            {g.name}
          </a>
        ))}
        <a className="pm-plan" href="/#plan">
          Build your own trip <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <AudienceMenu />
      <details className="pm-more">
        <summary>
          Individual itineraries <ChevronDown size={16} aria-hidden />
        </summary>
        {[
          ...groups,
          { slug: "more", name: "More tours & custom trips", trips: more },
        ].map((g) => (
          <div key={g.slug}>
            <strong>{g.name}</strong>
            {g.trips.map((t) => (
              <a key={t.slug} href={"/" + t.slug}>
                {t.name}
              </a>
            ))}
          </div>
        ))}
      </details>
    </>
  );
}
