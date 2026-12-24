import { forestOffers } from "../maredumilli-offers";

const [day, cottage, coast] = forestOffers;
const fare = (price: number) => "₹" + price.toLocaleString("en-IN");

export const maredumilliGuide = {
  route: "Maredumilli",
  packages: forestOffers,
  photo: 2,
  alt: "A winding road under the trees in Maredumilli forest",
  caption: "Maredumilli forest, Eastern Ghats",
  heading: "How long should you spend",
  highlights: [
    [
      "One day for Rampa and Pamuleru Vaagu",
      "Leave Rajahmundry after breakfast and stop at the temples in Korukonda and Seethapalli. Visit Rampa Waterfalls before lunch, then follow the forest road to Pamuleru Vaagu. You’ll be back in Rajahmundry the same evening.",
    ],
    [
      "A night in a forest cottage",
      "Spend the afternoon by Pamuleru Vaagu and take a walk on an open forest trail before dinner at the cottage. The next morning leaves time for Nandhanavanam, the coffee plantations and Jalatarangini Waterfalls on the drive back to Rajahmundry.",
    ],
    [
      "Four days from the forest to the coast",
      "Visit Maredumilli and Jalavihari Waterfalls before continuing to Lambasingi for the first night. After sunrise, travel via Chaparai to Araku. Take the Borra Caves road down to Vizag for the last night and a day on the waterfront.",
    ],
  ],
  pickup:
    "All three trips start in Rajahmundry. The day trip and cottage stay include a return drive to the city. The four-day trip starts at Rajahmundry railway station and ends at Vizag station or airport. Cab fare covers the listed stops, driver allowance, tolls and parking.",
  stay: "Only the two-day package includes a cottage in Maredumilli. On the four-day route, you spend one night each in Lambasingi, Araku and Vizag. Ask for the property names and room types for your dates.",
  extras:
    "The day trip includes breakfast, lunch and evening refreshments. The cottage package includes five meals. Budget separately for meals on the four-day trip, admission tickets and personal purchases unless your quote covers them.",
  prompt:
    "Share your arrival time in Rajahmundry, group size and return travel plans. Mention whether you want a cottage stay or an onward journey to Vizag.",
  questions: [
    [
      "How much does a Maredumilli trip cost for two?",
      `Starting fares per couple are ${fare(day.price)} for the day trip, ${fare(cottage.price)} for the overnight cottage stay and ${fare(coast.price)} for the four-day trip ending in Vizag. Confirm the final fare for your dates and vehicle.`,
    ],
    [
      "Can I visit Maredumilli and return to Rajahmundry in one day?",
      "Yes. The day trip plans for pickup around 7 am and a return around 7:30 pm. Forest access and traffic can change the timing. Share your departure details before booking a connecting train.",
    ],
    [
      "Which package includes Jalatarangini Waterfalls?",
      "Choose the two-day cottage stay for Jalatarangini and Pamuleru Vaagu. The day trip pairs Rampa Waterfalls with Pamuleru Vaagu. Water levels and local access determine which paths are open.",
    ],
    [
      "Is bamboo chicken included in the meal plan?",
      `Yes, on the day trip. Lunch includes a vegetarian meal with complimentary bamboo chicken. The cottage stay includes breakfast and lunch on both days and dinner on the first evening. Chicken accompanies lunch and dinner. Confirm dietary preferences in advance.`,
    ],
    [
      "Which trip works for someone who prefers shorter walks?",
      "The two-day trip spreads the forest stops across two days. Before booking, ask about the walk from the cab to each waterfall and tell the team about any difficulty with steps or uneven ground.",
    ],
    [
      "Can I visit Lambasingi and Araku on the same trip?",
      "Yes. The four-day route continues from Maredumilli to Lambasingi, then Araku and Vizag. Plan your return journey from Visakhapatnam. If you need to finish in Rajahmundry instead, request a separate transfer quote.",
    ],
  ],
};
