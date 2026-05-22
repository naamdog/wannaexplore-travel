const partners = [
  "Tripadvisor",
  "Booking.com",
  "Lonely Planet",
  "Travel + Leisure",
  "Condé Nast",
  "Agoda",
];

export function LogoStrip() {
  return (
    <section className="border-y border-ink/10 bg-white py-10">
      <div className="container-wide">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
          As recommended on
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
          {partners.map((p) => (
            <span
              key={p}
              className="font-display text-lg font-semibold text-ink/60 tracking-tight"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
