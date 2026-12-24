import { hillOffers } from "../araku-offers";

const [day, weekend, extended] = hillOffers;
const fare = (price: number) => "₹" + price.toLocaleString("en-IN");

export const arakuGuide = {
  route: "Araku Valley",
  packages: hillOffers,
  photo: 5,
  alt: "Layered green hills in Araku Valley",
  caption: "Araku Valley, Eastern Ghats",
  heading: "How many days do you need",
  highlights: [
    [
      "A day on the Ananthagiri road",
      "Look across Tatipudi Reservoir on the climb from Vizag, explore the limestone chambers at Borra Caves and stop at Pets and Wings. Take a coffee break among the plantations. If daylight allows, catch the view from Galikonda before returning to Vizag.",
    ],
    [
      "One night for the gardens and Chaparai",
      "Take the Dumuku route to Borra Caves, then visit Galikonda, the Tribal Museum and Coffee House. With a night in Araku, you can start the next morning at Padmapuram Gardens and stop at the chocolate factory, Pine Valley and Chaparai on the way back.",
    ],
    [
      "Two nights for a full day in the valley",
      "Settle into Araku after the cave and plantation drive. Spend the middle day at Galikonda, Chaparai, the Tribal Museum, Coffee Museum and Padmapuram Gardens. The last morning is free for a slower start before heading down to Vizag.",
    ],
  ],
  pickup:
    "Meet your driver in Visakhapatnam at your hotel, railway station or airport. The private cab fare covers the listed sightseeing stops, driver allowance, tolls, parking and the return drive to Vizag.",
  stay: "The day trip returns the same evening. The two-day tour includes one night in Araku and the three-day tour includes two. Ask for the hotel name and room category when choosing your dates.",
  extras:
    "Allow for meals, admission to the caves, museums and gardens, and personal expenses unless your quote includes them. Train tickets and any local jeep transfer to Katiki are separate.",
  prompt:
    "Share your arrival time in Vizag, preferred number of nights in Araku and return train or flight details. We’ll suggest a route that fits.",
  questions: [
    [
      "What does an Araku trip cost for two people?",
      `The ${day.name} starts at ${fare(day.price)} per couple. With a hotel stay, ${weekend.name} starts at ${fare(weekend.price)} and ${extended.name} starts at ${fare(extended.price)} per couple. Confirm the final fare for your dates and vehicle.`,
    ],
    [
      "Can I visit Borra Caves and Chaparai in one day?",
      "The day trip covers Borra Caves and the Ananthagiri coffee plantations. Choose the two- or three-day package if you want Chaparai as well. Both include time there without fitting the entire valley into the return drive.",
    ],
    [
      "Where do we stay on the two-day trip?",
      "You spend the night in Araku after visiting the Tribal Museum and Coffee House. This leaves the following morning for the gardens before you return to Vizag.",
    ],
    [
      "Is the Vizag to Araku train included?",
      "All three trips use a private cab. If you plan to take the train uphill, ask about meeting your driver in the valley before buying tickets. A different pickup point may change which stops fit.",
    ],
    [
      "Can I add Katiki Waterfalls?",
      "Ask about Katiki before booking a two- or three-day trip. The detour depends on local access, weather and available time. Confirm any additional transfer fare and which other stops may need to move.",
    ],
    [
      "Which trip gives me the most time for coffee and local culture?",
      "The three-day trip pairs a plantation stop on the way uphill with visits to the Coffee Museum and Tribal Museum the following day. The two-day plan includes a shorter Coffee House stop and the Tribal Museum.",
    ],
  ],
};
