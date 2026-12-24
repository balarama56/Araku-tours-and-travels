import type { VizagOffer } from "./vizag-offers";

export const hillCollection = {
  slug: "araku-tour-packages",
  name: "Araku Tour Packages",
};
const approach = [
  [
    "Ananthagiri Hills and Tatipudi",
    "Meet your driver in Vizag and head into the Eastern Ghats. Pause for views over Tatipudi Reservoir on the way to the caves.",
  ],
  [
    "Borra Caves and Pets and Wings",
    "Explore the limestone chambers at Borra, then make a stop at Pets and Wings on the valley road.",
  ],
  [
    "Coffee plantations",
    "Take a break among the shade trees and coffee plants along the Ananthagiri road.",
  ],
];
export const hillOffers: (VizagOffer & { image: number })[] = [
  {
    slug: "araku-one-day-tour-package",
    name: "Araku Day Trip",
    price: 6000,
    duration: "1 Day",
    stay: "No hotel night, same-day return",
    image: 6,
    photo: "Limestone formations inside Borra Caves",
    best: "Visitors with one free day who need to be back in Vizag by evening.",
    detail:
      "Travel from Vizag to Borra Caves through the Ananthagiri hills, stop for coffee and return to the city that evening.",
    days: [
      {
        title: "The hill road to Borra Caves",
        stops: [
          ...approach,
          [
            "Galikonda and return",
            "If daylight allows, stop at Galikonda for a last look across the hills. Your driver will drop you in Vizag the same evening.",
          ],
        ],
      },
    ],
  },
  {
    slug: "2-days-araku-tour-package",
    name: "Araku Tour 2D/1N",
    price: 9000,
    duration: "2 Days / 1 Night",
    stay: "1 night in Araku",
    image: 0,
    photo: "Green farmland and hills in Araku Valley",
    best: "Couples and families who want an evening in Araku and a scenic return drive.",
    detail:
      "Spend one night in Araku between a drive through coffee country and a morning at Padmapuram Gardens and Chaparai.",
    days: [
      {
        title: "From Vizag to the coffee hills",
        stops: [
          [
            "Dumuku and Borra Caves",
            "Start in Vizag, take in the view at Dumuku and visit Pets and Wings before exploring Borra Caves. Ask about Katiki Waterfalls in advance as access depends on conditions.",
          ],
          [
            "Galikonda and Ananthagiri",
            "Stop at Galikonda Viewpoint and follow the road through the hillside coffee plantations.",
          ],
          [
            "An evening in Araku",
            "Visit the Tribal Museum and Coffee House before settling into your hotel in the valley.",
          ],
        ],
      },
      {
        title: "Gardens, pine trees and Chaparai",
        stops: [
          [
            "Padmapuram Gardens",
            "Walk the garden paths and stop at the local chocolate factory before leaving town.",
          ],
          [
            "Pine Valley and Chaparai",
            "Pause at Pine Valley Viewpoint and the rock channels at Chaparai before the drive back to Vizag.",
          ],
        ],
      },
    ],
  },
  {
    slug: "3-days-araku-tour-package",
    name: "Araku Tour 3D/2N",
    price: 14000,
    duration: "3 Days / 2 Nights",
    stay: "2 nights in Araku",
    image: 5,
    photo: "Layered hills in Araku Valley",
    best: "First-time visitors who want a full day in the valley between two nights in Araku.",
    detail:
      "Stay in Araku for two nights with a full day for Chaparai, the local museums and Padmapuram Gardens before returning to Vizag.",
    days: [
      {
        title: "The climb into Araku",
        stops: [
          ...approach,
          [
            "Arrive in the valley",
            "Continue to Araku for the first of two nights at your hotel.",
          ],
        ],
      },
      {
        title: "Viewpoints and valley life",
        stops: [
          [
            "Galikonda and Chaparai",
            "Begin with the view from Galikonda, then head to the broad rock formations along the water at Chaparai.",
          ],
          [
            "Tribal Museum and Coffee Museum",
            "Explore the region’s craft traditions and see how coffee is grown and processed in the valley.",
          ],
          [
            "Padmapuram Gardens",
            "Stroll through the gardens before your second night in Araku. A detour to Katiki Waterfalls is optional and depends on access and time.",
          ],
        ],
      },
      {
        title: "A quiet morning and the return drive",
        stops: [
          [
            "Araku to Vizag",
            "Enjoy a final morning in the valley before checking out. Arrange the drive down the hills around your Vizag drop point and onward travel.",
          ],
        ],
      },
    ],
  },
];
