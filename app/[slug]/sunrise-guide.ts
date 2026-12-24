import { sunriseOffers } from "../lambasingi-offers";

const [short, split, extended] = sunriseOffers;
const fare = (amount: number) => "₹" + amount.toLocaleString("en-IN");

export const sunriseGuide = {
  route: "Araku & Lambasingi",
  packages: sunriseOffers,
  photo: 0,
  alt: "Fields and wooded slopes in Araku Valley",
  caption: "Araku Valley, Eastern Ghats",
  heading: "How many days do you need",
  highlights: [
    [
      "Two days for the caves and sunrise",
      "From Vizag, climb past Dumuku Viewpoint to Borra Caves and the coffee plantations of Ananthagiri. Continue via Pine Valley and Chaparai to spend your only night in Lambasingi. Start before dawn for the viewpoint, then visit Thajangi Reservoir on the return journey.",
    ],
    [
      "Three days with a night in each town",
      "Stay in Araku after the Tribal Museum and Coffee House. The next morning, explore Padmapuram Gardens and visit a local chocolate maker. Take the waterfall road through Chaparai towards Kothapalli before checking in at Lambasingi.",
    ],
    [
      "Four days for two sunrise viewpoints",
      "Two nights in Araku give you a full day between drives. Start at Madagada Viewpoint, then take your time at the museum, coffee stop and gardens. Save the waterfall road for the following day and Lambasingi sunrise for your last morning.",
    ],
  ],
  pickup:
    "Your private cab picks you up in Vizag city, at the railway station or at the airport. The fare covers the listed sightseeing drives, driver allowance, tolls, parking and a return to Vizag station or airport.",
  stay: "Every trip ends with one night in Lambasingi. The three-day option adds one earlier night in Araku and the four-day option adds two. Confirm the property and room type for each stay when you request a quote.",
  extras:
    "Plan separately for meals, attraction tickets and personal purchases unless your quote covers them. Katiki Waterfalls is an optional detour near Borra Caves. Ask about access and any extra jeep fare before travelling.",
  prompt:
    "Tell us your arrival time in Vizag, group size and whether you want an early start at Madagada as well as Lambasingi. We’ll help you plan the overnight stops.",
  questions: [
    [
      "How much does an Araku and Lambasingi tour cost for two?",
      `Starting fares per couple are ${fare(short.price)} for two days, ${fare(split.price)} for three days and ${fare(extended.price)} for four days. Your travel dates, room choice and vehicle affect the final quote.`,
    ],
    [
      "Can I cover both places in a weekend?",
      "Yes, if you have two full days. The first day combines the Araku sights with the onward drive to Lambasingi. If your train reaches Vizag late or you want an evening in Araku, allow at least three days.",
    ],
    [
      "Which trip includes both Madagada and Lambasingi sunrise?",
      "The four-day tour includes Madagada on the second morning and Lambasingi on the fourth. All three trips include the Lambasingi viewpoint. Cloud cover and mist affect visibility.",
    ],
    [
      "Can we visit a strawberry farm near Lambasingi?",
      "A farm stop is planned between the sunrise viewpoint and Thajangi Reservoir when farms are open for the season. Ask about availability for your dates, especially if you hope to pick fruit.",
    ],
    [
      "Which waterfalls are on the route?",
      "All three routes pass through Chaparai on the drive to Lambasingi. The Kothapalli Waterfalls visit depends on local conditions. Katiki is a separate side trip on the Borra Caves stretch.",
    ],
    [
      "Can I book a return train from Vizag on the last day?",
      "Share your train number and departure time before booking. The last morning includes the viewpoint and reservoir before the downhill drive. Ask the team to check the time available for each stop and the station transfer.",
    ],
  ],
};
