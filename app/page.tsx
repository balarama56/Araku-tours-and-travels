import { Booking } from "./booking";
import { Journey } from "./ui";
import { Benefits } from "./benefits";
import { Reviews } from "./reviews";
import { Cards } from "./cards";
import { Explorer, Planner, Gallery } from "./planner";
import { business, phone, site } from "./data";
export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "@id": site + "/#agency",
            image: site + "/4.webp",
            email: business.email,
            address: business.address,
            areaServed: "Andhra Pradesh, India",
            sameAs: [business.instagram],
            openingHours: ["Mo-Sa 09:00-19:00", "Su 10:00-17:00"],
            name: "Araku Tours & Travels",
            url: site,
            ...(phone ? { telephone: "+" + phone } : {}),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Journey />
      <Explorer />
      <Cards />
      <Planner />
      <section className="block" id="about">
        <div className="eyebrow">Araku Tours & Travels</div>
        <h2>Why choose us?</h2>
        <p>
          Our Visakhapatnam team helps couples, families and groups plan private
          cab trips, hotel stays and sightseeing across Andhra Pradesh. Tell us
          your arrival time and where you need to be on the last day. We’ll help
          you choose the stops in between.
        </p>
        <Benefits />
        <details>
          <summary>Can I request weekend tour packages from Vizag?</summary>Yes.
          Choose Weekend Group Tour, enter Vizag as your pickup location and
          include your return date in the request.
        </details>
        <details>
          <summary>Does a quote reserve my trip?</summary>No. Confirm
          availability, inclusions and cancellation terms with the agency before
          booking.
        </details>
      </section>
      <Gallery />
      <Reviews />
      <Booking />
    </main>
  );
}
