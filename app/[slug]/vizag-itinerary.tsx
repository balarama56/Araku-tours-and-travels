import { vanjangiCollection, vanjangiOffers } from "../vanjangi-offers";
import { forestCollection, forestOffers } from "../maredumilli-offers";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Hotel,
  CarFront,
  MessageCircle,
  Check,
} from "lucide-react";
import { type VizagOffer, offers, quote, fareFor } from "../vizag-offers";
import { arakuCollection, arakuOffers } from "../vizag-araku";
import {
  hillCollection as araku,
  hillOffers as arakuOnly,
} from "../araku-offers";
import { sunriseCollection, sunriseOffers } from "../lambasingi-offers";
import { lambasingiCollection, coastalOffers } from "../lambasingi-catalogue";
import { site } from "../data";
import "./vizag-packages.css";
import "./vizag-itinerary.css";
import { TripGuide, TripLinks } from "./trip-guide";

export function VizagItinerary({ offer: o }: { offer: VizagOffer }) {
  const vanjangi = vanjangiOffers.find((t) => t.slug === o.slug);
  const forest = forestOffers.find((t) => t.slug === o.slug);
  const dayTrip = o.days.length === 1;
  const coastal = coastalOffers.some((t) => t.slug === o.slug);
  const sunrise =
    !!vanjangi || coastal || sunriseOffers.some((t) => t.slug === o.slug);
  const hillCollection = vanjangi
      ? vanjangiCollection
      : forest
        ? forestCollection
        : coastal
          ? lambasingiCollection
          : sunrise
            ? sunriseCollection
            : araku,
    hillOffers = vanjangi
      ? vanjangiOffers
      : forest
        ? forestOffers
        : coastal
          ? coastalOffers
          : sunrise
            ? sunriseOffers
            : arakuOnly;
  const valley = "image" in o;
  const hills = hillOffers.some((t) => t.slug === o.slug);
  const transfers = forest
    ? forest.meals
      ? "Pickup and drop in Rajahmundry"
      : "Rajahmundry railway station pickup and drop at Vizag station or airport"
    : (sunrise && !coastal) || o.slug === "2-days-araku-tour-package"
      ? "Pickup in Vizag city, at the station or airport. Return to Vizag station or airport."
      : "Vizag pickup and drop in the city, at the railway station or airport";
  const hero = forest
    ? "/2.webp"
    : sunrise
      ? "/1.webp"
      : hills
        ? "/0.webp"
        : "/hero.webp";
  const url = site + "/" + o.slug;
  const booking = quote(o.name);
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": url + "#trip",
    name: o.name,
    url,
    description: o.detail,
    image: site + hero,
    provider: {
      "@type": "TravelAgency",
      "@id": site + "/#agency",
      name: "Araku Tours & Travels",
    },
    itinerary: {
      "@type": "ItemList",
      itemListElement: o.days.map((day, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: day.title,
        description: day.stops.map(([label]) => label).join(", "),
        url: url + "#day-" + (i + 1),
      })),
    },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: o.price,
        priceCurrency: "INR",
        description: "Starting fare per couple",
      },
    },
  };
  return (
    <main className="vz vz-trip">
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
            srcSet={
              forest
                ? "/preview-2.webp"
                : sunrise
                  ? "/preview-1.webp"
                  : hills
                    ? "/tour-0.webp"
                    : "/hero-small.webp"
            }
          />
          <img src={hero} alt="" fetchPriority="high" />
        </picture>
        <div className="copy">
          <a
            className="vz-back"
            href={
              hills
                ? "/" + hillCollection.slug + "#packages"
                : valley
                  ? "/" + arakuCollection.slug + "#packages"
                  : "/vizag-tour-packages#packages"
            }
          >
            <ArrowLeft size={15} />{" "}
            {hills
              ? hillCollection.name
              : valley
                ? arakuCollection.name
                : "Vizag Tour Packages"}
          </a>
          <h1>{o.name}</h1>
          <p>{o.detail}</p>
          <div className="actions">
            <a className="pill" href="#itinerary">
              View itinerary <ArrowDown size={15} />
            </a>
            <a
              className="pill glass"
              href={booking}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get quote <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="vi-wrap">
        <div className="vi-facts">
          <strong>{fareFor(o)}</strong>
          <span>
            <Clock3 />
            {o.duration}
          </span>
          <span>
            <Hotel />
            {o.stay}
          </span>
          <span>
            <CarFront />
            Private cab
          </span>
        </div>
        <TripLinks />
        <div className="vi-layout">
          <section id="itinerary">
            <div className="eyebrow">
              <i />
              {vanjangi
                ? "Vanjangi Hills"
                : forest
                  ? "Maredumilli"
                  : hills
                    ? sunrise
                      ? coastal
                        ? "Vizag, Araku & Lambasingi"
                        : "Araku & Lambasingi"
                      : "Araku Valley"
                    : valley
                      ? "Vizag & Araku Valley"
                      : "Visakhapatnam"}
            </div>
            <h2>Your itinerary</h2>
            {o.days.length > 1 && (
              <div
                className="day-links"
                aria-label="Jump to a day"
                role="group"
              >
                {o.days.map((day, i) => (
                  <a key={day.title} href={"#day-" + (i + 1)}>
                    Day {i + 1}
                  </a>
                ))}
              </div>
            )}
            {o.days.map((day, i) => (
              <article key={day.title} id={"day-" + (i + 1)}>
                <h3>
                  <span>Day {i + 1}</span>
                  {day.title}
                </h3>
                <ol>
                  {day.stops.map(([stop, text]) => (
                    <li key={stop}>
                      <h4>{stop}</h4>
                      <p>{text}</p>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </section>
          <section id="included" className="vi-summary">
            <h2>What’s included</h2>
            <ul>
              <li>
                <Check />
                {transfers}
              </li>
              <li>
                <Check />
                Private cab for the listed sightseeing stops
              </li>
              <li>
                <Check />
                Driver allowance, tolls and parking
              </li>
              <li>
                <Check />
                {forest || vanjangi
                  ? o.stay
                  : dayTrip
                    ? "Pickup and return in Vizag on the same day"
                    : o.stay + " with the selected hotel plan"}
              </li>
              {vanjangi?.breakfast && (
                <li>
                  <Check />
                  Breakfast on stay mornings
                </li>
              )}
              {forest?.meals && (
                <li>
                  <Check />
                  {forest.meals}
                </li>
              )}
            </ul>
            <h3>Extra costs &amp; access</h3>
            <p>
              {vanjangi
                ? "Local jeeps at Vanjangi and Katiki, admission tickets, activities and meals outside your plan cost extra. Confirm access and pickup times before departure."
                : forest?.meals
                  ? "Confirm the Rajahmundry pickup and drop points. Allow for entry tickets and personal expenses."
                  : "Budget separately for meals, entry tickets and personal expenses unless your quote includes them."}{" "}
              {dayTrip
                ? "There is no overnight stay."
                : "Confirm the hotel and room category for your dates."}
            </p>
            <p>
              {hills && !forest && !sunrise && "Train tickets are separate. "}
              {!vanjangi &&
                o.days.some((day) =>
                  day.stops.some((stop) => stop.join(" ").includes("Katiki")),
                ) &&
                "Confirm Katiki access and any local jeep fare before departure. "}
              Share your pickup point, group size and return time. Opening hours
              and traffic may affect the order of stops.
            </p>
            <a
              className="pill"
              href={booking}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a quote <ArrowUpRight size={16} />
            </a>
            <h3>
              {vanjangi
                ? "Other Vanjangi trips"
                : forest
                  ? "Other Maredumilli trips"
                  : hills
                    ? sunrise
                      ? coastal
                        ? "Other Lambasingi trips"
                        : "Other Araku & Lambasingi trips"
                      : "Other Araku trips"
                    : valley
                      ? "Other Vizag & Araku trips"
                      : "Other Vizag trips"}
            </h3>
            {(hills ? hillOffers : valley ? arakuOffers : offers)
              .filter((t) => t !== o)
              .map((t) => (
                <a key={t.slug} href={"/" + t.slug} className="vi-other">
                  {t.name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            {sunrise && !vanjangi && (
              <a
                href="/lambasingi-tour-packages#packages"
                className="place-link"
              >
                All Lambasingi packages ↗
              </a>
            )}
          </section>
        </div>
      </div>
      <TripGuide
        trip={o}
        pickup={transfers}
        stay={
          dayTrip
            ? undefined
            : o.stay + ". Confirm the property and room type for your dates."
        }
        extras={
          vanjangi
            ? "Allow for the Vanjangi jeep, any optional Katiki transfer, tickets and activities. " +
              (vanjangi.breakfast
                ? "Breakfast is included on stay mornings. Check other meals separately."
                : "Confirm meal charges with your hotel.")
            : forest?.meals
              ? forest.meals + " Allow for entry fees and personal purchases."
              : "Ask for admission charges and meal costs separately." +
                (o.days.some((d) =>
                  d.stops.some((s) => s.join(" ").includes("Katiki")),
                )
                  ? " A Katiki detour may require an extra local jeep fare."
                  : " Confirm the cost of any extra stops before changing the route.")
        }
      />
      <a
        className="vz-whatsapp"
        href={booking}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </main>
  );
}
