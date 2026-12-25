import { offers as cityOffers } from "./vizag-offers";
import { sunriseOffers } from "./lambasingi-offers";

export const lambasingiCollection = {
  slug: "lambasingi-tour-packages",
  name: "Lambasingi Tour Packages",
};
const [city, south] = cityOffers[1].days;
const [araku, transfer, sunrise] = sunriseOffers[1].days;
const throughAraku = {
  title: "From Vizag through Araku to Lambasingi",
  stops: [
    ...araku.stops.slice(0, -1),
    [
      "Stay in Lambasingi",
      "Leave the valley for Lambasingi after the museum and coffee stop. Check in and confirm your pickup time for sunrise.",
    ],
  ],
};
const secondCityDay = {
  title: south.title,
  stops: [
    ...south.stops.slice(0, -1),
    [
      "Sagar Durga Temple and City Central Park",
      "Visit the hilltop temple, then take a walk in the park before your second night in Vizag.",
    ],
  ],
};
export const coastalOffers: typeof sunriseOffers = [
  {
    name: "Vizag, Araku & Lambasingi Tour 3D/2N",
    price: 22500,
    image: 4,
    photo: "Visakhapatnam from Kailasagiri",
    stay: "1 night in Vizag + 1 night in Lambasingi",
    best: "Travellers who want the coast and a Lambasingi sunrise, with Araku as a daytime stop.",
    detail:
      "Start with Vizag’s waterfront, take the hill road through Borra Caves and Araku, then stay in Lambasingi for sunrise.",
    days: [city, throughAraku, sunrise],
  },
  {
    name: "Vizag, Araku & Lambasingi Tour 4D/3N",
    price: 27500,
    image: 5,
    photo: "Hills of Araku Valley",
    stay: "1 night in Vizag + 1 night in Araku + 1 night in Lambasingi",
    best: "Couples and families who would like an evening in each destination.",
    detail:
      "Spend one night each in Vizag, Araku and Lambasingi. Visit the seafront museums, coffee hills and waterfall road before sunrise in the hills.",
    days: [city, araku, transfer, sunrise],
  },
  {
    name: "Vizag, Araku & Lambasingi Tour 5D/4N",
    price: 34500,
    image: 3,
    photo: "Valley near Lambasingi",
    stay: "2 nights in Vizag + 1 night in Araku + 1 night in Lambasingi",
    best: "Families who want a second day on the coast for Simhachalam, Yarada Beach and the harbour viewpoints.",
    detail:
      "Give Vizag two full days before heading inland to Araku, Chaparai and Lambasingi. Return to the coast after a morning at Thajangi Reservoir.",
    days: [city, secondCityDay, araku, transfer, sunrise],
  },
  {
    name: "Vizag, Araku & Lambasingi 6D/5N",
    price: 42000,
    image: 3,
    photo: "Eastern Ghats near Lambasingi",
    stay: "2 nights in Vizag + 2 nights in Araku + 1 night in Lambasingi",
    best: "Travellers who want two mornings in the hills without rushing the coastal museums.",
    detail: "Explore Vizag for two days, spend two nights in Araku for Madagada sunrise and finish at Lambasingi and Thajangi Reservoir.",
    days: [city, secondCityDay, araku, {
      title: "Madagada sunrise and a second night in Araku",
      stops: [
        ["Madagada Viewpoint", "Leave before dawn and return for breakfast after the first light reaches the valley."],
        ["Chaparai and Pine Valley", "Follow the stream at Chaparai from the bank, then pause among the pines at the viewpoint."],
        ["Padmapuram Gardens and Chocolate Factory", "Walk through the gardens and visit the chocolate shop. Any stops you miss can fit on tomorrow’s drive before Kothapalli. Return to your Araku hotel."],
      ],
    }, transfer, sunrise],
  },
].map((o) => ({
  ...o,
  slug: "vizag-araku-lambasingi-" + o.days.length + "-days-tour-package",
  duration: o.days.length + " Days / " + (o.days.length - 1) + " Nights",
}));

// The catalogue labels the same hill itineraries in both night-first and day-first formats.
const labels = [
  "Araku Lambasingi Tour: 1N/2D",
  "Araku Lambasingi Tour: 3D/2N",
  "Araku Lambasingi Tour: 3N/4D",
];
export const lambasingiOffers = [
  ...sunriseOffers.map((o, i) => ({ ...o, name: labels[i] })),
  ...coastalOffers,
];
