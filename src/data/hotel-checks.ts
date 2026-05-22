export type HotelCheck = {
  id: string;
  title: string;
  body: string;
  icon: "shower" | "key" | "shield" | "hanger" | "floor" | "fork";
};

// Pulled verbatim from the founder's pitch — keep the human voice
export const hotelChecks: HotelCheck[] = [
  {
    id: "hot-water",
    icon: "shower",
    title: "We turn on the hot water — and we don't trust it on the first try",
    body: "Half the hotels we walk into have hot water that takes 90 seconds to arrive, or runs scalding within 10. We test, we time it, and we tell the front desk to fix it before you check in.",
  },
  {
    id: "room-by-floor",
    icon: "floor",
    title: "We check rooms on multiple floors — not just the model one",
    body: "Hotels show you the newly renovated suite on the 4th floor. We ask to see the 1st, 2nd, 3rd, and 5th. If your room ends up on the un-renovated wing, we move you before you arrive.",
  },
  {
    id: "safety",
    icon: "shield",
    title: "Safety details that hotels forget — tile edges, exposed wires, missing warnings",
    body: "Last season we asked one hotel to add a warning sticker to a slippery tile edge in the bathroom. Another to cover an exposed cable on the wall. Small things, but our kids were burned by a 'high-power' shower once. Never again.",
  },
  {
    id: "hangers",
    icon: "hanger",
    title: "Yes — we count the hangers in the bathroom",
    body: "A travel hack from years of running tours: most bathrooms have nowhere to hang a towel. We ask for towel hooks. We ask for hangers. We ask for a bedside socket near the bed for your phone. Tiny human details that hotel staff don't think about.",
  },
  {
    id: "key",
    icon: "key",
    title: "We confirm your room number before you land",
    body: "If a hotel suddenly tells us they don't have your room — we have moved you before you even hear about it. This happened to the founder. Day one wasted with two tired kids in a taxi. Never happens to our travelers.",
  },
  {
    id: "food",
    icon: "fork",
    title: "We eat at the restaurants you'll eat at",
    body: "Halal, vegetarian, kid-friendly, foodie — we don't outsource the check. We eat the meal. If it's not good, we don't send you.",
  },
];
