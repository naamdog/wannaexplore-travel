export type Tour = {
  slug: string;
  title: string;
  subtitle: string;
  region: "north" | "central" | "south" | "multi";
  days: number;
  priceFromUSD: number;
  category: "classic" | "luxury" | "adventure" | "honeymoon" | "family";
  style: string[];
  groupSize: string;
  bestSeason: string;
  pace: "Relaxed" | "Balanced" | "Active";
  image: string;
  imageAlt: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: number; title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const tours: Tour[] = [
  {
    slug: "classic-north-vietnam-7-days",
    title: "Classic North Vietnam in 7 Days",
    subtitle: "Hanoi · Ninh Binh · Ha Long Bay · Sapa",
    region: "north",
    days: 7,
    priceFromUSD: 1290,
    category: "classic",
    style: ["Culture", "Nature", "First-timer"],
    groupSize: "Private — 1 to 8 travelers",
    bestSeason: "Oct – Apr",
    pace: "Balanced",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Sunrise over Ha Long Bay karsts",
    highlights: [
      "Hanoi Old Quarter food walk with a local guide",
      "Overnight on a verified 4-deck Ha Long Bay junk",
      "Ninh Binh boat row through the limestone caves",
      "Overnight sleeper train to Sapa + Muong Hoa valley trek",
    ],
    inclusions: [
      "All accommodation (4-star verified rooms)",
      "All transfers in private air-conditioned vehicle",
      "English-speaking local guide every day",
      "Daily breakfast plus 6 lunches and 4 dinners",
      "All entrance fees and boat tickets",
      "24/7 in-country support line",
    ],
    exclusions: [
      "International flights",
      "Vietnam visa (we share the easy e-visa link)",
      "Travel insurance",
      "Personal expenses and tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Hanoi — welcome dinner in the Old Quarter",
        body: "Met at the airport by your guide. Check in to a boutique hotel we have inspected this season. Evening street-food walk through Hanoi's 36 Streets — bun cha, egg coffee, and the train-track alley.",
      },
      {
        day: 2,
        title: "Hanoi heritage on foot",
        body: "Ho Chi Minh Mausoleum complex, Temple of Literature, a cyclo through the French Quarter, and Hoan Kiem Lake at golden hour. Optional water-puppet show after dinner.",
      },
      {
        day: 3,
        title: "Ninh Binh day trip — Hoa Lu and Tam Coc",
        body: "Drive south to the ancient capital. Cycle past rice paddies, then board a sampan rowed by foot through three river caves. Back to Hanoi in time for a slow dinner.",
      },
      {
        day: 4,
        title: "Ha Long Bay — overnight on a verified junk",
        body: "Transfer to Tuan Chau marina. We have personally checked your cabin — Tai Chi at sunrise, kayaking through floating villages, and a fresh seafood dinner under the stars.",
      },
      {
        day: 5,
        title: "Bay morning, sleeper train north",
        body: "Cave exploration and beach swim before lunch back at port. Drive back to Hanoi for a relaxed dinner, then board the overnight sleeper train to Sapa.",
      },
      {
        day: 6,
        title: "Sapa — Muong Hoa valley trek",
        body: "Arrive Lao Cai, transfer to Sapa town. Easy 8 km trek through Lao Chai and Ta Van villages, lunch with a Black H'mong family. Free afternoon and a soak at our partner hotel's spa.",
      },
      {
        day: 7,
        title: "Sapa to Hanoi — fly home",
        body: "Morning at leisure for last-minute shopping at the local market. Limousine bus back to Hanoi (or extend to Ha Giang loop) and transfer to airport.",
      },
    ],
    faqs: [
      {
        q: "Is this trip OK for travelers who don't love long drives?",
        a: "Yes. We use the highway bus to Sapa, not the curvy mountain road, and break Ninh Binh into a single comfortable day. Tell us if you get carsick and we'll adjust the seat order and stops.",
      },
      {
        q: "Can we swap the sleeper train for a flight?",
        a: "Yes. We can route Hanoi → Hanoi by flight if you prefer comfort over experience, with a small price adjustment.",
      },
    ],
  },
  {
    slug: "family-mekong-and-beaches-9-days",
    title: "Family Mekong & Beaches — 9 Days",
    subtitle: "Saigon · Mekong Delta · Phu Quoc",
    region: "south",
    days: 9,
    priceFromUSD: 1690,
    category: "family",
    style: ["Family", "Beach", "Adventure"],
    groupSize: "Private — 2 to 8 travelers",
    bestSeason: "Nov – Apr",
    pace: "Relaxed",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Family wooden boat ride in the Mekong Delta",
    highlights: [
      "Cu Chi Tunnels — narrated for kids, not for war fans",
      "Floating market sunrise on hand-rowed sampans",
      "Coconut candy workshop and bee-honey tasting",
      "5 nights on Phu Quoc — family suite at a beachfront resort we inspect every season",
    ],
    inclusions: [
      "Family-room accommodation (verified suites where available)",
      "Private vehicle and English-speaking guides",
      "Domestic flight Saigon ↔ Phu Quoc",
      "Daily breakfast and select kid-friendly meals",
      "Snorkeling boat day on Phu Quoc",
      "24/7 in-country support — direct WhatsApp line",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa",
      "Travel insurance",
      "Lunches and dinners on free days",
    ],
    itinerary: [
      { day: 1, title: "Arrive Saigon", body: "Soft arrival, hotel pool downtime, casual dinner walking distance from the hotel." },
      { day: 2, title: "Saigon highlights for kids", body: "War Remnants is optional; we lean on the post office, Ben Thanh market scavenger hunt, and an ice cream stop." },
      { day: 3, title: "Cu Chi Tunnels half-day", body: "Speedboat up the Saigon River — far better than the bus. Afternoon pool break." },
      { day: 4, title: "Mekong Delta — Ben Tre", body: "Coconut workshop, sampan rides through palm tunnels, honey tea on a family farm. Overnight in a verified eco-lodge." },
      { day: 5, title: "Cai Rang sunrise market", body: "Wake before dawn for the floating market — kids love it. Back to Saigon and fly to Phu Quoc." },
      { day: 6, title: "Phu Quoc — first beach day", body: "We pre-check your beach suite. Free day at the resort: kids club, pool, beach." },
      { day: 7, title: "Snorkeling day on a private boat", body: "Three reefs, lunch on board, swim-by at the smaller fishing islands. Sunset back at base." },
      { day: 8, title: "Free day on Phu Quoc", body: "Pearl farm, night market, or simply pool. Optional cable car to Hon Thom theme park (paid extra)." },
      { day: 9, title: "Fly home from Phu Quoc", body: "Late checkout where possible, transfer to airport." },
    ],
    faqs: [
      { q: "What ages does this work for?", a: "Best for kids aged 5 and up. For toddlers we tweak the Mekong section to half a day and add more pool time." },
      { q: "Can we add halal meals?", a: "Yes. Tell us in the inquiry form and we'll route you through halal-friendly partners we have personally tested." },
    ],
  },
  {
    slug: "honeymoon-coast-10-days",
    title: "Honeymoon Coast — 10 Days",
    subtitle: "Hoi An · Hue · Da Nang · Phu Quoc",
    region: "central",
    days: 10,
    priceFromUSD: 2490,
    category: "honeymoon",
    style: ["Honeymoon", "Beach", "Culture"],
    groupSize: "Private — couple",
    bestSeason: "Feb – Aug",
    pace: "Relaxed",
    image:
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Hoi An ancient town lanterns reflected in the river",
    highlights: [
      "Private lantern-boat dinner on the Hoi An river",
      "Pre-inspected ocean-view suites on every leg",
      "Custom tailor visit in Hoi An — fitting and overnight delivery",
      "Couples spa day at a verified beach resort",
    ],
    inclusions: [
      "All accommodation (5-star verified ocean rooms)",
      "Private transfers in luxury vehicles",
      "Daily breakfast plus 4 dinners including one private",
      "Tailor fitting and one custom garment each",
      "Couples massage on day 7",
      "24/7 in-country concierge",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa",
      "Travel insurance",
      "Personal extras and drinks at the resort",
    ],
    itinerary: [
      { day: 1, title: "Arrive Da Nang — drive to Hoi An", body: "Welcome bouquet in the suite. Slow check-in, sunset stroll along An Bang beach." },
      { day: 2, title: "Hoi An ancient town walking tour", body: "Japanese covered bridge, assembly halls, tailor visit for first fitting, lantern boat at night." },
      { day: 3, title: "Cooking class and bicycle", body: "Morning market and cooking class, afternoon bike through Tra Que herb village." },
      { day: 4, title: "Hue imperial day trip", body: "Drive over Hai Van pass, lunch overlooking Lang Co bay, Hue citadel and Tu Duc tomb, dragon boat on the Perfume River." },
      { day: 5, title: "Beach day in Hoi An", body: "Spa morning, beach lunch, second tailor fitting, free evening." },
      { day: 6, title: "Fly to Phu Quoc", body: "Transfer to Da Nang, short flight, arrival at the resort — we have checked your suite and the spa." },
      { day: 7, title: "Couples spa day on Phu Quoc", body: "Late breakfast, couples massage, sunset cruise." },
      { day: 8, title: "Snorkeling and An Thoi islands", body: "Private boat day, three stops, lunch on board. Romantic beachfront dinner." },
      { day: 9, title: "Free day at the resort", body: "Pool, beach, last-minute shopping at Duong Dong night market." },
      { day: 10, title: "Fly home", body: "Late checkout, transfer to airport." },
    ],
    faqs: [
      { q: "Can you arrange a vow renewal?", a: "Yes — at the beach, in a private courtyard in Hoi An, or with the local florist. We confirm permits and timings 30+ days ahead." },
      { q: "Is this private or shared?", a: "Fully private. The two of you, your guide, your driver — no joining a group." },
    ],
  },
  {
    slug: "south-to-north-grand-tour-14-days",
    title: "South to North Grand Tour — 14 Days",
    subtitle: "Saigon · Mekong · Hoi An · Hue · Hanoi · Ha Long",
    region: "multi",
    days: 14,
    priceFromUSD: 2890,
    category: "classic",
    style: ["First-timer", "Culture", "Comprehensive"],
    groupSize: "Private — 1 to 8 travelers",
    bestSeason: "Oct – Apr",
    pace: "Balanced",
    image:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Vietnam map montage from Mekong to Ha Long Bay",
    highlights: [
      "The whole country, paced with rest days built in",
      "Five regions — all hotels inspected by our team this season",
      "Hoi An tailor visit + Hue imperial day",
      "Overnight on Ha Long Bay on a 4-deck verified junk",
    ],
    inclusions: [
      "All accommodation (mix of 4-star and 5-star verified)",
      "Two domestic flights",
      "All private transfers and English-speaking guides",
      "Daily breakfast + 8 lunches + 6 dinners",
      "All entrance fees and activities listed",
      "Concierge access 24/7",
    ],
    exclusions: [
      "International flights",
      "Vietnam e-visa",
      "Travel insurance",
      "Drinks and tips",
    ],
    itinerary: [
      { day: 1, title: "Arrive Saigon", body: "Welcome dinner walking distance from the hotel." },
      { day: 2, title: "Saigon highlights", body: "War Remnants, post office, cathedral, optional Cu Chi half-day." },
      { day: 3, title: "Mekong Delta — Ben Tre", body: "Sampan rides, coconut workshop, eco-lodge night." },
      { day: 4, title: "Fly to Da Nang, drive to Hoi An", body: "Soft afternoon, sunset on An Bang beach." },
      { day: 5, title: "Hoi An town tour + tailor fitting", body: "Lantern boat at night." },
      { day: 6, title: "Hue day trip via Hai Van", body: "Citadel and tombs, back to Hoi An." },
      { day: 7, title: "Free day in Hoi An", body: "Beach, spa, second tailor fitting." },
      { day: 8, title: "Fly to Hanoi", body: "Old Quarter walking + street food." },
      { day: 9, title: "Hanoi heritage", body: "Ho Chi Minh complex, Temple of Literature, water puppets." },
      { day: 10, title: "Ninh Binh day trip", body: "Tam Coc sampan, Hoa Lu, cycling." },
      { day: 11, title: "Ha Long Bay — overnight on the junk", body: "Kayak, swim, seafood dinner." },
      { day: 12, title: "Ha Long morning, back to Hanoi", body: "Cave exploration, lunch on board, drive back." },
      { day: 13, title: "Free day Hanoi", body: "Optional Bat Trang ceramic village or cyclo ride." },
      { day: 14, title: "Fly home", body: "Transfer to airport, e-visa farewell." },
    ],
    faqs: [
      { q: "14 days feels a lot — can we shorten?", a: "Yes. Most travelers cut the Mekong or trim the Hoi An free day. Tell us what's flexible and we'll resequence." },
      { q: "Is the pace OK for older travelers?", a: "Yes. We add rest mornings, use lifts at hotels, and skip the sleeper train option by default." },
    ],
  },
  {
    slug: "halal-friendly-vietnam-8-days",
    title: "Halal-Friendly Vietnam — 8 Days",
    subtitle: "Halal meals, prayer-friendly stops, family suites",
    region: "multi",
    days: 8,
    priceFromUSD: 1490,
    category: "family",
    style: ["Family", "Halal", "Culture"],
    groupSize: "Private — 2 to 10 travelers",
    bestSeason: "Year-round",
    pace: "Balanced",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Family with prayer-friendly Vietnam tour stop",
    highlights: [
      "All meals at verified halal restaurants we personally trust",
      "Prayer-time aware schedules, with quiet stops at known mosques",
      "Family-suite hotels we have inspected each season",
      "Optional Hoi An tailor and Mekong half-day",
    ],
    inclusions: [
      "Family-room accommodation in halal-aware hotels",
      "Private vehicle, English-speaking guide",
      "Halal breakfasts and select halal lunches/dinners",
      "All entrance fees and boat tickets",
      "24/7 concierge",
    ],
    exclusions: [
      "International flights",
      "E-visa",
      "Travel insurance",
      "Personal extras",
    ],
    itinerary: [
      { day: 1, title: "Arrive Hanoi", body: "Soft arrival, halal welcome dinner near Hoan Kiem." },
      { day: 2, title: "Hanoi heritage + prayer-friendly stops", body: "Old Quarter, Temple of Literature, Al-Noor Mosque break, halal dinner." },
      { day: 3, title: "Ninh Binh day trip", body: "Tam Coc sampan + Hoa Lu ancient capital." },
      { day: 4, title: "Ha Long Bay — verified halal-aware junk", body: "Day cruise with on-board halal lunch (no overnight by default; can be added)." },
      { day: 5, title: "Fly to Da Nang — drive Hoi An", body: "Soft check-in, sunset walk." },
      { day: 6, title: "Hoi An walking tour + tailor fitting", body: "Old town, lantern boat optional." },
      { day: 7, title: "Free day Hoi An", body: "Beach, spa, second fitting." },
      { day: 8, title: "Fly home", body: "Transfer to airport." },
    ],
    faqs: [
      { q: "Are halal meals guaranteed at every stop?", a: "Yes for the included meals. We list options for free meals and route you to verified spots — never compromise on this." },
      { q: "Can prayer times shape the schedule?", a: "Yes — tell us in the inquiry form and we'll build the day around your prayer rhythm." },
    ],
  },
];

export function getTourBySlug(slug: string) {
  return tours.find((t) => t.slug === slug);
}
