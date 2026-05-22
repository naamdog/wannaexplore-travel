export type Testimonial = {
  id: string;
  name: string;
  origin: string;
  trip: string;
  quote: string;
  rating: 5;
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah & James M.",
    origin: "London, UK",
    trip: "Honeymoon Coast — 10 days",
    quote:
      "We've used three big travel platforms before. Wanna Explore is the first one where the room we arrived at actually looked like the photos. The lantern boat dinner in Hoi An was the best night of our trip.",
    rating: 5,
    date: "2026-02",
  },
  {
    id: "t2",
    name: "The Khalifa family",
    origin: "Kuala Lumpur, Malaysia",
    trip: "Halal-Friendly Vietnam — 8 days",
    quote:
      "Three kids, halal needs, and a tight schedule. They built the day around our prayer times and found us proper halal food in every city — not just hotel buffet leftovers. Worth every dollar.",
    rating: 5,
    date: "2026-01",
  },
  {
    id: "t3",
    name: "Daniel R.",
    origin: "Sydney, Australia",
    trip: "Classic North Vietnam — 7 days",
    quote:
      "I asked them to swap the train for a flight, swap a city for two days in the rice terraces, and they did it without a single 'sorry, that's not possible'. Felt like having a friend in Hanoi.",
    rating: 5,
    date: "2025-11",
  },
  {
    id: "t4",
    name: "Priya & Arjun",
    origin: "Mumbai, India",
    trip: "South to North Grand Tour — 14 days",
    quote:
      "The hotel in Saigon had hot water issues right before we arrived. They moved us to a better hotel before we even knew the problem existed. That's the human-monitored bit they advertise — it's real.",
    rating: 5,
    date: "2025-12",
  },
  {
    id: "t5",
    name: "Hannah K.",
    origin: "Berlin, Germany",
    trip: "Family Mekong & Beaches — 9 days",
    quote:
      "My 6-year-old still talks about the coconut workshop and the floating market sunrise. The guide had Band-Aids, snacks, and patience for a 4-hour boat day. That's the difference.",
    rating: 5,
    date: "2026-03",
  },
  {
    id: "t6",
    name: "Mark T.",
    origin: "Toronto, Canada",
    trip: "Bespoke Sapa trek — 5 days",
    quote:
      "I told them I hated tourist-trap restaurants. Every single meal was a place I'd never have found on TripAdvisor. The guide ate with us. That alone made the trip.",
    rating: 5,
    date: "2025-10",
  },
];
