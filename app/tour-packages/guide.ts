import { offers } from "../vizag-offers";
import { arakuCollection, arakuOffers } from "../vizag-araku";
import { hillCollection, hillOffers } from "../araku-offers";
import { sunriseCollection, sunriseOffers } from "../lambasingi-offers";
import {
  lambasingiCollection,
  lambasingiOffers,
} from "../lambasingi-catalogue";
import { vanjangiCollection, vanjangiOffers } from "../vanjangi-offers";
import { forestCollection, forestOffers } from "../maredumilli-offers";

function startingPrice(list: readonly { price: number }[]) {
  return "₹" + Math.min(...list.map((o) => o.price)).toLocaleString("en-IN");
}

const routes = [
  [
    { slug: "vizag-tour-packages", name: "Vizag Tour Packages" },
    offers,
    "Vizag’s beaches and museums",
    "Pair Kailasagiri with the naval museums and RK Beach in a day. A longer stay adds time for Yarada Beach or the zoo.",
  ],
  [
    hillCollection,
    hillOffers,
    "Araku Valley by road",
    "Take a day trip from Vizag for Borra Caves and the coffee plantations. Stay overnight for Padmapuram Gardens and Chaparai.",
  ],
  [
    arakuCollection,
    arakuOffers,
    "Vizag and Araku together",
    "Choose two days for a night on the coast. Allow at least three days if you want to wake up in Araku as well.",
  ],
  [
    sunriseCollection,
    sunriseOffers,
    "The waterfall road to Lambasingi",
    "Leave Vizag for Araku and finish with a night near Lambasingi Viewpoint. Four days give you a separate morning at Madagada.",
  ],
  [
    lambasingiCollection,
    lambasingiOffers,
    "Lambasingi with a coastal stop",
    "Compare hill trips with routes that include Vizag sightseeing. On a three-day trip, choose whether to spend your first night in Araku or Vizag.",
  ],
  [
    vanjangiCollection,
    vanjangiOffers,
    "Vanjangi before dawn",
    "Stay near Araku for an early jeep transfer and a walk to the viewpoint. The longer routes continue to Lambasingi via Paderu.",
  ],
  [
    forestCollection,
    forestOffers,
    "Maredumilli from Rajahmundry",
    "Return to Rajahmundry after a waterfall outing or a cottage stay. The four-day route crosses the hills and finishes in Vizag.",
  ],
] as const;

export const catalogueGuide = {
  route: "Andhra Pradesh",
  packages: routes.map(([collection]) => collection),
  photo: 0,
  alt: "Cultivated fields and wooded hills in Araku Valley",
  caption: "Araku Valley, Andhra Pradesh",
  heading: "Where should you go",
  highlights: routes.map(([, list, heading, copy]) => [
    heading,
    copy + " From " + startingPrice(list) + " per couple.",
  ]),
  pickup:
    "Most hill and coastal tours start in Visakhapatnam (Vizag). Maredumilli trips start in Rajahmundry. Check the drop city before booking your return ticket, especially on a route that crosses the Eastern Ghats.",
  stay: "Day trips return without a hotel stay. Open Details on an overnight package to check where you’ll sleep. The same number of nights can mean two nights near Araku or a night each in Vizag and the valley.",
  extras:
    "Check each package for meals. The five-day Vanjangi tour includes breakfast on stay mornings, while the Maredumilli cottage stay includes five meals. Allow for admission, local jeeps and optional activities unless your quote covers them.",
  prompt:
    "Share your arrival city, dates, group size and two places you would most like to see. We’ll suggest a route that fits your return journey.",
  questions: [
    [
      "How much does an Andhra Pradesh tour cost for two?",
      `Day trips start at ${startingPrice(offers)} for Vizag, ${startingPrice(hillOffers)} for Araku and ${startingPrice(forestOffers)} for Maredumilli per couple. Overnight prices vary by route and accommodation. Custom trips are quoted individually.`,
    ],
    [
      "Which trips work if I have only one day?",
      "From Vizag, choose the city circuit for beaches and museums or the Araku road for Borra Caves and coffee country. From Rajahmundry, the Maredumilli day trip visits Rampa and Pamuleru Vaagu. Select Day trip under Duration to compare them.",
    ],
    [
      "Can I see Vizag and Araku over a weekend?",
      "Yes. The two-day combined trip spends the night in Vizag and visits Araku the next day. If you would rather stay in the valley, choose the two-day Araku tour and save the Vizag sights for another visit.",
    ],
    [
      "Which route includes the most sunrise viewpoints?",
      "The four- and five-day Vanjangi trips visit Madagada, Vanjangi and Lambasingi on separate mornings. The five-day trip adds Vizag sightseeing. Cloud cover can affect the view at all three stops.",
    ],
    [
      "Are train tickets or waterfall jeeps included?",
      "The listed cab tours cover the road journeys shown on their package pages. Budget separately for train tickets and local transfers such as the Katiki jeep. Confirm any changes to the pickup point before buying rail tickets.",
    ],
    [
      "How do I request a family or group package?",
      "Choose Custom trips under Route or use Plan my trip. Send the number of adults, children’s ages, room preferences, luggage and any walking constraints. Ask for the vehicle, hotel, meal plan and total fare in writing before paying.",
    ],
  ],
};
