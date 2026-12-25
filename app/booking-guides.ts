type Pair = [string, string];
export type BookingGuide = {
  title: string;
  location: string;
  photo: Pair;
  heading: string;
  options: [string, string, string][];
  faq: Pair[];
  links: Pair[];
  gallery?: Pair[];
};
export const bookingGuides: Record<string, BookingGuide> = {
  "travel-desk": {
    title: "Travel Desk | Vizag Cabs, Group Transport & Hotel Bookings",
    location: "Andhra Pradesh",
    photo: ["/5", "Fields and hills of Araku Valley"],
    heading: "Plan your journey",
    options: [],
    faq: [
      [
        "Can I request a room and a vehicle together?",
        "Yes. Give us your arrival and departure times, overnight stops and number of rooms. Ask for separate accommodation and transport totals so you can compare both parts.",
      ],
      [
        "What if members of our group arrive at different times?",
        "List the arrival point, time and passenger count for each party. Ask us to compare two direct pickups with a single vehicle waiting for the later arrival.",
      ],
      [
        "Can the driver collect us from one city and drop us in another?",
        "Send both locations and the final drop deadline. A one-way transfer may include a return distance charge, so request the complete fare before choosing the route.",
      ],
      [
        "When is my reservation confirmed?",
        "An enquiry starts a conversation. Check the written room and vehicle details, payment amount, cancellation terms and confirmation from the travel team before travel.",
      ],
    ],
    links: [
      ["All packages", "tour-packages"],
      ["Destination guides", "destinations"],
      ["Build your trip", "#plan"],
    ],
  },
  "cab-service-in-vizag": {
    title: "Cab Service in Vizag | Airport, City & Araku Fares",
    location: "Visakhapatnam",
    photo: [
      "hills",
      "Cars following a winding hill road through green plantations",
    ],
    heading: "Choose your Vizag ride",
    options: [
      [
        "Local sightseeing",
        "From ₹12/km",
        "Group Rushikonda, Kailasagiri and Beach Road into one coastal drive. Compare a sedan’s kilometre rate with a half-day or full-day hire if you plan long museum stops.",
      ],
      [
        "Airport transfer",
        "From ₹800 one way",
        "Send your flight number, terminal meeting point and hotel pin. Mention large suitcases before choosing a four-seat sedan or a six to seven-seat SUV.",
      ],
      [
        "Vizag to Araku",
        "From ₹4,500/day",
        "Plan an early pickup for Borra Caves and the coffee belt. Specify whether the cab returns to Vizag the same evening, waits overnight or meets you at Araku station.",
      ],
    ],
    faq: [
      [
        "Is ₹12 per kilometre the total cost of a Vizag city ride?",
        "It is the starting sedan rate. Ask where the distance count begins, the minimum billable kilometres and the hourly limit. Compare the total with parking and extra waiting included.",
      ],
      [
        "Can I book a Vizag airport pickup for a delayed flight?",
        "Send the flight number and scheduled arrival. Agree on the meeting point and free waiting period before travel, and tell the driver if the airline changes your arrival time.",
      ],
      [
        "Can we take the train uphill and a cab back from Araku?",
        "Request a station pickup with your train number, arrival time and stops on the way back. The train ticket and a one-way cab need separate confirmation.",
      ],
      [
        "Does the Araku day hire cover a trip to Katiki Falls?",
        "Ask for Katiki separately. The approach may require a local vehicle and a walk, and access can change. Keep a return-time buffer if you have a train from Vizag.",
      ],
    ],
    links: [
      ["Vizag day trip", "vizag-one-day-tour-package"],
      ["Vizag and Araku tours", "vizag-araku-tour-packages"],
      ["Hotels in Vizag", "vizag-hotels"],
      ["Bus hire", "bus-travels-in-vizag"],
    ],
  },
  "cab-services-in-kakinada": {
    title: "Kakinada Cab Services | Station Pickup & Outstation Rides",
    location: "Kakinada",
    photo: ["road", "Car travelling through mist on a tree-lined road"],
    heading: "Where will you need the cab?",
    options: [
      [
        "Railway pickup",
        "From ₹400 one way",
        "Specify Kakinada Town or Kakinada Port, your train number and the exit where you will meet. Share your hotel location for a point-to-point fare.",
      ],
      [
        "City and coast",
        "From ₹12/km",
        "For a four to eight-hour outing, combine city errands with a temple visit or a beach stop. List each address in order so the driver can estimate time between stops.",
      ],
      [
        "Intercity transfer",
        "Quote by route",
        "For Rajahmundry, Vizag or an airport connection, provide a drop deadline. Compare a one-way fare with keeping the same vehicle for your return.",
      ],
    ],
    faq: [
      [
        "Which Kakinada station should I select for pickup?",
        "Use the exact station on your ticket. Kakinada Town and Kakinada Port are different meeting points. Share your train number and preferred exit as well.",
      ],
      [
        "How should I plan a half-day cab in Kakinada?",
        "Put time-sensitive appointments first. Give the team your first pickup and final drop, then ask for the included hours and the cost of an extra hour.",
      ],
      [
        "Can a cab from Kakinada drop us at Rajahmundry airport?",
        "Request a direct airport transfer with the flight departure time. Confirm the pickup window, tolls and airport parking before accepting the quote.",
      ],
      [
        "Which vehicle works for six passengers with luggage?",
        "Request an SUV with the seating layout confirmed. If all six travellers have suitcases, ask for a larger vehicle so luggage can be carried without using passenger seats.",
      ],
    ],
    links: [
      ["Vizag transfers", "cab-service-in-vizag"],
      ["Maredumilli tours from Rajahmundry", "maredumilli-tour-packages"],
      ["Travel desk", "travel-desk"],
    ],
  },
  "bus-travels-in-vizag": {
    title: "Bus Hire in Vizag | Tempo Traveller, Minibus & Coach",
    location: "Visakhapatnam",
    photo: ["coach", "White coach on a country road"],
    heading: "Match the vehicle to your group",
    options: [
      [
        "Tempo Traveller",
        "12–17 seats · From ₹18/km",
        "For a family outing or a small team, share luggage count and pickup points. A day hire can work better than a distance tariff for a museum and beach circuit.",
      ],
      [
        "Minibus",
        "20–32 seats",
        "Useful for hotel shuttles, wedding parties and office visits. Give the coordinator the ceremony or meeting time and the number of return runs.",
      ],
      [
        "Full-size bus or coach",
        "35–50 seats",
        "For college tours or conferences, ask about a standard bus or a 40–49 seat luxury coach. Confirm the exact capacity, air conditioning and luggage bay before paying.",
      ],
    ],
    faq: [
      [
        "Does the ₹18/km rate apply to a full-size bus?",
        "That starting rate is for a Tempo Traveller. Minibuses and coaches are quoted by seating, route, dates, operating hours and overnight stops.",
      ],
      [
        "Can a large coach travel from Vizag to Araku?",
        "Share the planned hotel and sightseeing stops before selecting a vehicle. The operator needs to check turning space, parking and any stretches requiring smaller transfers.",
      ],
      [
        "What do you need for a wedding shuttle in Vizag?",
        "Send the hotel list, venue entrance, guest count per run and last return time. Identify one person at each end to coordinate boarding.",
      ],
      [
        "How do we plan a college trip with several pickups?",
        "Send the final headcount including staff, a boarding list for each stop and the trip leader’s number. Request written timings for breaks and the campus return.",
      ],
    ],
    links: [
      ["Araku group trips", "araku-group-tour-package"],
      ["Vizag sightseeing", "vizag-tour-packages"],
      ["Private cabs", "cab-service-in-vizag"],
    ],
  },
  "hotel-booking": {
    title: "Hotel Bookings in Vizag, Araku, Lambasingi & Maredumilli",
    location: "Andhra Pradesh",
    photo: ["lawn", "Raised cottages on the lawn at Apple Resort in Araku"],
    heading: "Choose where to spend the night",
    options: [],
    faq: [
      [
        "How do I compare nightly rates for two rooms?",
        "Ask for each room’s category and occupancy. Multiply the confirmed rate by rooms and nights, then add tax, extra beds and any meal charges. The cards show starting rates only.",
      ],
      [
        "Can I book a hotel without a sightseeing package?",
        "Request a room-only quote with the town, dates and guest count. Mention any pickup separately so you can compare the accommodation cost on its own.",
      ],
      [
        "Where should I stay on a Vizag, Araku and Lambasingi trip?",
        "Use a Vizag night for the coastal circuit, sleep in Araku after Borra Caves and spend the night before sunrise in Lambasingi. Share your arrival time to work out how many nights fit.",
      ],
      [
        "What should my hotel confirmation include?",
        "Check the property name, map pin, room category, guest count, meals, check-in window, final total and cancellation deadline. An enquiry alone does not reserve a room.",
      ],
    ],
    links: [
      ["Apple Resort", "apple-resorts-araku"],
      ["Hotel Rajadhani Grand", "hotel-rajadhani-grand-araku"],
      ["Compare tours", "tour-packages"],
    ],
  },
  "vizag-hotels": {
    title: "Vizag Hotels | Beach Road, MVP Colony & Station Stays",
    location: "Visakhapatnam",
    photo: ["/4", "Visakhapatnam coastline seen from Kailasagiri"],
    heading: "Compare Vizag stays by area",
    options: [],
    faq: [
      [
        "Where should I stay for the Beach Road museums?",
        "Look first at RK Beach and Beach Road. Check the walking route to the submarine and aircraft museums from the hotel entrance, especially if you are travelling with children.",
      ],
      [
        "Can I check in after a late train to Vizag?",
        "Ask the property to hold your room and send your expected arrival time. If you arrive after midnight, confirm which date the hotel requires you to reserve.",
      ],
      [
        "Is a sea view included at every coastal hotel?",
        "No. A beachfront address can include city-facing rooms. Ask for the room category and a current photo of the view before paying for an upgrade.",
      ],
      [
        "Should I stay near the station before the Araku train?",
        "A station-area stay keeps the morning transfer short. Check the hotel exit time, availability of a packed breakfast and the pickup point for the station entrance.",
      ],
    ],
    links: [
      ["Vizag guide", "vizag"],
      ["Airport pickups", "cab-service-in-vizag"],
      ["Vizag tours", "vizag-tour-packages"],
    ],
  },
  "araku-hotels": {
    title: "Araku Hotels & Resorts | Valley Cottages and AC Rooms",
    location: "Araku Valley",
    photo: [
      "apple",
      "Apple Resort cottages raised above the hillside in Araku",
    ],
    heading: "Find your Araku base",
    options: [],
    faq: [
      [
        "Should I stay near Borra Caves or in Araku town?",
        "A lodge near Borra suits an early cave visit. For the Tribal Museum, coffee shops and gardens, a town stay makes it easier to return to your room between stops.",
      ],
      [
        "How do Apple Resort and Hotel Rajadhani Grand differ?",
        "Apple offers raised cottages with steps and a porch. Rajadhani Grand offers air-conditioned hotel rooms and suites. Compare access to meals and the exact bed layout for your group.",
      ],
      [
        "Can I arrange a Madagada sunrise pickup from my hotel?",
        "Request an early vehicle with the hotel map pin. Agree on a meeting point and ask whether breakfast can be served after you return.",
      ],
      [
        "Is one night enough for Araku sightseeing?",
        "One night can cover the caves on the way up and town stops next morning. Two nights give you a full day for the gardens, Chaparai and time at the property.",
      ],
    ],
    links: [
      ["Araku travel guide", "araku"],
      ["Borra Caves", "borra-caves-tour"],
      ["Araku tour packages", "araku-tour-packages"],
    ],
  },
  "lambasingi-hotels": {
    title: "Lambasingi Hotels & Cottages | Sunrise and Village Stays",
    location: "Lambasingi",
    photo: ["/1", "Mist across the hill ridges at Lambasingi"],
    heading: "Choose a base for sunrise",
    options: [],
    faq: [
      [
        "Which part of Lambasingi is best for an early start?",
        "Compare the actual drive from the gate to your agreed sunrise drop. A room with a hillside view can still require a transfer to the public viewpoint.",
      ],
      [
        "Do Lambasingi cottages have hot water throughout the day?",
        "Hours vary by property. Ask for the morning supply window, whether the bathroom is private and what bedding is provided on cold nights.",
      ],
      [
        "Can we visit strawberry farms after checking out?",
        "Ask which farms are open for your dates and whether luggage can stay at reception. Arrange the farm visit before continuing towards Thajangi Reservoir.",
      ],
      [
        "What if cloud hides the sunrise?",
        "Visibility is weather dependent. Keep breakfast and a reservoir stop in the plan. Check the room cancellation terms separately if you are considering changing dates.",
      ],
    ],
    links: [
      ["Lambasingi guide", "lambasingi"],
      ["Sunrise tours", "lambasingi-tour-packages"],
      ["Araku and Lambasingi", "araku-lambasingi-tour-packages"],
    ],
  },
  "maredumilli-hotels": {
    title: "Maredumilli Resorts, Forest Lodges & River Stays",
    location: "Maredumilli",
    photo: [
      "/maredumilli-river-1152",
      "A river running through Maredumilli forest",
    ],
    heading: "Where to stay on the forest road",
    options: [],
    faq: [
      [
        "Where can we stay for a visit to Jalatarangini?",
        "Compare the lodge near the falls with stays in Maredumilli town. Check the road distance to the public entrance and the day’s visitor timings.",
      ],
      [
        "Can we reach a forest stay after dark from Rajahmundry?",
        "Ask for the property’s last arrival time and a current route pin before departure. Aim for daylight on the final approach and call ahead if delayed.",
      ],
      [
        "Do forest stays include a waterfall entry ticket?",
        "Treat the room and local admissions as separate costs unless the quote lists both. Ask which trails are open and whether a guide is required.",
      ],
      [
        "What should a group check before choosing a forest camp?",
        "Confirm how many guests sleep in each unit, bathroom arrangements, dinner times and where a large vehicle can park. Save the host’s directions before the drive.",
      ],
    ],
    links: [
      ["Forest guide", "maredumilli"],
      ["Trips from Rajahmundry", "maredumilli-tour-packages"],
      ["Two-day itinerary", "maredumilli-2-days-tour-package"],
    ],
  },
  "apple-resorts-araku": {
    title: "Apple Resort Araku | Raised Cottages & Lawn Camping",
    location: "Araku Valley",
    photo: ["apple", "Thatched cottages on stilts at Apple Resort Araku"],
    heading: "A closer look at Apple Resort",
    gallery: [
      ["walkway", "Steps and walkway to the raised cottages"],
      ["lawn", "The cottage lawn and surrounding hills"],
    ],
    options: [
      [
        "Raised cottages",
        "From ₹2,500/night",
        "A short staircase leads to a thatched cottage with a front deck. Ask for the exact room, bathroom layout and number of beds before choosing a cottage.",
      ],
      [
        "Lawn camping",
        "Request a separate rate",
        "Tents are a separate stay option. Check bedding, washroom access, meal arrangements and the indoor alternative in wet weather.",
      ],
      [
        "An evening on the lawn",
        "Subject to conditions",
        "Ask about the time and cost of a campfire before planning dinner around it. Leave an open afternoon for the property if you are staying two nights.",
      ],
    ],
    faq: [
      [
        "Are Apple Resort cottages step-free?",
        "The pictured cottages stand above the ground and use stairs. If climbing is difficult, request a confirmed step-free alternative before booking.",
      ],
      [
        "Does the ₹2,500 cottage rate include a tent or bonfire?",
        "The starting figure applies to accommodation. Request a separate breakdown for camping, a bonfire, breakfast and extra guests.",
      ],
      [
        "Can we combine Apple Resort with Borra Caves?",
        "Plan the caves on your uphill drive from Vizag. Share the expected arrival time with the resort, then leave Padmapuram Gardens for the next morning.",
      ],
      [
        "What should I ask about a cottage for children?",
        "Ask for a photo of the deck and stairs, the number of sleeping places and the charge for an extra mattress. Confirm how far the dining area is from your unit.",
      ],
    ],
    links: [
      ["Compare Araku hotels", "araku-hotels"],
      ["Padmapuram Gardens", "padmapuram-gardens"],
      ["Family packages", "araku-family-package"],
    ],
  },
  "hotel-rajadhani-grand-araku": {
    title: "Hotel Rajadhani Grand Araku | AC Rooms & Suites",
    location: "Araku Valley",
    photo: ["suite", "Suite bedroom at Hotel Rajadhani Grand in Araku"],
    gallery: [
      ["room", "Bedroom at Hotel Rajadhani Grand"],
      ["entrance", "Entrance to Hotel Rajadhani Grand, Araku Valley"],
    ],
    heading: "Rooms at Rajadhani Grand",
    options: [
      [
        "AC room",
        "From ₹2,400/night",
        "The hotel lists a sitting area, wardrobe and attached bathroom. Confirm the bed configuration and whether the quoted tariff includes breakfast.",
      ],
      [
        "Suite",
        "Price on request",
        "A separate sitting space gives a family room to gather between outings. Ask for the number of beds and extra-person charges for your dates.",
      ],
      [
        "Penthouse suite",
        "Check availability",
        "Request the current view, floor access and room photos. Ask for the upgrade cost separately so you can compare it with two standard rooms.",
      ],
    ],
    faq: [
      [
        "Is ₹2,400 the rate for a suite at Rajadhani Grand?",
        "It is the hotel’s starting nightly rate. Suites and penthouse rooms need their own price and availability confirmation.",
      ],
      [
        "Can a family share one AC room?",
        "Send the ages of the children and the number of adults. Ask for maximum occupancy, bed width and the rate for an extra mattress before choosing one room.",
      ],
      [
        "Can the hotel help arrange local sightseeing?",
        "Ask the tour desk to coordinate your pickup for the Tribal Museum, gardens or coffee stops. Confirm driver time and fare separately from the room.",
      ],
      [
        "Can I leave luggage before check-in at Rajadhani Grand?",
        "Send your arrival time and request luggage storage in writing. If you need immediate room access, ask whether early check-in is available and what it costs.",
      ],
    ],
    links: [
      ["All Araku stays", "araku-hotels"],
      ["Tribal Museum", "tribal-museum-araku"],
      ["Araku trips", "araku-tour-packages"],
    ],
  },
};
export const photoURL = (key: string) =>
  (key.startsWith("/") ? key : "/booking/" + key) + ".webp";
export const mobilePhoto = (key: string) =>
  key.startsWith("/")
    ? key === "/maredumilli-river-1152"
      ? "/maredumilli-river-640.webp"
      : "/tour-" + key.slice(1) + ".webp"
    : photoURL("sm-" + key);
export const hotelHighlights: Record<string, string> = {
  "Apple Resorts": "Raised cottages, lawn camping and a tour desk",
  "Hotel Rajadhani Grand": "AC rooms, family accommodation and a tour desk",
  "Borra Caves Lodge": "Nature walks, early breakfast and cab arrangements",
  "Tribal Heritage Guest House":
    "Group dormitories, hot water and sightseeing assistance",
  "Padmapuram Garden Stay": "Family rooms and access to the gardens",
  "Ananthagiri Hill Camp": "Camping, group activities and trek planning",
  "Bayview Beach Resort": "Sea-view rooms, breakfast and airport transfers",
  "MVP Grand Hotel": "AC rooms, Wi-Fi and an on-site restaurant",
  "Yarada Hill Retreat": "Hill views and private cab arrangements",
  "Highway Comfort Inn": "Parking, group rooms and early checkout",
  "Dolphin Bay Suites": "Suites, pool access and concierge assistance",
  "Station Transit Lodge": "Late arrivals, luggage storage and a cab desk",
  "Lambasingi Mist Resort": "Hill views, winter gear and campfire arrangements",
  "Apple Orchard Cottages": "Private cottages and orchard photography spots",
  "Forest Edge Eco Stay": "Walking trails and local meal options",
  "Cool Breeze Guest Inn": "Shared kitchen, parking and group rates",
  "Sunrise Viewpoint Lodge":
    "Viewing deck, hot breakfast and guide arrangements",
  "Hilltop Camp Cottages": "Group cottages and space for stargazing",
  "Maredumilli Forest Resort": "Guided walks and group dining",
  "Jalatarangini Eco Lodge": "Cottages near the falls and nature outings",
  "River View Guest House": "River views, family rooms and parking",
  "Papikonda Nature Camp": "Camping, treks and seasonal bonfires",
  "Bamboo Hut Homestay": "Home-style meals and village walks",
  "Green Canopy Resort": "Cottages with private decks for two",
};
