import { vanjangiCollection, vanjangiOffers } from "./vanjangi-offers";
import { site, guidePlaces as places, tours } from "./data";
import { forestCollection, forestOffers } from "./maredumilli-offers";
import { offers } from "./vizag-offers";
import { arakuCollection, arakuOffers } from "./vizag-araku";
import { hillCollection, hillOffers } from "./araku-offers";
import { sunriseCollection, sunriseOffers } from "./lambasingi-offers";
import { lambasingiCollection, coastalOffers } from "./lambasingi-catalogue";
import { entries } from "./travel";
export default function sitemap() {
  return [
    { slug: "" },
    { slug: "policies" },
    { slug: "contact-us" },
    { slug: "gallery" },
    { slug: "about-us" },
    { slug: "destinations" },
    { slug: "places-to-visit" },
    { slug: "trips-by-group" },
    { slug: "services" },
    { slug: "tour-packages" },
    ...entries,
    ...places,
    ...tours,
    ...offers,
    arakuCollection,
    ...arakuOffers,
    hillCollection,
    ...hillOffers,
    sunriseCollection,
    ...sunriseOffers,
    lambasingiCollection,
    ...coastalOffers,
    vanjangiCollection,
    ...vanjangiOffers,
    forestCollection,
    ...forestOffers,
  ].map(({ slug }) => ({
    url: site + "/" + slug,
  }));
}
