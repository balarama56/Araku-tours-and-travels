import { TestimonialsPage, testimonialsMetadata } from "../testimonials-page";
import { FaqPage, faqMetadata } from "../faq-page";
import { HotelDirectory } from "../hotel-directory";
import { GroupPage } from "../group-page";
import { groupGuide } from "../group-guides";
import { PlacePage } from "../place-page";
import { placeGuides } from "../place-guides";
import { BookingPage } from "../booking-page";
import { bookingGuides, photoURL } from "../booking-guides";
import { entries, findEntry } from "../travel";
import { TravelPage } from "../travel-page";
import { vanjangiCollection, vanjangiOffers } from "../vanjangi-offers";
import { forestCollection, forestOffers } from "../maredumilli-offers";
import { notFound } from "next/navigation";
import { VizagPackages } from "./vizag-packages";
import { offers } from "../vizag-offers";
import { arakuCollection, arakuOffers } from "../vizag-araku";
import { hillCollection, hillOffers } from "../araku-offers";
import { sunriseCollection, sunriseOffers } from "../lambasingi-offers";
import { lambasingiCollection, coastalOffers } from "../lambasingi-catalogue";
import { VizagItinerary } from "./vizag-itinerary";
import { site, guidePlaces as places, tours } from "../data";
import { Destination } from "./destination";
import { TourDetail } from "./tour-detail";
import { guides } from "../guides";
type Props = { params: Promise<{ slug: string }> };
const all = [...places, ...tours];
export function generateStaticParams() {
  return [
    ...entries,
    ...all,
    ...offers,
    arakuCollection,
    ...arakuOffers,
    hillCollection,
    ...hillOffers,
    sunriseCollection,
    ...sunriseOffers,
    vanjangiCollection,
    forestCollection,
    lambasingiCollection,
    ...coastalOffers,
    ...forestOffers,
    ...vanjangiOffers,
  ].map(({ slug }) => ({ slug }));
}
function info(slug: string) {
  const p = all.find((s) => s.slug === slug);
  if (!p) notFound();
  const guide = guides[slug as keyof typeof guides];
  const title =
    "spots" in p
      ? guide.title
      : p.name + " | " + (p.days ? p.duration : "Custom Itinerary");
  const description = "spots" in p ? guide.description : p.intro;
  const path = "/" + slug;
  const image = "/" + ("photo" in p ? p.photo : p.image) + ".webp";
  return { p, guide, title, description, path, image };
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if(slug==="testimonials")return testimonialsMetadata;
  if(slug==="faqs")return faqMetadata;
  const page=findEntry(slug);
  if(page){
    const guide=bookingGuides[slug];
    const place=placeGuides[slug];
    const group=groupGuide(slug);
    const social={title:group?.title ?? place?.meta ?? guide?.title ?? page.title+" | Araku Tours & Travels",description:page.intro,images:[group ? "/"+group.hero+".webp" : place ? "/places/"+slug+".webp" : guide ? photoURL(guide.photo[0]) : "/tour-"+page.image+".webp"]};
    return {title:social.title,description:page.intro,alternates:{canonical:"/"+slug},openGraph:{...social,url:"/"+slug},twitter:{...social,card:"summary_large_image"}};
  }
  if (slug === vanjangiCollection.slug) {
    const path = "/" + slug;
    const social = {
      title: `Vanjangi Tour Packages from Vizag | From ₹${vanjangiOffers[0].price.toLocaleString("en-IN")}`,
      description:
        "Compare 2 to 5-day Vanjangi sunrise tours from Vizag. See fares per couple, stays near Araku, jeep transfer details and routes through Lambasingi.",
      images: ["/1.webp"],
    };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  if (slug === forestCollection.slug) {
    const path = "/" + slug;
    const social = {
      title: `Maredumilli Tour Packages from Rajahmundry | From ₹${forestOffers[0].price.toLocaleString("en-IN")}`,
      description:
        "Compare Maredumilli tours from Rajahmundry by private cab. See prices for two, waterfall stops, cottage meals and a four-day route via Lambasingi and Araku to Vizag.",
      images: ["/2.webp"],
    };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  if (slug === sunriseCollection.slug || slug === lambasingiCollection.slug) {
    const path = "/" + slug;
    const social =
      slug === lambasingiCollection.slug
        ? {
            title: `Lambasingi Tour Packages from Vizag | From ₹${sunriseOffers[0].price.toLocaleString("en-IN")}`,
            description:
              "Compare seven Lambasingi tours from Vizag for 2 to 6 days. See prices per couple, Araku stays, sunrise viewpoints, Thajangi Reservoir and optional Vizag sightseeing.",
            images: ["/1.webp"],
          }
        : {
            title: `Araku Lambasingi Tour Packages | 2 to 4 Days from ₹${sunriseOffers[0].price.toLocaleString("en-IN")}`,
            description:
              "Compare 2 to 4-day Araku and Lambasingi tours from Vizag by private cab. See prices for two, overnight stays, Borra Caves and sunrise options at Madagada.",
            images: ["/1.webp"],
          };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  if (slug === hillCollection.slug) {
    const path = "/" + slug;
    const social = {
      title: `Araku Tour Packages from Vizag | 1 to 3 Days from ₹${hillOffers[0].price.toLocaleString("en-IN")}`,
      description:
        "Compare 1, 2 and 3-day Araku Valley tours from Vizag by private cab. See couple prices, hotel nights and stops at Borra Caves, coffee plantations and Chaparai.",
      images: ["/0.webp"],
    };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  if (slug === arakuCollection.slug) {
    const path = "/" + slug;
    const social = {
      title: `Vizag Araku Tour Packages | 1 to 5 Days from ₹${arakuOffers[0].price.toLocaleString("en-IN")}`,
      description:
        "Compare Vizag to Araku Valley tours by private cab. Check prices per couple, hotel nights, Borra Caves visits and which trips include Madagada sunrise.",
      images: ["/hero.webp"],
    };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  const offer = [
    ...offers,
    ...arakuOffers,
    ...hillOffers,
    ...sunriseOffers,
    ...coastalOffers,
    ...forestOffers,
    ...vanjangiOffers,
  ].find((o) => o.slug === slug);
  if (offer) {
    const path = "/" + slug;
    const social = {
      title:
        offer.name +
        " | Itinerary from ₹" +
        offer.price.toLocaleString("en-IN"),
      description: offer.detail,
      images: [
        forestOffers.some((o) => o.slug === slug)
          ? "/2.webp"
          : [...sunriseOffers, ...coastalOffers, ...vanjangiOffers].some(
                (o) => o.slug === slug,
              )
            ? "/1.webp"
            : hillOffers.some((o) => o.slug === slug)
              ? "/0.webp"
              : "/hero.webp",
      ],
    };
    return {
      title: social.title,
      description: social.description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  const { title, description, path, image } = info(slug);
  if (path === "/vizag-tour-packages") {
    const title = `Vizag Tour Packages | 1 to 3 Days from ₹${offers[0].price.toLocaleString("en-IN")} per Couple`;
    const description =
      "Compare Vizag tour packages for 1, 2 or 3 days by private cab. See couple prices, hotel stays, airport pickup and stops from RK Beach to Kailasagiri and Yarada.";
    const social = { title, description, images: ["/hero.webp"] };
    return {
      title,
      description,
      alternates: { canonical: path },
      openGraph: { ...social, url: path, type: "website" },
      twitter: { ...social, card: "summary_large_image" },
    };
  }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [image],
      siteName: "Araku Tours & Travels",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const page=findEntry(slug);
  const group=groupGuide(slug);
  if(page && group)return <GroupPage page={page} guide={group}/>;
  if(page && placeGuides[slug])return <PlacePage page={page} guide={placeGuides[slug]}/>;
  if(slug==="testimonials")return <TestimonialsPage/>;
  if(slug==="faqs")return <FaqPage/>;
  if(page && slug==="hotel-booking")return <HotelDirectory page={page}/>;
  if(page && bookingGuides[slug])return <BookingPage page={page} guide={bookingGuides[slug]}/>;
  if(page)return <TravelPage page={page}/>;
  if (slug === vanjangiCollection.slug)
    return <VizagPackages hills sunrise vanjangi />;
  if (slug === forestCollection.slug) return <VizagPackages hills forest />;
  if (slug === arakuCollection.slug) return <VizagPackages valley />;
  if (slug === sunriseCollection.slug) return <VizagPackages hills sunrise />;
  if (slug === lambasingiCollection.slug)
    return <VizagPackages hills sunrise lambasingi />;
  if (slug === hillCollection.slug) return <VizagPackages hills />;
  const offer = [
    ...offers,
    ...arakuOffers,
    ...hillOffers,
    ...sunriseOffers,
    ...coastalOffers,
    ...forestOffers,
    ...vanjangiOffers,
  ].find((o) => o.slug === slug);
  if (offer) return <VizagItinerary offer={offer} />;
  const { p, description, path, image } = info(slug);
  const url = site + path;
  if (path === "/vizag-tour-packages") return <VizagPackages />;
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: ["Home", p.name].map((name, i) => ({
      "@type": "ListItem",
      name,
      position: i + 1,
      item: i ? url : site,
    })),
  };
  const entity = {
    "@type": "route" in p ? "TouristTrip" : "TouristDestination",
    "@id": url + ("route" in p ? "#trip" : "#destination"),
    name: p.name,
    url,
    description,
    image: site + image,
    ...("route" in p
      ? {
          provider: {
            "@type": "TravelAgency",
            "@id": site + "/#agency",
            name: "Araku Tours & Travels",
            url: site,
          },
          ...(p.price
            ? {
                offers: {
                  "@type": "Offer",
                  url,
                  priceCurrency: "INR",
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: p.price,
                    priceCurrency: "INR",
                    description: "Starting price for two guests",
                  },
                },
              }
            : {}),
          ...(p.stops.length
            ? {
                itinerary: {
                  "@type": "ItemList",
                  itemListElement: p.stops.map((stop, j) => ({
                    "@type": "ListItem",
                    position: j + 1,
                    name: (p.days ? "Day " : "Step ") + (j + 1),
                    description: stop,
                    url: url + "#day-" + (j + 1),
                  })),
                },
              }
            : {}),
        }
      : {
          ...(slug === "vizag"
            ? {
                alternateName: "Visakhapatnam",
                subjectOf: { "@id": url + "#places" },
              }
            : {}),
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Andhra Pradesh",
          },
        }),
  };
  return (
    <main className={"spots" in p ? "vz destination" : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [crumbs, entity],
          }).replace(/</g, "\\u003c"),
        }}
      />
      {"spots" in p ? (
        <Destination place={p} slug={slug as keyof typeof guides} />
      ) : (
        <TourDetail tour={p} />
      )}
    </main>
  );
}
