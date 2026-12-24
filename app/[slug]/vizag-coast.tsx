import { ArrowUpRight } from "lucide-react";
import { offers } from "../vizag-offers";

const stops = [
  {
    photo: "rushikonda",
    alt: "Rushikonda Beach in Visakhapatnam",
    label: "Morning",
    name: "Rushikonda to Kailasagiri",
    copy: "Start at the water’s edge while the day is still cool. From the hill park, look for the bay you just walked along. If the ropeway queue is long, ask your driver about going up by road.",
  },
  {
    photo: "kursura",
    alt: "INS Kursura submarine museum on Vizag’s Beach Road",
    label: "Afternoon & evening",
    name: "The naval museums and RK Beach",
    copy: "Choose a museum first, while you still have time to get inside. If the group splits between the submarine and the aircraft, agree on a meeting point before a final walk along the promenade.",
  },
];

export function VizagCoast() {
  return (
    <section id="coast" className="coast-story">
      <div className="eyebrow">
        <i />
        One day in Visakhapatnam
      </div>
      <h2>
        From the northern bay <em>to Beach Road</em>
      </h2>
      <div className="coast-pair">
        {stops.map((s) => (
          <div key={s.photo}>
            <img
              src={"/vizag-" + s.photo + ".webp"}
              loading="lazy"
              decoding="async"
              alt={s.alt}
            />
            <div className="eyebrow">{s.label}</div>
            <h3>{s.name}</h3>
            <p>{s.copy}</p>
          </div>
        ))}
      </div>
      <div className="coast-actions">
        <a href={"/" + offers[0].slug} className="pill">
          View the Vizag Day Trip <ArrowUpRight size={16} />
        </a>
        <details>
          <summary>Photo credits</summary>
          <p>
            Resized WebP photographs under{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">
              CC BY-SA 4.0
            </a>{" "}
            from Wikimedia Commons.
          </p>
          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Vizag_View_from_Kailasagiri.jpg">
              Vizag from Kailasagiri
            </a>{" "}
            by Av9
          </p>
          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Rushikonda_Beach_Vizag.jpg">
              Rushikonda Beach
            </a>{" "}
            by Bhuvanpolaki
          </p>
          <p>
            <a href="https://commons.wikimedia.org/wiki/File:INS_Kursura_Submarine_Museum.jpg">
              INS Kursura
            </a>{" "}
            by Raja Ramakrishna Chinna Swamy Naidu
          </p>
        </details>
      </div>
    </section>
  );
}
