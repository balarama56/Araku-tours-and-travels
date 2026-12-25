import { vanjangiCollection, vanjangiOffers } from "../vanjangi-offers";
import { forestCollection, forestOffers } from "../maredumilli-offers";
import {
  ArrowUpRight,
  Clock3,
  ChevronDown,
  BedDouble,
  Utensils,
  House,
  CarFront,
  Camera,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { VizagCard } from "../cards";
import { offers as cityOffers, quote } from "../vizag-offers";
import { arakuOffers, arakuCollection } from "../vizag-araku";
import {
  hillCollection as araku,
  hillOffers as arakuOnly,
} from "../araku-offers";
import { sunriseCollection, sunriseOffers } from "../lambasingi-offers";
import {
  lambasingiCollection,
  lambasingiOffers,
} from "../lambasingi-catalogue";
import { site } from "../data";
import "./vizag-packages.css";
import { VizagGuide, VizagLinks } from "./vizag-guide";

export function VizagPackages({
  valley = false,
  hills = false,
  sunrise = false,
  lambasingi = false,
  forest = false,
  vanjangi = false,
}: {
  valley?: boolean;
  hills?: boolean;
  sunrise?: boolean;
  lambasingi?: boolean;
  forest?: boolean;
  vanjangi?: boolean;
}) {
  const hillCollection = vanjangi
      ? vanjangiCollection
      : forest
        ? forestCollection
        : lambasingi
          ? lambasingiCollection
          : sunrise
            ? sunriseCollection
            : araku,
    hillOffers = vanjangi
      ? vanjangiOffers
      : forest
        ? forestOffers
        : lambasingi
          ? lambasingiOffers
          : sunrise
            ? sunriseOffers
            : arakuOnly;
  const url =
    site +
    "/" +
    (hills
      ? hillCollection.slug
      : valley
        ? arakuCollection.slug
        : "vizag-tour-packages");
  const title = hills
    ? hillCollection.name
    : valley
      ? arakuCollection.name
      : "Vizag Tour Packages";
  const offers = hills ? hillOffers : valley ? arakuOffers : cityOffers;
  const guide = vanjangi
    ? "vanjangi"
    : forest
      ? "forest"
      : lambasingi
        ? "lambasingi"
        : sunrise
          ? "sunrise"
          : hills
            ? "araku"
            : valley
              ? "valley"
              : "city";
  return (
    <main className={vanjangi ? "vz vz-vanjangi" : "vz"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": url + "#packages",
            numberOfItems: offers.length,
            name: title,
            url,
            itemListElement: offers.map((o, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "TouristTrip",
                name: o.name,
                url: site + "/" + o.slug,
                description: o.detail,
                offers: {
                  "@type": "Offer",
                  priceCurrency: "INR",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: o.price,
                    priceCurrency: "INR",
                    description: "Starting fare per couple",
                  },
                },
              },
            })),
          }).replace(/</g, "\\u003c"),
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
          <img
            src={
              forest
                ? "/2.webp"
                : sunrise
                  ? "/1.webp"
                  : hills
                    ? "/0.webp"
                    : "/hero.webp"
            }
            alt=""
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            {forest
              ? "Maredumilli, Andhra Pradesh"
              : hills
                ? sunrise
                  ? "Eastern Ghats, Andhra Pradesh"
                  : "Araku Valley, Andhra Pradesh"
                : valley
                  ? "Coast to hills, Andhra Pradesh"
                  : "Visakhapatnam, Andhra Pradesh"}
          </div>
          <h1>{title}</h1>
          <p>
            {vanjangi
              ? `Watch sunrise over the Vanjangi hills on a private cab tour from Vizag, starting at ₹${vanjangiOffers[0].price.toLocaleString("en-IN")} per couple. Spend two or three days exploring Araku and Vanjangi, or add Madagada and Lambasingi on a four- or five-day trip.`
              : forest
                ? `Explore Maredumilli by private cab from Rajahmundry, starting at ₹${forestOffers[0].price.toLocaleString("en-IN")} per couple. Choose a day by the waterfalls, a night in a forest cottage or a four-day journey through Lambasingi and Araku to Vizag.`
                : hills
                  ? sunrise
                    ? lambasingi
                      ? `Choose from seven private cab tours from Vizag, starting at ₹${lambasingiOffers[0].price.toLocaleString("en-IN")} per couple. Travel through Araku in two to six days, with your last night in Lambasingi for sunrise and Thajangi Reservoir.`
                      : `Travel by private cab from Vizag through Araku’s coffee hills to Lambasingi, from ₹${sunriseOffers[0].price.toLocaleString("en-IN")} per couple. Choose two to four days for Borra Caves, Chaparai and sunrise over the Eastern Ghats.`
                    : `Explore Araku Valley by private cab from Vizag, starting at ₹${arakuOnly[0].price.toLocaleString("en-IN")} per couple. Visit Borra Caves and the coffee plantations in a day or stay one or two nights for Chaparai and Padmapuram Gardens.`
                  : valley
                    ? `Travel from Visakhapatnam to Araku Valley by private cab from ₹${arakuOffers[0].price.toLocaleString("en-IN")} per couple. Choose a day trip to Borra Caves or take up to five days for Vizag’s beaches, coffee estates and a night in the hills.`
                    : `Explore Visakhapatnam by private cab from ₹${cityOffers[0].price.toLocaleString("en-IN")} per couple. Choose a day by the sea or stay one or two nights for the harbour views and Bheemili coast.`}
          </p>
          <div className="actions">
            <a className="pill" href="#packages">
              Compare packages <ArrowUpRight size={16} />
            </a>
            <a
              className="pill glass"
              href={quote(valley || hills ? title : "a Vizag holiday")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a quote
            </a>
          </div>
        </div>
      </section>
      <VizagLinks kind={guide} />
      {hillCollection.slug==="araku-tour-packages" && hills && <div className="desk-links" style={{justifyContent:"center",padding:"0 5%"}}>
        <a href="/araku-honeymoon-package">Honeymoons</a><a href="/araku-couple-package">Couples</a>
        <a href="/araku-family-package">Families</a><a href="/araku-group-tour-package">Groups</a><a href="/araku-hotels">Araku hotels</a>
      </div>}
      <PackageGrid
        title={title}
        offers={offers}
        forest={forest}
        vanjangi={vanjangi}
        lambasingi={lambasingi}
        sunrise={sunrise}
        valley={valley}
      />
      <VizagGuide url={url} kind={guide} title={title} />
      <a
        className="vz-whatsapp"
        href={quote(title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Book on WhatsApp
      </a>
    </main>
  );
}

export function PackageGrid({
  title,
  offers,
  forest = false,
  vanjangi = false,
  lambasingi = false,
  sunrise = false,
  valley = false,
}: {
  title: string;
  offers: (typeof cityOffers)[number][] | typeof arakuOffers;
  forest?: boolean;
  vanjangi?: boolean;
  lambasingi?: boolean;
  sunrise?: boolean;
  valley?: boolean;
}) {
  return (
    <section id="packages" aria-label={"Compare " + title}>
      {offers.map((o, i) => {
        return (
          <VizagCard
            id={
              (vanjangi
                ? "vanjangi-"
                : forest
                  ? "maredumilli-"
                  : lambasingi
                    ? "lambasingi-"
                    : sunrise
                      ? "araku-lambasingi-"
                      : "vizag-") +
              (i + 1)
            }
            key={o.name}
          >
            <figure className="vz-image">
              {"image" in o ? (
                <img
                  loading="lazy"
                  decoding="async"
                  src={"/tour-" + o.image + ".webp"}
                  alt={o.photo}
                />
              ) : (
                <div role="img" aria-label={o.photo} />
              )}
              <figcaption>
                <Clock3 size={13} aria-hidden />
                {o.duration}
              </figcaption>
              {(vanjangi ? i === 0 || i === 2 : i === (valley ? 2 : 1)) && (
                <b>
                  <Sparkles size={12} aria-hidden />
                  Most popular
                </b>
              )}
            </figure>
            <div className="tour-body vz-content">
              <h2>
                <a href={"/" + o.slug}>{o.name}</a>
              </h2>
              <ul className="tour-services" aria-label="Package inclusions">
                {o.days.length > 1 && (
                  <li title={o.stay}>
                    {forest && i === 1 ? (
                      <>
                        <House size={17} strokeWidth={1.65} aria-hidden />
                        Cottage
                      </>
                    ) : (
                      <>
                        <BedDouble size={17} strokeWidth={1.65} aria-hidden />
                        Hotel
                      </>
                    )}
                  </li>
                )}
                <li>
                  <CarFront size={17} strokeWidth={1.65} aria-hidden />
                  Cab
                </li>
                <li>
                  <Camera size={17} strokeWidth={1.65} aria-hidden />
                  Sightseeing
                </li>
                {vanjangi && vanjangiOffers[i].breakfast && (
                  <li>
                    <Utensils size={17} strokeWidth={1.65} aria-hidden />
                    Breakfast
                  </li>
                )}
                {forest && forestOffers[i].meals && (
                  <li>
                    <Utensils size={17} strokeWidth={1.65} aria-hidden />
                    Meals
                  </li>
                )}
              </ul>
              <details>
                <summary>
                  <span className="vz-fare">
                    Starting from{" "}
                    <strong>₹{o.price.toLocaleString("en-IN")}</strong>/couple
                  </span>
                  <span className="tour-toggle">
                    Details <ChevronDown size={14} />
                  </span>
                </summary>
                <p>
                  <strong>Stay</strong> · {o.stay}
                </p>
                <p>
                  <strong>Best for</strong> · {o.best}
                </p>
              </details>
              <div className="tour-actions vz-buttons">
                <a className="tour-book" href={"/" + o.slug}>
                  View full package <ArrowUpRight size={14} aria-hidden />
                </a>
                <a
                  className="tour-chat"
                  href={quote(o.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} aria-hidden />
                  Get quote
                </a>
              </div>
            </div>
          </VizagCard>
        );
      })}
    </section>
  );
}
