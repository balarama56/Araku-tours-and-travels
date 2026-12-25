import { lambasingiOffers } from "../lambasingi-catalogue";

const [short, hills, sunrise, coast, circuit, extended, grand] = lambasingiOffers.map(
  ({ price }) => "₹" + price.toLocaleString("en-IN"),
);

export const lambasingiGuide = {
  route: "Lambasingi",
  packages: lambasingiOffers,
  photo: 3,
  alt: "Green valley and forested slopes near Lambasingi",
  caption: "The hills around Lambasingi, Eastern Ghats",
  heading: "Which route suits your stay",
  highlights: [
    [
      "Two days with a night near the viewpoint",
      "Leave Vizag for Borra Caves and the Ananthagiri coffee plantations. Continue past Chaparai to Lambasingi that evening. The next morning takes you from the sunrise viewpoint to Thajangi Reservoir before the drive back.",
    ],
    [
      "Three days with an evening in Araku",
      "Spend the first night in Araku after the Tribal Museum and Coffee House. Visit Padmapuram Gardens the next morning and follow the waterfall road towards Lambasingi for your second night.",
    ],
    [
      "Four days for two early mornings",
      "Two nights in Araku leave a full day for Madagada sunrise, local crafts and the gardens. Take the Pine Valley and Chaparai route to Lambasingi the following day, then wake up for a second hilltop sunrise.",
    ],
    [
      "Three days starting on the coast",
      "Spend your first night in Vizag after Kailasagiri and RK Beach. The next day takes you through Araku to Lambasingi. Choose this route if you want the seafront museums and can skip an overnight stay in Araku.",
    ],
    [
      "Four days with a night in each destination",
      "Stay in Vizag, Araku and Lambasingi in turn. This gives you a separate day for the gardens, Chaparai and the drive towards Kothapalli before your final night in the hills.",
    ],
    [
      "Five days with a second day in Vizag",
      "Add Simhachalam Temple, Yarada Beach and Dolphin’s Nose to your coastal stay. After two nights in Vizag, spend one night each in Araku and Lambasingi before returning to the city.",
    ],
    ["Six days with two nights in each of Vizag and Araku", "Keep a full day for Madagada and the valley gardens between the coastal circuit and your final night in Lambasingi."],
  ],
  pickup:
    "Start at your Vizag hotel, railway station or airport. The private cab covers the listed sightseeing stops, the early drive to Lambasingi Viewpoint and the return to Vizag. Driver allowance, tolls and parking are included.",
  stay: "All seven routes include the last night in Lambasingi. Earlier nights depend on the route you choose. Ask for the property names, room categories and morning pickup time before confirming.",
  extras:
    "Budget for meals, entry tickets and personal expenses unless your quote includes them. If you want to visit Katiki Waterfalls near Borra Caves, ask about access, extra travel time and the local jeep fare.",
  prompt:
    "Tell us when you arrive in Vizag, which places you want to see and when you need to be back. We’ll help you choose where to spend each night.",
  questions: [
    [
      "How much does a Lambasingi tour from Vizag cost for two?",
      `Hill trips start at ${short} for two days, ${hills} for three days and ${sunrise} for four days. With Vizag sightseeing, starting fares are ${coast} for three days, ${circuit} for four days, ${extended} for five days and ${grand} for six days. All prices are per couple.`,
    ],
    [
      "What’s different about the two three-day packages?",
      "Both end with a night in Lambasingi. Choose the first night in Araku for the gardens and waterfall road, or in Vizag for beaches and museums. The coastal route visits Araku on the way to Lambasingi.",
    ],
    [
      "Is sunrise visible every morning?",
      "All seven tours plan an early visit to Lambasingi Viewpoint. Cloud and mist can hide the sun. Confirm the departure time with your driver the evening before and bring a warm layer for the wait.",
    ],
    [
      "Can we visit a strawberry farm and Thajangi Reservoir?",
      "The reservoir is on the final morning’s route. A strawberry farm visit depends on the season and whether farms are open. Ask about fruit picking for your dates before making it a priority.",
    ],
    [
      "Which four-day trip includes Madagada Viewpoint?",
      "Choose the route with two nights in Araku and one in Lambasingi for Madagada sunrise. The four-day coastal package uses the first night for Vizag and includes one night in each hill destination.",
    ],
    [
      "Can we get back to Vizag for a train or flight?",
      "Share the departure time and station or airport when requesting a quote. Allow for the viewpoint visit, the reservoir stop and the downhill drive. For an early departure, discuss a shorter morning route or an extra night in Vizag.",
    ],
  ],
};
