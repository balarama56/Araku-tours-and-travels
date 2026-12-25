import { DirectoryPage } from "../directory-page";
import { site } from "../data";
import { services } from "../travel-menu";
import { findEntry } from "../travel";
import { bookingGuides, photoURL } from "../booking-guides";
const title =
  "Travel Services | Vizag & Kakinada Cabs, Bus Hire & Trip Planning";
const description =
  "Arrange a cab in Vizag or Kakinada, compare group vehicles from Vizag or plan your Araku stay and pickup together with the travel desk.";
const path = "/services";
const url = site + path;
const social = { title, description, images: ["/booking/hills.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...social, url, type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const notes: Record<string, [string, string, string]> = {
  "travel-desk": [
    "Trip planning",
    "Match your train or flight with hotel check-in and the drive into Araku. Ask the team to put your pickups, overnight stops and room choices into one plan.",
    "Visit the travel desk",
  ],
  "cab-service-in-vizag": [
    "Private cab",
    "Meet your driver at Vizag airport, spend a day along Beach Road or take the hill road to Borra Caves. Compare a single transfer with keeping a cab for several stops.",
    "See Vizag cab fares",
  ],
  "cab-services-in-kakinada": [
    "Station & city rides",
    "Choose Kakinada Town or Kakinada Port for your pickup. Add a hotel drop, a meeting across town or an onward drive and check how waiting time affects the fare.",
    "See Kakinada cab fares",
  ],
  "bus-travels-in-vizag": [
    "Group transport",
    "Choose a Tempo Traveller, minibus or coach for a wedding, college outing or office trip. Check seating, luggage space and parking at the final stop before you reserve.",
    "Compare group vehicles",
  ],
};
const cards = [findEntry("travel-desk")!, ...services].map(
  ({ slug, title }) => {
    const { location, photo } = bookingGuides[slug];
    const [label, copy, cta] = notes[slug];
    const [key, alt] =
      slug === "cab-service-in-vizag"
        ? ["/4", "View over Visakhapatnam from Kailasagiri"]
        : photo;
    return {
      slug,
      title,
      location,
      label,
      copy,
      cta,
      alt,
      image: photoURL(key),
      thumb: key.startsWith("/")
        ? "/tour-" + key.slice(1) + ".webp"
        : photoURL("sm-" + key),
    };
  },
);
const questions = [
  [
    "Should I book a transfer or keep a cab for the day?",
    "A transfer suits a direct journey from the station or airport to your hotel. For a museum visit, lunch and a beach stop, ask for a day rate with the included hours and kilometres. Compare it with the cost of individual rides.",
  ],
  [
    "Can I start in Kakinada and finish in Vizag?",
    "Send both addresses, your preferred departure time and any stops along the way. Ask for a one-way quote that states whether return kilometres, tolls and parking are included.",
  ],
  [
    "What if a coach cannot reach our hill hotel?",
    "Share the hotel entrance location before selecting a coach. Ask the operator to check the approach road and turning space. If a smaller vehicle is needed, confirm the meeting point, luggage transfer and cost for the last stretch.",
  ],
  [
    "Can the travel desk plan pickups for guests arriving separately?",
    "Send a list of arrival times, stations or terminals and passenger counts for each arrival. Ask for the cost of separate pickups and compare it with one shared departure, including any waiting charges.",
  ],
];
export default function Services() {
  return (
    <DirectoryPage
      name="Services"
      title={title}
      description={description}
      url={url}
      hero="hills"
      alt="Cars following a winding hill road through green plantations"
      intro="From a station pickup in Kakinada to a coach trip from Vizag, choose a ride that fits your plans. For a longer stay in the hills, arrange your rooms and transport together."
      action="Explore services"
      label="Travel desk & transport"
      heading={
        <>
          What do you <em>need for your trip?</em>
        </>
      }
      cards={cards}
      questions={questions}
      advice="Share your pickup point, destination, travel date and number of bags for a more precise quote. If you need a room, include your check-in and checkout dates."
      topic="your pickup"
      enquiry="travel services in Andhra Pradesh"
      related={["Hotel bookings", "/hotel-booking"]}
      itemType="Service"
    />
  );
}
