import type { VizagOffer } from "./vizag-offers";
export const forestCollection = {
  name: "Maredumilli Tour Packages",
  slug: "maredumilli-tour-packages",
};
export const forestOffers: (VizagOffer & { image: number; meals?: string })[] =
  [
    {
      slug: "maredumilli-day-trip",
      name: "Maredumilli Day Trip",
      price: 6000,
      duration: "1 Day",
      stay: "Same-day return to Rajahmundry",
      image: 2,
      photo: "Road through the Maredumilli forest",
      best: "Visitors based in Rajahmundry who want a forest outing without an overnight stay.",
      detail:
        "Take a day trip from Rajahmundry to Rampa and Pamuleru Vaagu waterfalls, with two temple stops and a local lunch in Maredumilli.",
      meals:
        "Breakfast, a vegetarian lunch with complimentary bamboo chicken, then tea and snacks on the return drive.",
      days: [
        {
          title: "Temples, forest streams and a local lunch",
          stops: [
            [
              "Rajahmundry to the forest road",
              "Plan for pickup around 7 am in Rajahmundry. After breakfast, visit Korukonda Lakshmi Narasimha Swamy Temple and continue to Seethapalli Bapanamma Temple.",
            ],
            [
              "Rampa Waterfalls",
              "Spend the late morning at the falls before continuing through the forest towards Maredumilli.",
            ],
            [
              "Lunch and Pamuleru Vaagu",
              "Pause for a vegetarian lunch with a bamboo chicken option, then follow the road to the stream and cascades at Pamuleru Vaagu.",
            ],
            [
              "Forest views and return",
              "Explore the wildlife area along the permitted route. Aim to reach Rajahmundry around 7:30 pm, subject to traffic and forest access.",
            ],
          ],
        },
      ],
    },
    {
      slug: "maredumilli-2-days-tour-package",
      name: "Maredumilli Tour: 2D/1N",
      price: 18500,
      duration: "2 Days / 1 Night",
      stay: "1 night in a Maredumilli cottage",
      image: 3,
      photo: "Forested valley in the Eastern Ghats",
      best: "Couples and families who want time for a forest walk and a quiet evening in a cottage.",
      detail:
        "Stay overnight in Maredumilli between visits to forest streams, coffee plantations and Jalatarangini Waterfalls. Start and finish in Rajahmundry.",
      meals:
        "Breakfast and lunch on both days, plus dinner on the first evening. Chicken accompanies lunch and dinner. Confirm dietary preferences when booking.",
      days: [
        {
          title: "Into the forest from Rajahmundry",
          stops: [
            [
              "Cottage arrival",
              "Meet your driver in Rajahmundry around 7 am. After breakfast, travel to Maredumilli and settle into the cottages before the afternoon outing.",
            ],
            [
              "Pamuleru Vaagu and forest walk",
              "Visit the waterfall and stream, then leave time for a walk on an open forest trail.",
            ],
            [
              "Evening at the cottage",
              "Return for dinner and spend the night in Maredumilli.",
            ],
          ],
        },
        {
          title: "Coffee estates and the waterfall road",
          stops: [
            [
              "Nandhanavanam and coffee plantations",
              "After breakfast, visit the gardens at Nandhanavanam and see the coffee growing beneath the forest canopy.",
            ],
            [
              "Jalatarangini and Pamuleru",
              "Follow the forest road to the waterfalls. The available walking routes depend on local access and water levels.",
            ],
            [
              "Temple stop and return",
              "Visit Sitapalli Bhapanamma Temple on the return drive to Rajahmundry.",
            ],
          ],
        },
      ],
    },
    {
      slug: "maredumilli-lambasingi-araku-vizag-4-days-tour-package",
      name: "Maredumilli Lambasingi Araku Vizag Tour - 4D/3N",
      price: 36500,
      duration: "4 Days / 3 Nights",
      stay: "1 night each in Lambasingi, Araku and Vizag",
      image: 1,
      photo: "Morning mist in Lambasingi",
      best: "Travellers arriving in Rajahmundry and leaving from Vizag who want to see both the forest and the coast.",
      detail:
        "Travel from Rajahmundry through Maredumilli to the hills of Lambasingi and Araku, then finish on Vizag’s waterfront.",
      days: [
        {
          title: "Maredumilli to Lambasingi",
          stops: [
            [
              "Forest waterfalls",
              "Leave Rajahmundry for Maredumilli and visit the forest falls and Jalavihari Waterfalls, subject to access.",
            ],
            [
              "Strawberry country",
              "Stop at a strawberry farm if the season allows, then continue to Lambasingi for the night.",
            ],
          ],
        },
        {
          title: "Sunrise and the drive to Araku",
          stops: [
            [
              "Lambasingi Viewpoint",
              "Set out before dawn for the ridge. After sunrise, head towards Kothapalli Waterfalls and the rock channels at Chaparai.",
            ],
            [
              "Araku Valley",
              "Walk through Padmapuram Gardens, explore the Tribal Museum and stop at Coffee House before your night in Araku.",
            ],
          ],
        },
        {
          title: "Coffee hills and Borra Caves",
          stops: [
            [
              "Galikonda and Ananthagiri",
              "Take in the valley from Galikonda Viewpoint, then follow the road through Ananthagiri’s coffee estates.",
            ],
            [
              "Borra Caves to Vizag",
              "Stop at Pets and Wings before exploring Borra Caves. Ask about an optional visit to Katiki Waterfalls if access and time allow. Continue to Vizag for the third night.",
            ],
          ],
        },
        {
          title: "Vizag and departure",
          stops: [
            [
              "Simhachalam to Kailasagiri",
              "Begin at Simhachalam Temple. Continue to Ramanaidu Studio, Rushikonda Beach and the hilltop statues at Kailasagiri.",
            ],
            [
              "Beach Road and drop-off",
              "Visit Visakha Museum, RK Beach and the submarine and aircraft museums as opening hours permit. Finish at your agreed drop point in Vizag.",
            ],
          ],
        },
      ],
    },
  ];
