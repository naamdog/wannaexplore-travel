import { Sparkles, ShieldCheck } from "lucide-react";

export function AiHumanBadge({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-jade-700 to-terracotta-700 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white ${
        className ?? ""
      }`}
    >
      <Sparkles className="h-3 w-3" />
      AI-generated <span className="opacity-70">·</span>
      <ShieldCheck className="h-3 w-3" />
      Human-monitored
    </span>
  );
}
