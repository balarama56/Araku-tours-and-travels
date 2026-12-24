import { ArrowUpRight } from "lucide-react";
import { vanjangiOffers } from "../vanjangi-offers";

const days = [
  {
    photo: 5,
    alt: "Golden fields below the hills of Araku Valley",
    label: "Day 1 · Vizag to Araku",
    name: "Caves, coffee and a night in the valley",
    copy: "Start on the Borra Caves road, then follow the hills past Galikonda to the coffee plantations. Save the afternoon for Araku’s museums and Padmapuram Gardens. Before turning in, check when your driver will meet you for the trip to Vanjangi.",
  },
  {
    photo: 9,
    alt: "Low clouds drifting between the green hills of Vanjangi near Paderu",
    label: "Day 2 · Vanjangi and Paderu",
    name: "The last walk before sunrise",
    copy: "Leave the hotel in the dark and change to a local jeep for the approach to the hill. Walk the final stretch to the viewpoint. As daylight spreads across the valley, look for the patches of farmland below. Visit Modakondamma Temple in Paderu before returning to Vizag.",
  },
];

export function VanjangiHills() {
  return (
    <section id="ridge" className="coast-story">
      <div className="eyebrow"><i />Two days from Vizag</div>
      <h2>From Araku Valley <em>to Vanjangi at dawn</em></h2>
      <div className="coast-pair">
        {days.map((day) => (
          <div key={day.photo}>
            <img
              src={`/tour-${day.photo}.webp`}
              srcSet={`/tour-${day.photo}.webp 760w, /${day.photo}.webp 1500w`}
              sizes="(max-width:740px) 90vw, 42vw"
              loading="lazy" decoding="async" alt={day.alt}
            />
            <div className="eyebrow">{day.label}</div>
            <h3>{day.name}</h3>
            <p>{day.copy}</p>
          </div>
        ))}
      </div>
      <div className="coast-actions">
        <a href={"/" + vanjangiOffers[0].slug} className="pill">
          View the two-day tour <ArrowUpRight size={16} />
        </a>
        <details>
          <summary>Photo credits</summary>
          <p>Resized WebP photographs under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          {[
            ["Sunrise_from_the_Vanjangi_hill_top","Vanjangi sunrise","iMahesh"],
            ["Scenic_view_in_Araku_Valley","Araku Valley","Raj"],
            ["Vanjangi_hills_-_paderu_-_andhrapradesh_(4)","Vanjangi hills","Muralikrishna m"]
          ].map(([file,title,author]) => <p key={file}><a href={"https://commons.wikimedia.org/wiki/File:"+file+".jpg"}>{title}</a> by {author}</p>)}
        </details>
      </div>
    </section>
  );
}
