import { ArrowUpRight } from "lucide-react";
import { sunriseOffers } from "../lambasingi-offers";

const days = [
  {
    photo: 6,
    alt: "Illuminated limestone formations inside Borra Caves",
    label: "Day 1 · Vizag via Araku",
    name: "Through the caves and coffee hills",
    copy: "Start at Dumuku and Pets and Wings before exploring Borra Caves. Beyond Galikonda, the road passes the coffee plantations of Ananthagiri. Stop at Pine Valley and Chaparai, then check access to Kothapalli Falls before continuing to your overnight stay in Lambasingi.",
  },
  {
    photo: 3,
    alt: "Green hills rising above a valley stream near Lambasingi",
    label: "Day 2 · Lambasingi to Vizag",
    name: "First light on the ridge",
    copy: "Set out before dawn with a warm layer. Give the mist time to shift as the light reaches the slopes. If a strawberry farm is open, stop on your way to Thajangi. With an early train to catch, keep the reservoir visit short and agree on a departure time before you leave the car.",
  },
];

export function LambasingiSunrise() {
  return (
    <section id="sunrise" className="coast-story">
      <div className="eyebrow"><i />Two days from Vizag</div>
      <h2>From Borra Caves <em>to sunrise in Lambasingi</em></h2>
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
        <a href={"/" + sunriseOffers[0].slug} className="pill">
          View the two-day tour <ArrowUpRight size={16} />
        </a>
        <details>
          <summary>Photo credits</summary>
          <p>Resized WebP photographs under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          {[
            ["Lambasinghi_on_a_cloudy_day","Lambasingi","eclicks_by_bunny"],
            ["Inside_borra_caves","Borra Caves","Imahesh3847"],
            ["Valley_near_lambasinghi","Valley near Lambasingi","IM3847"]
          ].map(([file,title,author]) => <p key={file}><a href={"https://commons.wikimedia.org/wiki/File:"+file+".jpg"}>{title}</a> by {author}</p>)}
        </details>
      </div>
    </section>
  );
}
