import { Shield, MapPin, Clock, Sparkles } from "lucide-react";
import { site } from "@/data/site";

const icons = [
  <MapPin key="m" className="h-4 w-4" />,
  <Sparkles key="s" className="h-4 w-4" />,
  <Clock key="c" className="h-4 w-4" />,
  <Shield key="sh" className="h-4 w-4" />,
];

export function TrustStrip() {
  return (
    <div className="bg-jade-700 text-white">
      <div className="container-wide grid grid-cols-2 gap-4 py-4 text-xs font-medium sm:grid-cols-4 sm:text-sm">
        {site.trustStrip.map((t, i) => (
          <div key={t} className="flex items-center gap-2 justify-center sm:justify-start">
            <span className="opacity-80">{icons[i]}</span>
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
