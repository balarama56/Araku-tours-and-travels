export const places = [
  {
    slug: "vizag",
    name: "Vizag",
    photo: 4,
    title: "Where the Mountains Meet the Sea.",
    spots:
      "RK Beach, Kailasagiri, Rushikonda Beach, Yarada Beach, Submarine Museum",
    author: "Av9",
    file: "Vizag_View_from_Kailasagiri",
  },
  {
    slug: "araku",
    name: "Araku Valley",
    photo: 0,
    title: "Every Turn Reveals a New Wonder.",
    spots:
      "Borra Caves, coffee plantations, Tribal Museum, Galikonda Viewpoint, Padmapuram Gardens",
    author: "Eswararaokenguva",
    file: "Araku-valley",
  },
  {
    slug: "lambasingi",
    name: "Lambasingi",
    photo: 1,
    title: "Wake Up Where the Clouds Touch the Earth.",
    spots:
      "Sunrise viewpoints, mist-covered hills, countryside walks, seasonal strawberry farms",
    author: "eclicks_by_bunny",
    file: "Lambasinghi_on_a_cloudy_day",
  },
  {
    slug: "maredumilli",
    name: "Maredumilli",
    photo: 2,
    title: "Lose Yourself in the Beauty of Nature.",
    spots:
      "Jalatarangini Waterfalls, Amruthadhara Waterfalls, forest roads, scenic viewpoints",
    author: "Mohanrangaphotography",
    file: "Maredumilli",
  },
];

// The home page animation has four fixed scenes. Guides can cover additional destinations.
export const guidePlaces = [
  ...places,
  {
    slug: "vanjangi",
    name: "Vanjangi",
    photo: 8,
    title: "Sunrise in the hills above Paderu",
    spots: "Vanjangi Sunrise Viewpoint, Paderu, Araku Valley and Lambasingi",
    author: "iMahesh",
    file: "Sunrise_from_the_Vanjangi_hill_top",
  },
];

// Prices are published starting amounts for two travellers, not live availability.
export const tours = [
  {
    name: "Vizag City Tour",
    slug: "vizag-tour-packages",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [0],
    image: 4,
    category: "City sights",
    days: 2,
    price: 9000,
    pickup: "Visakhapatnam",
    intro:
      "Stay in the city for one night so you can visit beaches on both sides of the harbour without fitting everything into one afternoon.",
    stops: [
      "Follow the coast from Rushikonda to Kailasagiri, then finish on the RK Beach promenade.",
      "Visit Simhachalam before crossing to the Yarada side for the beach and Dolphin’s Nose.",
    ],
    includes:
      "City transport, one night in Vizag, tolls and parking. Ask which museums and viewpoints are open on your dates.",
  },
  {
    name: "Vizag and Araku Tour",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [0, 1],
    image: 0,
    category: "Coast & hills",
    days: 3,
    price: 18000,
    pickup: "Vizag city, airport or railway station",
    intro:
      "Split the nights between Visakhapatnam and Araku. An overnight stay in the hills gives you time for a viewpoint before the return drive.",
    stops: [
      "Settle into Vizag and visit Rushikonda Beach, Kailasagiri and the waterfront.",
      "Drive uphill for Borra Caves and the coffee plantations. Leave time for the Tribal Museum before staying in Araku.",
      "Start at Madagada Viewpoint, then visit Chaparai and the pine forest on the way back to Vizag.",
    ],
    includes:
      "Private vehicle, driver allowance, tolls and parking. Confirm the rooms for both nights with your chosen stay option.",
  },
  {
    name: "Araku and Lambasingi Tour",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [1, 2],
    image: 1,
    category: "Hill country",
    days: 2,
    price: 15000,
    pickup: "Vizag",
    intro:
      "Choose this short hill trip if sunrise is the priority. You’ll visit Araku on the way inland and sleep closer to the Lambasingi viewpoint.",
    stops: [
      "Break the drive at Borra Caves, Galikonda and the Ananthagiri coffee slopes. Continue to Lambasingi for the night.",
      "Leave early for the viewpoint. Ask about a seasonal strawberry stop before visiting Thajangi Reservoir and returning to Vizag.",
    ],
    includes:
      "A hotel night, sightseeing by road, driver and parking. Check the departure time and any farm entry charges.",
  },
  {
    name: "Maredumilli Nature Escape",
    services: ["Cottage", "Cab", "Meals", "Sightseeing"] as const,
    route: [3],
    image: 2,
    category: "Forest trails",
    days: 2,
    price: 18500,
    pickup: "Rajahmundry",
    intro:
      "This forest circuit starts in Rajahmundry. A cottage night gives you a quiet evening between two days of short walks and stream visits.",
    stops: [
      "Travel to Maredumilli, settle into the cottage and explore the Pamuleru stream area with time for a forest walk.",
      "Visit Nandhanavanam and the coffee plantations. Stop at Jalatarangini and the Bhapanamma temple before the drive back.",
    ],
    includes:
      "Return road transport, driver costs, parking and tolls. The cottage plan lists breakfast and lunch on both days plus dinner on the first evening. Confirm room and meal arrangements.",
  },
  {
    name: "Vizag, Araku and Lambasingi Tour",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [0, 1, 2],
    image: 3,
    category: "Scenic circuit",
    days: 5,
    price: 34500,
    pickup: "Visakhapatnam",
    intro:
      "Two nights in Vizag leave room for a second stretch of coastline. The final two nights take you from the coffee hills to a sunrise in Lambasingi.",
    stops: [
      "Visit the northern beaches and finish the afternoon at RK Beach.",
      "Pair Simhachalam with the harbour views and Yarada Beach.",
      "Take the hill road to Borra Caves and spend the night in Araku Valley.",
      "Set out for Lambasingi with time for valley viewpoints along the way.",
      "Visit the sunrise point before returning to Visakhapatnam.",
    ],
    includes:
      "Cab travel, overnight stays and sightseeing. Request the hotel list and any separate charges for activities or admission.",
  },
  {
    name: "Complete Four-Destination Tour",
    route: [0, 1, 2, 3],
    image: 5,
    category: "Grand tour",
    days: 0,
    price: 0,
    pickup: "By arrangement",
    intro:
      "Join the Vizag coast and Araku highlands with a separate forest leg through Maredumilli. Tell us where you want the trip to end before choosing a return train.",
    stops: [
      "Choose your beaches and city stops in Vizag.",
      "Leave room for the cave road, coffee gardens and an overnight stop in Araku.",
      "Plan a morning in Lambasingi before the transfer to the forest region.",
      "Request a Maredumilli stay and a final drop in Rajahmundry or a return transfer.",
    ],
    includes:
      "Ask for a written breakdown of transfers, hotel nights, meals and entry fees for all four stops.",
  },
  {
    name: "Customized Family Tour",
    route: [],
    image: 6,
    category: "Family escape",
    days: 0,
    price: 0,
    pickup: "Your preferred pickup point",
    intro:
      "Plan around the youngest and oldest people in your group. Start with the places everyone wants to see, then choose the stops that fit between meals and rest breaks.",
    stops: [
      "Choose a pickup location and share the number of adults and children.",
      "Consider a garden visit in Araku or a shorter waterfront outing in Vizag.",
      "Flag any stairs, walking distances or early departures you would prefer to avoid.",
    ],
    includes:
      "Request a suitable vehicle, room layout and any extra beds. Confirm charges for children and optional stops.",
  },
  {
    name: "Weekend Group Tour",
    route: [],
    image: 7,
    category: "Group getaway",
    days: 0,
    price: 0,
    pickup: "Vizag or another agreed pickup point",
    intro:
      "For weekend tour packages from Vizag, start with your return deadline. A single base gives a group more time together and fewer check-ins.",
    stops: [
      "Agree on a common pickup point and share the group size.",
      "Choose a coastal stay or an Araku outing. Ask about Katiki Waterfall access before adding it.",
      "Set a departure time for the return journey that fits the group’s train or flight.",
    ],
    includes:
      "Ask for a group vehicle and room allocation. Request a total price and an explanation of any separate activity charges.",
  },
  {
    name: "Araku Day Trip from Vizag",
    services: ["Cab", "Sightseeing"] as const,
    route: [1],
    image: 6,
    category: "Day trip",
    days: 1,
    price: 6000,
    pickup: "Vizag city, airport or railway station",
    intro:
      "Visit the valley without changing hotels. Prioritise the caves and coffee hills if you have an evening connection in Vizag.",
    stops: [
      "Head inland via Dumuku Viewpoint and Borra Caves. Continue past coffee estates toward Araku, then return to Vizag. Add Katiki only if access and timing allow.",
    ],
    includes:
      "Round-trip cab, driver allowance, parking and tolls. There is no overnight stay. Check admission charges and the cost of any waterfall transfer.",
  },
  {
    name: "Araku Valley Overnight Tour",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [1],
    image: 0,
    category: "Valley stay",
    days: 2,
    price: 9000,
    pickup: "Vizag city, airport or railway station",
    intro:
      "One night in Araku lets you visit the gardens and streams the next morning instead of retracing the hill road on the same day.",
    stops: [
      "Stop at the cave formations at Borra and the coffee estates before checking in at Araku.",
      "Walk through Padmapuram Gardens and make time for Chaparai before the return drive to Vizag.",
    ],
    includes:
      "Road transfers, driver allowance, parking, tolls and an Araku stay according to the room option selected.",
  },
  {
    name: "Araku and Lambasingi Three Day Tour",
    services: ["Hotel", "Cab", "Sightseeing"] as const,
    route: [1, 2],
    image: 1,
    category: "Two hill stays",
    days: 3,
    price: 22500,
    pickup: "Vizag",
    intro:
      "Stay in both hill towns. The extra night separates the Araku sightseeing day from the drive to Lambasingi.",
    stops: [
      "Visit Borra Caves and the coffee country, then stay in Araku.",
      "Explore the valley before moving to Lambasingi for your second night.",
      "Try for a sunrise view, then stop by Thajangi Reservoir before the return drive.",
    ],
    includes:
      "Hotel stays, a driver, sightseeing and parking. Ask about meals, entry fees and optional detours.",
  },
].map((t) => ({
  ...t,
  slug: t.slug ?? t.name.toLowerCase().replace(",", "").replaceAll(" ", "-"),
  duration:
    t.days === 1
      ? "1 day"
      : t.days
        ? t.days +
          " days · " +
          (t.days - 1) +
          (t.days === 2 ? " night" : " nights")
        : "Flexible dates",
  rate: t.price
    ? "From ₹" + t.price.toLocaleString("en-IN") + " for two"
    : "Custom quote",
}));

export const phone = (process.env.NEXT_PUBLIC_PHONE ?? "918374832456").replace(
  /\D/g,
  "",
);
export const business = {
  alternate: "919948788766",
  email: process.env.NEXT_PUBLIC_EMAIL || "contact@arakutourpackages.com",
  otherEmail: "arakutourpackages@gmail.com",
  address:
    process.env.NEXT_PUBLIC_ADDRESS ||
    "Sri Chakra Layout, Valimeraka, near Sivalayam Temple, Juthada, Visakhapatnam, Andhra Pradesh",
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM ||
    "https://www.instagram.com/arakutour_packages/",
  hours: "Mon–Sat 9 am–7 pm · Sun 10 am–5 pm IST",
};
export const site = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
