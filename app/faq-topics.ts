export type Topic = {
  id: string;
  title: string;
  image: string;
  alt: string;
  links: [string, string][];
  questions: [string, string][];
};

export const topics: Topic[] = [
  {
    id: "tours",
    title: "Tour packages",
    image: "/tour-5.webp",
    alt: "Golden fields below the hills in Araku Valley",
    links: [
      ["Tour packages", "/tour-packages"],
      ["Custom trip", "/#plan"],
      ["Travel desk", "/travel-desk"],
    ],
    questions: [
      [
        "How do I choose between a Vizag city tour and an Araku day trip?",
        "Choose Vizag for a hilltop view from Kailasagiri, the Beach Road museums and an evening by the sea. Choose Araku for the drive through coffee country and a walk inside Borra Caves. If you have an evening train, check your return time before committing to the longer hill drive.",
      ],
      [
        "Does a two-day Araku trip always include a night in the valley?",
        "Check the overnight stop on the itinerary. The Araku two-day trip stays in Araku. The two-day Araku and Lambasingi route continues to Lambasingi on the first evening so you can start near the sunrise viewpoint.",
      ],
      [
        "What does the starting price on a package card cover?",
        "Read the party size next to the price and the overnight stops on the itinerary. Ask for a breakdown of the room category, vehicle, meals, entry tickets and local transfers for your dates. A price for a couple covers two travellers.",
      ],
      [
        "Can I combine Vizag, Araku and Lambasingi in one trip?",
        "Yes. The three-day route gives you a short introduction to the coast and hills. The five-day route allows two nights in Vizag before a night each in Araku and Lambasingi. Choose the longer trip if you want more time for city sightseeing.",
      ],
      [
        "How do I build a trip around my own dates and budget?",
        "Use Build Your Own Trip to select destinations, travel dates, travellers, pickup, vehicle, accommodation and budget. Add your fixed commitments and one place you would hate to miss. The travel desk can then suggest which stops fit between arrival and departure.",
      ],
    ],
  },
  {
    id: "sights",
    title: "Sightseeing",
    image: "/places/borra-caves-tour-small.webp",
    alt: "Illuminated limestone formations in Borra Caves",
    links: [
      ["Places to visit", "/places-to-visit"],
      ["Destinations", "/destinations"],
      ["Sunrise trips", "/vanjangi-tour-packages"],
    ],
    questions: [
      [
        "Can I take the train to Araku and return by road?",
        "Ask for a station pickup and a cab back to Vizag. Share your arrival station, train number and confirmed timing so the driver can plan the order of stops. Arrange your own rail ticket unless the written quote includes it.",
      ],
      [
        "How much time should we leave for Borra Caves?",
        "Allow roughly 45 to 90 minutes for the cave visit, plus any ticket queue. The return climb takes time. If part of the group skips the stairs, agree on a meeting point near the entrance before going inside.",
      ],
      [
        "Can Katiki Waterfalls be added to a Borra Caves visit?",
        "Ask about local access before leaving for the caves. The Katiki detour can take two to three hours with a separate vehicle and a walk. Confirm the local fare and skip the detour if it puts your return journey at risk.",
      ],
      [
        "What if we miss the clouds at Vanjangi or Lambasingi?",
        "Cloud cover varies. For Vanjangi, check the jeep and walking arrangements the evening before. For Lambasingi, ask about continuing to Thajangi Reservoir after breakfast. Agree on a backup stop before the early pickup.",
      ],
      [
        "Where do Maredumilli trips start and finish?",
        "The day trip and overnight cottage trip start and end in Rajahmundry. The longer route through Lambasingi and Araku ends in Vizag. Match your return ticket to the final drop city before you book.",
      ],
    ],
  },
  {
    id: "hotels",
    title: "Hotels & cottages",
    image: "/booking/sm-lawn.webp",
    alt: "Raised cottages beside the lawn at Apple Resort Araku",
    links: [
      ["Hotel bookings", "/hotel-booking"],
      ["Araku stays", "/araku-hotels"],
      ["Forest stays", "/maredumilli-hotels"],
    ],
    questions: [
      [
        "Which towns can I book a room in through the hotel directory?",
        "The directory lists stays in Vizag, Araku Valley, Lambasingi and Maredumilli. You can request accommodation on its own. Include your arrival date, checkout date and the number of people sharing each room.",
      ],
      [
        "Is the nightly price the total for my whole family?",
        "The displayed rate is a starting price for a night. Ask which room and occupancy it covers. For a family, give each child’s age and ask for the total across all rooms and nights, including taxes, extra beds and meals.",
      ],
      [
        "How do Apple Resort and Hotel Rajadhani Grand differ?",
        "Apple Resort has raised cottages with a porch and steps. Hotel Rajadhani Grand offers air-conditioned rooms and suites. Compare the walk from the vehicle, bed layout and dining arrangements if guests have different mobility needs.",
      ],
      [
        "Can I check in straight after an early train to Vizag?",
        "Ask the hotel to confirm its earliest room access and any extra charge. If the room will be ready later, check whether you can leave luggage at reception and start sightseeing before check-in.",
      ],
      [
        "What should I check before booking a remote cottage?",
        "Request a map pin, last check-in time, dinner options and the distance from parking to the room. In Lambasingi, confirm the sunrise meeting point. For Maredumilli, plan to reach the property in daylight.",
      ],
    ],
  },
  {
    id: "cabs",
    title: "Cabs & transfers",
    image: "/booking/sm-hills.webp",
    alt: "Cars on a winding hill road through green plantations",
    links: [
      ["Vizag cabs", "/cab-service-in-vizag"],
      ["Kakinada cabs", "/cab-services-in-kakinada"],
      ["All services", "/services"],
    ],
    questions: [
      [
        "What are the starting fares for a Vizag cab?",
        "The Vizag cab page lists local sightseeing from ₹12 per kilometre and airport transfers from ₹800 one way. Share both addresses and the pickup time for a trip total. Ask whether parking and waiting are included.",
      ],
      [
        "How do I arrange a cab at Kakinada Town or Kakinada Port?",
        "Copy the station name from your ticket and share your train number, arrival time, exit and drop address. Railway pickups start at ₹400 one way. Confirm the meeting point with the driver before arrival.",
      ],
      [
        "When is a day hire better than separate cab rides?",
        "For a direct airport or station drop, ask for a point-to-point fare. For a day with several stops and time inside museums, compare a day hire with the combined cost of separate rides. Check the hours and kilometres included.",
      ],
      [
        "Will a one-way outstation trip be billed for the return distance?",
        "Billing depends on the route and vehicle. Ask where the distance calculation starts and ends, whether a minimum applies and how tolls, parking, driver allowance and return travel affect the total.",
      ],
      [
        "What happens to my pickup if the flight or train is delayed?",
        "Send the revised arrival time to the contact on your confirmation as soon as you know it. Ask how long the vehicle can wait, what the extra waiting charge would be and whether a new pickup time is available.",
      ],
    ],
  },
  {
    id: "groups",
    title: "Groups & bus hire",
    image: "/booking/sm-coach.webp",
    alt: "White coach on a country road",
    links: [
      ["Trips by group", "/trips-by-group"],
      ["Bus hire", "/bus-travels-in-vizag"],
      ["Group tours", "/araku-group-tour-package"],
    ],
    questions: [
      [
        "Which trips are priced for couples, families or larger groups?",
        "Honeymoon and couple fares are for two people. Family offers list four to six travellers, and group offers start at eight. If you have seven guests, request a quote for the exact room split and luggage count.",
      ],
      [
        "Can we add a celebration to a honeymoon stay?",
        "Tell the travel desk the date, hotel preference and budget for a cake, flowers or dinner. Ask the property to confirm the timing, what it can arrange and the separate cost before you pay.",
      ],
      [
        "How many passengers fit in a Tempo Traveller, minibus or coach?",
        "The Vizag fleet guide lists 12–17 seats for a Tempo Traveller, 20–32 for a minibus and 35–50 for a full-size bus or coach. Confirm the actual seating plan and luggage space for the vehicle offered.",
      ],
      [
        "How is the cost of a wedding or office shuttle calculated?",
        "Share the vehicle size, reporting time, pickup sequence, number of runs and final drop. The ₹18 per kilometre starting rate is for a Tempo Traveller. Ask for a separate minibus or coach quote that covers waiting between runs.",
      ],
      [
        "Can a large bus take everyone directly to a hill viewpoint?",
        "Give the operator the exact hotel and viewpoint locations. Ask where the bus can turn and park, and whether the final stretch needs smaller vehicles. Include the cost of those transfers when comparing group quotes.",
      ],
    ],
  },
  {
    id: "booking",
    title: "Booking & changes",
    image: "/booking/sm-suite.webp",
    alt: "Suite at Hotel Rajadhani Grand in Araku Valley",
    links: [
      ["Contact us", "/contact-us"],
      ["Booking terms", "/policies#terms"],
      ["Cancellations", "/policies#cancellation"],
    ],
    questions: [
      [
        "How can I get a written quote from Araku Tours & Travels?",
        "Send your dates, arrival and departure points, party size and preferred stops through the enquiry form or WhatsApp. Include any room or vehicle preferences. Leave card details and identity documents out of the enquiry.",
      ],
      [
        "Is my trip reserved when I submit the form or send a WhatsApp message?",
        "No. An enquiry requests a quote. Wait for written confirmation of availability, the agreed total, the booking steps and the terms for your dates before treating a room or vehicle as reserved.",
      ],
      [
        "What should I check before paying an advance?",
        "Match the dates, pickup and drop points, overnight towns, room types and vehicle to your plan. Ask for the payment amount, balance due date, receipt and cancellation conditions in writing.",
      ],
      [
        "Can I change the date or number of passengers after booking?",
        "Contact the team listed on your booking confirmation with the original details and requested change. Ask for revised availability, any change fees and a new total. Wait for written acceptance before changing your travel plans.",
      ],
      [
        "How do cancellations and refunds work?",
        "The agency has no published standard refund amount or cancellation deadline. Ask for the terms specific to your hotel, vehicle and travel dates before payment. For an existing reservation, contact the person listed on your confirmation and request a written breakdown.",
      ],
    ],
  },
];
