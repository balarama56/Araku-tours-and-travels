import type { VizagOffer } from "./vizag-offers";

export const vanjangiCollection = {
  name: "Vanjangi Tour Packages",
  slug: "vanjangi-tour-packages",
};
const caves = [
  [
    "Vizag to Borra Caves",
    "Meet your driver in Vizag. Stop at Pets and Wings on the Araku road before exploring the limestone caves at Borra.",
  ],
  [
    "Katiki Waterfalls",
    "Ask your driver about access before taking the optional local jeep. The approach depends on weather and trail conditions.",
  ],
  [
    "Galikonda and the wooden bridge",
    "Pause at Galikonda for valley views, then walk across the wooden bridge and through the coffee plantations.",
  ],
];
const museums = [
  "Museums and gardens",
  "Visit the Tribal Museum and Coffee Museum. Allow time for the chocolate factory and a walk through Padmapuram Gardens.",
];
const valley = {
  title: "Borra Caves and the coffee hills",
  stops: [
    ...caves,
    [
      "Overnight near Araku",
      "Settle into your hotel near the valley for the first of two nights.",
    ],
  ],
};
const pinery = [
  "Araku Pinery and Chaparai",
  "Walk among the pines and visit the rock channels at Chaparai before returning for your second night near Araku.",
];
const madagada = {
  title: "Madagada and a day in the valley",
  stops: [
    [
      "Madagada Viewpoint",
      "Start early for a view of the valley as daylight reaches the hills.",
    ],
    museums,
    pinery,
  ],
};
const dawn = [
  [
    "Vanjangi Sunrise Viewpoint",
    "Leave before dawn for the local jeep transfer and the walk to the viewpoint. Mist and cloud cover vary from morning to morning.",
  ],
  [
    "Modakondamma Thalli Temple",
    "Visit the temple in Paderu after sunrise. Confirm the departure time with your driver before the next leg.",
  ],
];
const home = {
  title: "Vanjangi sunrise and return to Vizag",
  stops: [
    ...dawn,
    [
      "Return to Vizag",
      "Travel back down the ghats to your agreed drop point in Vizag. Share any train or flight timings before booking.",
    ],
  ],
};
const ridge = {
  title: "From Vanjangi to Lambasingi",
  stops: [
    ...dawn,
    [
      "Kothapalli Waterfalls",
      "Stop at the falls if access allows, then continue towards Lambasingi for the night.",
    ],
  ],
};
const reservoir = {
  title: "Lambasingi sunrise and Thajangi Reservoir",
  stops: [
    [
      "Lambasingi Viewpoint",
      "Set out early to see the first light over the ridge before heading to the reservoir.",
    ],
    [
      "Thajangi Reservoir",
      "Take a lakeside break. Boating and ziplining are optional, subject to availability and separate charges.",
    ],
    [
      "Strawberry country and return",
      "Visit a strawberry farm if it is open for the season, then return to Vizag for your drop-off.",
    ],
  ],
};
export const vanjangiOffers: (VizagOffer & {
  image: number;
  breakfast?: boolean;
})[] = [
  {
    slug: "araku-vanjangi-2-days-tour-package",
    name: "Araku & Vanjangi Tour Package From Vizag",
    price: 11999,
    duration: "2 Days / 1 Night",
    stay: "1 night near Araku",
    image: 1,
    photo: "Mist in the Eastern Ghats",
    best: "Weekend travellers who want a sunrise outing with one overnight stay.",
    detail:
      "Travel from Vizag through Borra Caves and the Araku coffee estates, then head to Vanjangi for sunrise before returning to the coast.",
    days: [
      {
        title: "Araku Valley in a day",
        stops: [
          ...caves,
          museums,
          [
            "Stay near Araku",
            "Check in for the night and arrange the early pickup for Vanjangi.",
          ],
        ],
      },
      home,
    ],
  },
  {
    slug: "vizag-araku-vanjangi-3-days-tour-package",
    name: "Vizag to Araku & Vanjangi Hills Tour Package",
    price: 15999,
    duration: "3 Days / 2 Nights",
    stay: "2 nights near Araku",
    image: 0,
    photo: "Green fields in Araku Valley",
    best: "Families who want a full day for Araku’s museums, gardens and waterfalls.",
    detail:
      "Spend two nights near Araku with a day for Padmapuram Gardens and Chaparai, followed by sunrise in the Vanjangi hills.",
    days: [
      valley,
      { title: "Araku’s gardens and streams", stops: [museums, pinery] },
      home,
    ],
  },
  {
    slug: "vizag-araku-vanjangi-lambasingi-4-days-tour-package",
    name: "Vizag to Araku & Vanjangi & Lambasingi Tour Package",
    price: 23999,
    duration: "4 Days / 3 Nights",
    stay: "2 nights near Araku + 1 near Lambasingi",
    image: 5,
    photo: "Eastern Ghats ridges around Araku",
    best: "Early risers who want to see Madagada, Vanjangi and Lambasingi on different mornings.",
    detail:
      "Follow the hill roads from Araku to Vanjangi and Lambasingi, with stops at Chaparai, Kothapalli and Thajangi Reservoir.",
    days: [valley, madagada, ridge, reservoir],
  },
  {
    slug: "vizag-local-araku-vanjangi-lambasingi-5-days-tour-package",
    name: "Vizag Local & Araku & Vanjangi & Lambasingi Tour",
    price: 31999,
    duration: "5 Days / 4 Nights",
    stay: "1 night in Vizag, 2 near Araku and 1 near Lambasingi",
    image: 4,
    photo: "Vizag coastline from Kailasagiri",
    breakfast: true,
    best: "Visitors who want a day on the coast before travelling into the hills.",
    detail:
      "Begin at Vizag’s beaches and museums before exploring Araku, Vanjangi and Lambasingi. Breakfast is included on this five-day trip.",
    days: [
      {
        title: "Vizag’s beaches, parks and naval museums",
        stops: [
          [
            "Rushikonda to Tenneti Park",
            "Begin at Rushikonda Beach, pause at Sagar Nagar Viewpoint and follow the coast to Tenneti Park.",
          ],
          [
            "Kailasagiri and VUDA Park",
            "Look out over the bay from Kailasagiri, then head down to VUDA Park.",
          ],
          [
            "Beach Road and RK Beach",
            "Visit the Aircraft Museum and Submarine Museum before an evening walk along RK Beach. Stay overnight in Vizag.",
          ],
        ],
      },
      valley,
      madagada,
      ridge,
      reservoir,
    ],
  },
];
