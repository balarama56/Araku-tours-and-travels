import type { VizagOffer } from "./vizag-offers";

export const sunriseCollection = {
  slug: "araku-lambasingi-tour-packages",
  name: "Araku Lambasingi Tour Packages",
};
const caves = [
  "Dumuku and Borra Caves",
  "Leave Vizag for Dumuku Viewpoint. Stop at Pets and Wings before visiting Borra Caves. Ask about the optional detour to Katiki Waterfalls as access and travel time vary.",
];
const coffee = [
  "Galikonda and Ananthagiri",
  "Look across the valley from Galikonda, then pause among the shade trees at an Ananthagiri coffee plantation.",
];
const culture = [
  "Tribal Museum and Coffee House",
  "Explore the museum’s collection of local crafts and stop for a cup of Araku coffee.",
];
const gardens = [
  "Padmapuram Gardens and the chocolate factory",
  "Walk the garden paths, then visit a local chocolate maker before leaving Araku.",
];
const transfer = [
  [
    "Pine Valley and Chaparai",
    "Stop at Pine Valley Viewpoint and follow the road towards the broad rock pools at Chaparai.",
  ],
  [
    "Kothapalli to Lambasingi",
    "Visit Kothapalli Waterfalls if conditions allow. Continue to Lambasingi for the night and agree on an early pickup for sunrise.",
  ],
];
const sunrise = {
  title: "Lambasingi sunrise and the drive to Vizag",
  stops: [
    [
      "Lambasingi Viewpoint",
      "Set out before dawn for the ridge. Bring a warm layer for the wait. The sunrise view depends on cloud cover.",
    ],
    [
      "Strawberry farms and Thajangi Reservoir",
      "Visit a strawberry farm if it is open for the season, then spend time by the reservoir before the drive downhill.",
    ],
    [
      "Return to Vizag",
      "Your cab returns to Vizag for the agreed city, station or airport drop. Share your departure time when booking.",
    ],
  ],
};
const longerStart = [
  [
    "Dumuku and Pets and Wings",
    "Travel from Vizag into the Eastern Ghats, stopping at Dumuku Viewpoint and Pets and Wings on the way to the caves.",
  ],
  [
    "Borra Caves and the waterfall turnoff",
    "Explore the caverns at Borra. A side trip to Katiki Waterfalls depends on access, time and any separate transfer charges.",
  ],
  coffee,
];
export const sunriseOffers: (VizagOffer & { image: number })[] = [
  {
    slug: "araku-lambasingi-2-days-tour-package",
    name: "Araku Lambasingi 2D/1N",
    price: 15000,
    duration: "2 Days / 1 Night",
    stay: "1 night in Lambasingi",
    image: 1,
    photo: "Mist over the hills of Lambasingi",
    best: "Travellers with one night who want to see Borra Caves and wake up near the sunrise viewpoint.",
    detail:
      "Travel from Vizag through Araku’s coffee hills to Lambasingi. Spend the night near the viewpoint and return after sunrise.",
    days: [
      {
        title: "Through Araku to Lambasingi",
        stops: [caves, coffee, ...transfer],
      },
      sunrise,
    ],
  },
  {
    slug: "araku-lambasingi-3-days-tour-package",
    name: "Araku Lambasingi 3D/2N",
    price: 22500,
    duration: "3 Days / 2 Nights",
    stay: "1 night in Araku + 1 night in Lambasingi",
    image: 6,
    photo: "Inside Borra Caves",
    best: "Couples and families who want an evening in Araku and a separate day for the waterfall drive.",
    detail:
      "Stay in Araku after visiting Borra Caves, follow the waterfall road to Lambasingi and catch the morning light over the hills.",
    days: [
      {
        title: "Coffee country and an evening in Araku",
        stops: [
          ...longerStart,
          culture,
          [
            "Overnight in Araku",
            "Check in for the night in Araku Valley. The garden visit is planned for the next morning.",
          ],
        ],
      },
      {
        title: "Gardens and waterfalls on the way to Lambasingi",
        stops: [gardens, ...transfer],
      },
      sunrise,
    ],
  },
  {
    slug: "araku-lambasingi-4-days-tour-package",
    name: "Araku Lambasingi 4D/3N",
    price: 26000,
    duration: "4 Days / 3 Nights",
    stay: "2 nights in Araku + 1 night in Lambasingi",
    image: 0,
    photo: "Farmland in Araku Valley",
    best: "Families who want a full day in Araku and two chances to watch the sunrise in the hills.",
    detail:
      "Spend two nights in Araku and one in Lambasingi, with time for Madagada, Padmapuram Gardens and the waterfalls along the way.",
    days: [
      {
        title: "From Vizag to the Araku hills",
        stops: [
          ...longerStart,
          [
            "First night in Araku",
            "Settle into your valley hotel and confirm the early start for Madagada.",
          ],
        ],
      },
      {
        title: "Madagada sunrise and local sights",
        stops: [
          [
            "Madagada Viewpoint",
            "Drive out early to see the valley at first light, then return to town.",
          ],
          culture,
          gardens,
          [
            "Second night in Araku",
            "Spend the evening in Araku before the next morning’s drive towards Lambasingi.",
          ],
        ],
      },
      { title: "The waterfall road to Lambasingi", stops: transfer },
      sunrise,
    ],
  },
];
