import { DirectoryPage } from "./directory-page";
import { bookingGuides, photoURL, mobilePhoto } from "./booking-guides";
import { properties, stays } from "./travel-menu";
import { inventory, type Entry } from "./travel";
import { site } from "./data";

const notes: Record<string, [string, string]> = {
  "vizag-hotels": [
    "Walk back from the promenade after dinner with a stay near RK Beach. For an early train, compare the morning drive from Beach Road with a room closer to the station.",
    "Compare Vizag hotels",
  ],
  "araku-hotels": [
    "Stay in town to explore the coffee and tribal museums on foot, or choose a hillside cottage for an afternoon on the porch. Check the distance to dinner before deciding.",
    "Explore valley stays",
  ],
  "lambasingi-hotels": [
    "Choose your overnight stop around the sunrise pickup. Ask where the driver will meet you in the dark and whether you can return for a hot breakfast.",
    "Find a sunrise stay",
  ],
  "maredumilli-hotels": [
    "Plan the drive from Rajahmundry so you arrive in daylight. Compare a room in town with a lodge near the forest trails, especially if you need dinner on arrival.",
    "Compare forest stays",
  ],
  "apple-resorts-araku": [
    "A short flight of steps leads to the raised cottages. Look through the lawn and walkway photos, then check the sleeping arrangements if you’re considering a tent instead.",
    "See cottages and camping",
  ],
  "hotel-rajadhani-grand-araku": [
    "Prefer an air-conditioned room in Araku? Compare the bedrooms and suites, including the sitting area, before deciding how much space your family needs.",
    "View rooms and suites",
  ],
};

const cards = [...stays, ...properties].map(({ slug, title }) => {
  const guide = bookingGuides[slug];
  const [key, alt] =
    slug === "araku-hotels"
      ? ["/0", "Green farmland and wooded hills in Araku Valley"]
      : guide.photo;
  const [copy, cta] = notes[slug];
  const rates = inventory[slug];
  const label = rates
    ? "From ₹" +
      Math.min(...rates.map((r) => r.price)).toLocaleString("en-IN") +
      " / night"
    : guide.options[0][1];
  return {
    slug,
    title,
    location: rates
      ? rates.length + " stays · " + guide.location
      : "Featured · " + guide.location,
    copy,
    cta,
    label,
    alt,
    image: photoURL(key),
    thumb: mobilePhoto(key),
  };
});

export function HotelDirectory({ page }: { page: Entry }) {
  const guide = bookingGuides[page.slug];
  return (
    <DirectoryPage
      name="Hotel Bookings"
      title={guide.title}
      description={page.intro}
      url={site + "/" + page.slug}
      hero={guide.photo[0]}
      alt={guide.photo[1]}
      intro="Wake up near the Vizag waterfront, on a cottage porch in Araku or close to the sunrise road in Lambasingi. Compare nightly rates and choose a base for your next morning."
      action="Explore stays"
      label="Hotels, cottages & forest lodges"
      heading={
        <>
          Where would you <em>like to stay?</em>
        </>
      }
      cards={cards}
      questions={guide.faq}
      topic="your stay"
      advice="Rates are starting prices per night. Share your dates, room count and children’s ages for a quote that covers the beds and meals you need. Confirm availability before paying."
      enquiry="a hotel stay in Andhra Pradesh"
      related={["Travel services", "/services"]}
      itemType="WebPage"
    />
  );
}
