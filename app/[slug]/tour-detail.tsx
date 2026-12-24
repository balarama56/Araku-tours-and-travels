import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { Cards, TourServices, WhatsAppBooking } from "../cards";
import { places, tours } from "../data";
import "./tour-detail.css";
import { TripGuide, TripLinks } from "./trip-guide";

type Tour = (typeof tours)[number];
export function TourDetail({ tour: t }: { tour: Tour }) {
  const overlap = (other: Tour) =>
    other.route.filter((id) => t.route.includes(id)).length;
  const related = tours
    .filter((o) => o.price && o.slug !== t.slug)
    .sort(
      (a, b) =>
        overlap(b) - overlap(a) ||
        Math.abs(a.days - t.days) - Math.abs(b.days - t.days),
    )
    .slice(0, 3)
    .map((o) => o.slug);
  return (
    <div className="trip-detail">
      <div className="detail-path">
        <a href="/">Home</a> / <a href="/tour-packages">Tour packages</a> /{" "}
        {t.name}
      </div>
      <section className="detail-top">
        <div className="detail-copy">
          <div className="detail-meta">
            {t.category}{" "}
            <span>
              <Clock3 size={14} />
              {t.days === 1 ? "Day Trip" : t.duration}
            </span>
          </div>
          <h1>{t.name}</h1>
          <p>{t.intro}</p>
          <div className="detail-price">
            {t.price ? (
              <>
                From <strong>₹{t.price.toLocaleString("en-IN")}</strong> for two
              </>
            ) : (
              <strong>Custom quote</strong>
            )}
          </div>
          <TourServices tour={t} />
          <div className="actions">
            <a className="pill" href={"/#plan-" + t.slug}>
              Plan this trip <ArrowUpRight size={16} />
            </a>
            <a href="#packages">Compare tours ↓</a>
          </div>
        </div>
        <div className="detail-photo">
          <img
            src={"/" + t.image + ".webp"}
            srcSet={
              "/tour-" + t.image + ".webp 760w, /" + t.image + ".webp 1500w"
            }
            sizes="(max-width:760px) 90vw, 48vw"
            alt=""
            fetchPriority="high"
          />
          <span>
            <MapPin size={16} />
            Pickup · {t.pickup}
          </span>
        </div>
      </section>
      <TripLinks custom={!t.days} />
      <div className="detail-grid">
        <section id="itinerary">
          <h2>{t.days ? "Day-by-day itinerary" : "Suggested itinerary"}</h2>
          <ol>
            {t.stops.map((stop, i) => (
              <li key={stop} id={"day-" + (i + 1)}>
                <strong>
                  {t.days ? "Day" : "Step"} {i + 1}
                </strong>
                <span>{stop}</span>
              </li>
            ))}
          </ol>
        </section>
        <section id="included">
          <h2>{t.price ? "Package details" : "What to confirm"}</h2>
          <p>{t.includes}</p>
          <small>
            Confirm the fare, stay, meals, entry fees and cancellation terms
            before paying.
          </small>
          <div className="detail-places">
            {(t.route.length ? t.route : [0, 1, 2, 3]).map((i) => (
              <a key={i} href={"/" + places[i].slug}>
                {places[i].name} ↗
              </a>
            ))}
          </div>
        </section>
      </div>
      <TripGuide
        trip={t}
        custom={!t.days}
        pickup={
          t.days
              ? "Pickup location — " +
              t.pickup +
              ". Share your arrival time and exact meeting point when you book."
            : "Yes. Send your preferred starting point, destination and return time so the team can confirm the vehicle and transfer cost."
        }
        extras={
          t.includes +
          " Ask for a breakdown of charges outside the agreed plan."
        }
      />
      <Cards related={related} />
      <a className="detail-all" href="/tour-packages">
        All tour packages ↗
      </a>
      <div className="detail-book">
        <div>
          <strong>{t.name}</strong>
          <span>{t.rate}</span>
        </div>
        <WhatsAppBooking tour={t} sticky />
      </div>
    </div>
  );
}
