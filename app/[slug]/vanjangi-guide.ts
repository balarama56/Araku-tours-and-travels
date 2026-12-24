import { vanjangiOffers } from "../vanjangi-offers";

const fares = vanjangiOffers.map(
  ({ price, days }) =>
    "₹" + price.toLocaleString("en-IN") + " for " + days.length + " days",
);

export const vanjangiGuide = {
  route: "Vanjangi",
  packages: vanjangiOffers,
  photo: 5,
  alt: "Hills rising above Araku Valley on the route to Vanjangi",
  caption: "Araku Valley, Eastern Ghats",
  heading: "Which route fits your sunrise plans",
  highlights: [
    [
      "Two days with one night near Araku",
      "Take the hill road from Vizag to Borra Caves, Galikonda and the coffee plantations. After a night near Araku, leave before dawn for Vanjangi. Stop at Modakondamma Thalli Temple in Paderu on the way back to Vizag.",
    ],
    [
      "Three days with a full day in the valley",
      "Two nights near Araku give you a separate day for the Tribal Museum, Coffee Museum and Padmapuram Gardens. Walk among the pines and visit Chaparai before the early start for Vanjangi on your last morning.",
    ],
    [
      "Four days for three sunrise viewpoints",
      "Begin at Madagada on your second morning and Vanjangi on your third. From Paderu, continue towards Lambasingi via Kothapalli Waterfalls if access allows. Spend your last morning at Lambasingi Viewpoint and Thajangi Reservoir.",
    ],
    [
      "Five days from the coast to the hills",
      "Start with Rushikonda Beach, Tenneti Park, Kailasagiri and the naval museums. Stay in Vizag before heading inland for two nights near Araku and one near Lambasingi. The three sunrise outings fall on mornings three, four and five.",
    ],
  ],
  pickup:
    "Meet your driver in Vizag city, at the railway station or at the airport. The private cab covers the listed road journeys, driver allowance, parking and tolls. Arrange your return drop at Vizag station or airport.",
  stay: "The night before your Vanjangi visit is near Araku on all four routes. The longer trips also include a night near Lambasingi. Only the five-day package includes breakfast on stay mornings. Ask about breakfast arrangements for early departures.",
  extras:
    "Budget separately for the local jeep to Vanjangi, admission tickets and meals outside your plan. The Katiki Waterfalls detour and its jeep fare are optional. Boating and ziplining at Thajangi cost extra when available.",
  prompt:
    "Tell us your arrival time in Vizag, group size and how many early mornings you want. We’ll help you choose a route and check the transfer arrangements.",
  questions: [
    [
      "How much does a Vanjangi trip from Vizag cost for two?",
      `Starting fares per couple are ${fares.slice(0, -1).join(", ")} and ${fares[3]}. Ask for a written quote for your travel dates, vehicle and rooms, including the separate local jeep cost.`,
    ],
    [
      "How do I reach Vanjangi Sunrise Viewpoint from the hotel?",
      "Your driver picks you up near Araku before dawn. The final approach includes a local jeep transfer and a walk. Confirm the pickup time, walking conditions and jeep fare the evening before.",
    ],
    [
      "Will I see clouds below the viewpoint?",
      "The view changes with the weather. You may see low clouds between the hills, clear ridges or mist that hides the sunrise. The early departure gives you time to reach the viewpoint for first light.",
    ],
    [
      "Which package combines Vanjangi and Lambasingi?",
      "Both the four-day and five-day routes visit Madagada, Vanjangi and Lambasingi on consecutive mornings. Choose five days if you also want a day of Vizag sightseeing before the hill drive.",
    ],
    [
      "Can I visit Katiki Waterfalls on the way to Araku?",
      "Ask about the optional detour near Borra Caves. Access depends on weather and trail conditions. On the two-day route, discuss how much time the detour would leave for the museums and gardens.",
    ],
    [
      "Can I catch a train from Vizag after sunrise?",
      "On the two- and three-day trips you return to Vizag after Vanjangi and the temple stop in Paderu. The longer trips return from Lambasingi on a later day. Share your departure time before booking so the team can check your connection.",
    ],
  ],
};
