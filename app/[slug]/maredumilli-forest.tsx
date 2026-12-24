import { ArrowUpRight } from "lucide-react";
import { forestOffers } from "../maredumilli-offers";

const days = [
  {
    photo: "river",
    alt: "River winding through the woods at Maredumilli",
    label: "Day 1 · Rajahmundry to Maredumilli",
    name: "A walk beside Pamuleru Vaagu",
    copy: "Leave Rajahmundry around 7 am and stop for breakfast on the way to your cottage. Spend the afternoon by the stream at Pamuleru Vaagu. Follow an open forest trail while there’s still daylight, then return to the cottage for dinner.",
  },
  {
    photo: "jalatarangini",
    alt: "Jalatarangini Waterfalls tumbling over rocks in Maredumilli",
    label: "Day 2 · Return to Rajahmundry",
    name: "Coffee gardens and Jalatarangini Falls",
    copy: "After breakfast, walk through Nandhanavanam and see how coffee grows beneath taller trees. Check which paths are open at Jalatarangini and Pamuleru before heading to the falls. Stop at Bapanamma Temple on the drive back to Rajahmundry.",
  },
];

export function MaredumilliForest() {
  return (
    <section id="forest" className="coast-story">
      <div className="eyebrow"><i />Two days from Rajahmundry</div>
      <h2>Forest streams <em>and a cottage stay</em></h2>
      <div className="coast-pair">
        {days.map((day) => (
          <div key={day.photo}>
            <img
              src={`/maredumilli-${day.photo}-640.webp`}
              srcSet={`/maredumilli-${day.photo}-640.webp 640w, /maredumilli-${day.photo}-1152.webp 1152w`}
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
        <a href={"/" + forestOffers[1].slug} className="pill">
          View the two-day tour <ArrowUpRight size={16} />
        </a>
        <details>
          <summary>Photo credits</summary>
          <p>Cropped and resized WebP photographs under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          {[
            ["Maredumilli","Forest road","Mohanrangaphotography"],
            ["MAREDUMILLI_-_river_from_the_falls","Forest river","S. Sri Harsha"],
            ["Jala_Tarangini_water_falls_at_Maredumilli","Jalatarangini Falls","Mahesh Pitani"]
          ].map(([file,title,author]) => <p key={file}><a href={"https://commons.wikimedia.org/wiki/File:"+file+".jpg"}>{title}</a> by {author}</p>)}
        </details>
      </div>
    </section>
  );
}
