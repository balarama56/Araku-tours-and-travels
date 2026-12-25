import choices from "./choices.json";
import { hillOffers } from "./araku-offers";
import { sunriseOffers } from "./lambasingi-offers";
import { coastalOffers } from "./lambasingi-catalogue";
import { arakuOffers } from "./vizag-araku";

const routes = {
  day: hillOffers[0],
  valley: hillOffers[1],
  dawn: sunriseOffers[0],
  hills: sunriseOffers[1],
  long: sunriseOffers[2],
  city: arakuOffers[2],
  coast: coastalOffers[2],
};
export type GroupGuide = {
  title: string;
  unit: string;
  hero: number;
  alt: string;
  heading: string;
  cards: [keyof typeof routes, string][];
  help: [string, string, string];
  faq: [string, string][];
};

const guides: Record<keyof typeof choices.audiences, GroupGuide> = {
  "araku-honeymoon-package": {
    title: "Araku Honeymoon Packages from Vizag | Stays & Sunrise Trips",
    unit: "couple",
    hero: 5,
    alt: "Golden fields beneath the hills of Araku Valley",
    heading: "Where to spend your first morning",
    cards: [
      [
        "day",
        "Take a coffee break together on the Ananthagiri road and explore the limestone chambers at Borra. Leave the evening free for dinner in Vizag.",
      ],
      [
        "valley",
        "Choose this for an evening in Araku. Set aside time after breakfast to wander through Padmapuram Gardens before the return drive.",
      ],
      [
        "dawn",
        "Travel through Araku on the first day and sleep near Lambasingi. Choose an early night if watching the sun come up is the highlight of your trip.",
      ],
      [
        "hills",
        "Spend your first evening in Araku and the next in Lambasingi. Ask for a late breakfast after the sunrise outing before heading back to Vizag.",
      ],
      [
        "long",
        "Keep the same room in Araku for two nights. That leaves time to return from Madagada for breakfast and take a slower afternoon among the pines.",
      ],
      [
        "coast",
        "Start with two evenings by the sea in Vizag, then head inland for coffee country and a final sunrise in the hills.",
      ],
    ],
    help: [
      "Planning a surprise?",
      "Choose the evening when you’ll be at the hotel longest. Ask the property to confirm the room category, setup time and final charge before you pay.",
      "araku-hotels",
    ],
    faq: [
      [
        "Which honeymoon route gives us a full day in Araku?",
        "The four-day Araku and Lambasingi trip keeps you in Araku for two consecutive nights. You can plan a sunrise outing and still come back to the same room that afternoon.",
      ],
      [
        "Can we arrange flowers or a cake before check-in?",
        "Send the date, arrival window and budget with your enquiry. Ask what the property allows, who will arrange delivery and whether the setup is billed separately.",
      ],
      [
        "Will we have a private cab throughout the trip?",
        "Request exclusive use when you ask for a quote. Check which local transfers are covered, especially if the viewpoint requires a different vehicle.",
      ],
      [
        "What if we prefer a late start to a sunrise visit?",
        "Choose the overnight Araku route for a garden walk after breakfast. If you have already chosen Lambasingi, agree on a later pickup and ask how that affects the reservoir visit and return time.",
      ],
    ],
  },
  "araku-couple-package": {
    title: "Araku Couple Packages | Day Trips & Weekend Stays from Vizag",
    unit: "couple",
    hero: 0,
    alt: "Green farmland and wooded slopes in Araku Valley",
    heading: "One day away or a longer weekend?",
    cards: [
      [
        "day",
        "Fit Borra Caves and a coffee stop into one day off. Give the driver your evening train time before deciding on the last viewpoint.",
      ],
      [
        "valley",
        "Trade the same-day drive back for a night in town. After breakfast, make time for the garden paths and a stop at Chaparai.",
      ],
      [
        "dawn",
        "Pick this short route if you both want an early start in Lambasingi. The first day includes the drive through Araku to your overnight base.",
      ],
      [
        "hills",
        "Split the hill drive across two days. Explore the coffee road on day one and save the garden walk and waterfall stops for the next leg.",
      ],
      [
        "long",
        "Make room for two early outings, Madagada and Lambasingi. Two nights at the first base give you a break between the drives.",
      ],
      [
        "coast",
        "Pair a Beach Road walk and Vizag’s harbour views with one night each in Araku and Lambasingi. Check the final drop time before booking onward travel.",
      ],
    ],
    help: [
      "Compare the two overnight trips",
      "The Araku stay suits a slow morning in town. The Lambasingi stay suits an early drive to the viewpoint. Choose where you want to wake up before comparing room prices.",
      "places-to-visit",
    ],
    faq: [
      [
        "Can two people do Borra Caves without booking a hotel?",
        "Yes. The Araku Couple Day Trip starts and ends in Vizag. Allow extra time for the cave steps when deciding whether to add another stop.",
      ],
      [
        "Which two-day trip has less driving on the first evening?",
        "The Araku overnight trip ends the first day in the valley. The Lambasingi option continues beyond Araku to put you closer to the sunrise stop.",
      ],
      [
        "Can we arrive by train and meet a cab in Araku?",
        "Ask for a revised pickup quote using your train number, station and scheduled arrival. A valley pickup changes the order of the cave and coffee stops, so confirm the route before buying tickets.",
      ],
      [
        "How should we split the budget for a weekend for two?",
        "Start with the quoted cab and room total. Add meals outside the plan, attraction tickets and any viewpoint transfers. Divide the confirmed total by two if you are sharing the cost.",
      ],
    ],
  },
  "araku-family-package": {
    title: "Araku Family Tour Packages from Vizag | Fares for 4–6 People",
    unit: "family of 4–6",
    hero: 4,
    alt: "View over Vizag from Kailasagiri hill",
    heading: "Find a pace that suits the whole family",
    cards: [
      [
        "day",
        "Pair the cave walk with a short stop at Pets and Wings. Decide in advance where anyone skipping the cave stairs will meet the rest of the family.",
      ],
      [
        "valley",
        "Break the drive with a night in Araku. Leave a relaxed morning for Padmapuram Gardens and check whether the garden train is running.",
      ],
      [
        "dawn",
        "A compact trip for families comfortable with a long first day and a wake-up before sunrise. Confirm dinner arrangements before leaving Araku.",
      ],
      [
        "hills",
        "Add a night in the valley so the children can rest before the drive to Lambasingi. Keep the waterfall stop flexible if the approach is wet.",
      ],
      [
        "city",
        "Spend a day exploring Vizag before going into the hills. The Beach Road museums and the caves give curious children two very different places to explore.",
      ],
      [
        "coast",
        "Use two nights in Vizag for shorter city outings. Continue through Araku and leave time for a family breakfast after the Lambasingi viewpoint.",
      ],
    ],
    help: [
      "Choose rooms before counting beds",
      "List who will share each room, including children. For grandparents, check the distance from the drop-off to reception and whether the dining room is on the same level.",
      "araku-hotels",
    ],
    faq: [
      [
        "Does the family fare cover six adults in three rooms?",
        "The starting fare is for a family of four to six. It does not specify three double rooms. Send the exact room split and ask for a total that includes any extra beds.",
      ],
      [
        "Which Araku stops suit grandparents who prefer short walks?",
        "Consider a short garden visit and a coffee stop with nearby parking. Ask the driver about walking distances and steps, particularly at Borra Caves and the waterfall approaches.",
      ],
      [
        "How are children’s meals and beds charged?",
        "Share each child’s age and whether they need their own bed. Ask the hotel to list breakfast, extra mattress and meal charges for each child in the quote.",
      ],
      [
        "Will a six-seat vehicle hold our stroller and suitcases?",
        "Send the number of travellers, bags and the folded stroller dimensions. Ask about usable luggage space with every passenger seat occupied before choosing the vehicle.",
      ],
    ],
  },
  "araku-group-tour-package": {
    title: "Araku Group Tour Packages from Vizag | Trips for 8 or More",
    unit: "group of 8+",
    hero: 1,
    alt: "Mist drifting across the hills near Lambasingi",
    heading: "Plan around headcount and travel time",
    cards: [
      [
        "day",
        "Set one Vizag departure point and agree on a meeting time at the cave exit. Keep the coffee break short if the whole party has an evening train.",
      ],
      [
        "valley",
        "Collect the room list before departure for a quicker Araku check-in. Start the next day at the gardens and regroup before the drive to Chaparai.",
      ],
      [
        "dawn",
        "Share the next morning’s departure time before dinner. Confirm how many local vehicles are needed to take everyone to the sunrise point.",
      ],
      [
        "hills",
        "Separate the cave visit and the transfer to Lambasingi with a night in Araku. Schedule a headcount after lunch and at each hotel departure.",
      ],
      [
        "city",
        "Bring travellers arriving on different trains together in Vizag first. Stay in the city overnight before taking the hill road as one group.",
      ],
      [
        "coast",
        "Use Vizag as the base for the first two nights. Send the room list to both hill properties and agree on a luggage plan for the two hotel changes.",
      ],
    ],
    help: [
      "One pickup list, one room list",
      "Put the arrival time, pickup landmark and coordinator’s phone on the first list. On the second, group guests by room and flag anyone who needs step-free access.",
      "bus-travels-in-vizag",
    ],
    faq: [
      [
        "Is the displayed group fare a per-person rate?",
        "It is a starting amount for a group of eight or more. Request a total for your exact headcount and vehicle, then divide that figure by the number of paying travellers.",
      ],
      [
        "Should we book one coach or two smaller vehicles?",
        "Compare seating and luggage space first. Ask about access to the hotel entrance and hill stops. Include any local shuttle charges when comparing the two quotes.",
      ],
      [
        "What happens if our headcount changes after we enquire?",
        "Send the new count and room allocation before paying. A change can affect the vehicle category and number of rooms. Ask for the deadline and cost of later changes in writing.",
      ],
      [
        "Can a college or office group arrange a common meal stop?",
        "Share the group size, dietary needs and desired lunch time. Confirm seating capacity, the agreed menu and whether the driver can park close to the restaurant.",
      ],
    ],
  },
};
export function groupGuide(slug: string) {
  if (Object.hasOwn(guides, slug)) return guides[slug as keyof typeof guides];
}
export function groupOptions(slug: string, g: GroupGuide) {
  return choices.audiences[slug as keyof typeof guides].map((offer, i) => {
    const [key, description] = g.cards[i];
    const route = routes[key];
    const [image, alt] =
      key === "hills"
        ? [
            "/places/padmapuram-gardens-small.webp",
            "The entrance arch at Padmapuram Gardens",
          ]
        : key === "long"
          ? ["/places/araku-pinery-small.webp", "Pine trees in Araku Valley"]
          : key === "city"
            ? [
                "/places/kailasagiri-small.webp",
                "Shiva and Parvati at Kailasagiri",
              ]
            : ["/tour-" + route.image + ".webp", route.photo];
    return { ...offer, description, route, image, alt };
  });
}
