import { arakuOffers } from "../vizag-araku";

export const valleyHighlights = [
  [
    "One day for the caves and coffee hills",
    "Leave Vizag early for Dumuku Viewpoint and Borra Caves. Beyond the caves, follow the Ananthagiri coffee road to Galikonda and Araku’s Tribal Museum. Return to Vizag that evening.",
  ],
  [
    "Two days with a night by the sea",
    "Pair Rushikonda Beach and Kailasagiri with the submarine and aircraft museums on Beach Road. Sleep in Vizag, then take the valley drive the next morning.",
  ],
  [
    "Three days for sunrise in Araku",
    "Split your nights between Vizag and Araku. Staying in the hills puts you closer to Madagada Viewpoint for first light, with time for Chaparai and Pine Valley before the drive back.",
  ],
  [
    "Four days to explore the harbour",
    "An extra night in Vizag gives you a separate outing to Simhachalam Temple, Yarada Beach and Dolphin’s Nose. You still have a night in Araku and a morning in the valley.",
  ],
  [
    "Five days at a family pace",
    "Spend three nights in Vizag and one in Araku. Visit Bheemili Beach and the zoo on the northern coastal drive, leaving a separate day for the museums, VUDA Park and RK Beach.",
  ],
];
export const valleyQuestions = [
  [
    "How much does a Vizag to Araku trip cost for two?",
    "Starting fares per couple are " +
      arakuOffers
        .map(
          (o) =>
            "₹" +
            o.price.toLocaleString("en-IN") +
            " for " +
            o.days.length +
            (o.days.length === 1 ? " day" : " days"),
        )
        .join(", ") +
      ". Ask for a final quote for your travel dates and vehicle.",
  ],
  [
    "Can I visit Araku and return to Vizag on the same day?",
    "Yes. The one-day tour starts and ends in Visakhapatnam. It focuses on the valley. Choose at least two days if you also want time for Vizag’s beaches and museums.",
  ],
  [
    "Which package includes an overnight stay in Araku?",
    "Choose three, four or five days for a night in Araku. The two-day trip has a single night in Vizag. For Madagada sunrise, allow an early start and remember that mist can obscure the view.",
  ],
  [
    "Does the package include the Vizag to Araku train?",
    "These are private cab packages. If you want to travel uphill by train, ask whether the pickup and sightseeing route can be adjusted before booking rail tickets separately.",
  ],
  [
    "Is Katiki Waterfalls part of the Borra Caves visit?",
    "Katiki is an optional detour. Access depends on local conditions and the time available. Check the local transfer charge and how the detour affects your other stops before setting out.",
  ],
  [
    "Can I catch a train or flight from Vizag after the valley drive?",
    "Share your departure time and terminal before confirming the route. Your driver needs time for the descent and city traffic. For a tight connection, agree on which stops to shorten or move your departure to the next day.",
  ],
];
