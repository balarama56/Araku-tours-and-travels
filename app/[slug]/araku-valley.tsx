import { ArrowUpRight } from "lucide-react";
import { hillOffers } from "../araku-offers";

const days = [
  {
    photo: 6,
    alt: "Limestone formations inside Borra Caves",
    label: "Day 1 · Vizag to Araku",
    name: "From the caves to coffee country",
    copy: "After Dumuku and Pets and Wings, descend into Borra Caves. Back in daylight, look down over the hills from Galikonda before getting closer to the coffee plants at Ananthagiri. Spend the evening at the Tribal Museum and Coffee House, then stay overnight in Araku.",
  },
  {
    photo: 5,
    alt: "Green slopes and fields in Araku Valley",
    label: "Day 2 · Araku to Vizag",
    name: "Garden paths and the rocks of Chaparai",
    copy: "Walk through Padmapuram Gardens while the morning is cool. Visit the chocolate factory before leaving town for Pine Valley Viewpoint. At Chaparai, look for the shallow channels the stream has carved into the rock. Leave time for the drive back to Vizag if you have a train to catch.",
  },
];

export function ArakuValley() {
  return (
    <section id="valley" className="coast-story">
      <div className="eyebrow"><i />Two days from Vizag</div>
      <h2>From Borra Caves <em>to Chaparai</em></h2>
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
        <a href={"/" + hillOffers[1].slug} className="pill">
          View the two-day tour <ArrowUpRight size={16} />
        </a>
        <details>
          <summary>Photo credits</summary>
          <p>Resized WebP photographs under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          {[
            ["Araku-valley","Araku Valley","Eswararaokenguva"],
            ["Katiki_Waterfall","Katiki Waterfall","Arkadeep Meta"],
            ["Inside_borra_caves","Borra Caves","Imahesh3847"],
            ["Scenic_view_in_Araku_Valley","Valley view","Raj"]
          ].map(([file,title,author]) => <p key={file}><a href={"https://commons.wikimedia.org/wiki/File:"+file+".jpg"}>{title}</a> by {author}</p>)}
        </details>
      </div>
    </section>
  );
}
