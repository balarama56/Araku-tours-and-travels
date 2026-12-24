import { offers, type VizagOffer } from "./vizag-offers";

export const arakuCollection = {
  slug: "vizag-araku-tour-packages",
  name: "Vizag Araku Tour Packages",
};
const city = offers[1].days[0];
const [north, waterfront, south] = offers[2].days;
const valleyStops = [
  [
    "Dumuku and Borra Caves",
    "From Vizag, climb to Dumuku Viewpoint and stop at Pets and Wings before exploring Borra Caves. Katiki Waterfalls is an optional detour, subject to access and separate transfer charges.",
  ],
  [
    "Ananthagiri and Galikonda",
    "Walk among the coffee plants at Ananthagiri and stop at Galikonda for a view across the valley.",
  ],
  [
    "Araku village",
    "Visit the Tribal Museum, then taste locally grown coffee at Coffee House.",
  ],
];
const excursion = {
  title: "Araku Valley and the drive back to Vizag",
  stops: [
    ...valleyStops,
    [
      "Return to the coast",
      "Walk through Padmapuram Gardens and stop at the chocolate factory before the drive back to Vizag. Allow extra time if you choose the waterfall detour.",
    ],
  ],
};
const overnight = {
  title: "Borra Caves and the coffee hills",
  stops: [
    ...valleyStops,
    [
      "Overnight in Araku",
      "Visit Padmapuram Gardens and the chocolate factory before checking in. If you arrive late, save these stops for the return drive.",
    ],
  ],
};
const sunrise = {
  title: "Sunrise in the hills and return to Vizag",
  stops: [
    [
      "Madagada Viewpoint",
      "Leave early for the first light over the valley. Mist can change the view from one morning to the next.",
    ],
    [
      "Chaparai and Pine Valley",
      "Stop by the rock pools at Chaparai and take in the view from Pine Valley.",
    ],
    [
      "Padmapuram Gardens and return",
      "Catch any stops you missed at Padmapuram Gardens or the chocolate factory, then return to your drop point in Vizag.",
    ],
  ],
};
export const arakuOffers: (VizagOffer & { image: number })[] = [
  {
    name: "Vizag to Araku One Day Tour",
    price: 6000,
    stay: "No hotel night, same-day return",
    image: 6,
    photo: "Inside Borra Caves",
    best: "Travellers staying in Vizag with one free day for the hills.",
    detail:
      "Leave Vizag early for Borra Caves and the coffee estates of Ananthagiri, then return to the city the same evening.",
    days: [excursion],
  },
  {
    name: "Vizag & Araku 2D/1N",
    price: 13000,
    stay: "1 night in Vizag",
    image: 0,
    photo: "Green hills of Araku Valley",
    best: "Weekend visitors who prefer one hotel and a day trip to Araku.",
    detail:
      "Explore the beaches and museums of Vizag, stay in the city and head to Araku Valley the next morning.",
    days: [city, excursion],
  },
  {
    name: "Vizag & Araku 3D/2N",
    price: 18000,
    stay: "1 night in Vizag + 1 night in Araku",
    image: 4,
    photo: "Vizag from Kailasagiri",
    best: "Couples and families who want an early morning in the hills without a predawn drive from Vizag.",
    detail:
      "Pair an evening on RK Beach with an overnight stay in Araku for sunrise at Madagada and a visit to Chaparai.",
    days: [city, overnight, sunrise],
  },
  {
    name: "Vizag & Araku 4D/3N",
    price: 25000,
    stay: "2 nights in Vizag + 1 night in Araku",
    image: 5,
    photo: "Araku Valley landscape",
    best: "Travellers who want time for both Yarada Beach and the coffee hills.",
    detail:
      "Spend two days exploring Vizag from Rushikonda to Dolphin’s Nose before heading into the valley for Borra Caves and Madagada.",
    days: [city, south, overnight, sunrise],
  },
  {
    name: "Vizag & Araku 5D/4N",
    price: 33000,
    stay: "3 nights in Vizag + 1 night in Araku",
    image: 7,
    photo: "Waterfall in the hills near Araku",
    best: "Families who want shorter sightseeing days in Vizag before the journey inland.",
    detail:
      "Take three days on the coast for Bheemili, the zoo, museums and harbour views, then spend two days exploring Araku Valley.",
    days: [north, waterfront, south, overnight, sunrise],
  },
].map((o) => ({
  ...o,
  slug:
    o.days.length === 1
      ? "vizag-to-araku-one-day-tour-package"
      : "vizag-and-araku-" + o.days.length + "-days-tour-package",
  duration:
    o.days.length === 1
      ? "1 Day"
      : o.days.length +
        " Days / " +
        (o.days.length - 1) +
        (o.days.length === 2 ? " Night" : " Nights"),
}));
