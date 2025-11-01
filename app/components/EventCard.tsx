import Image from "next/image";
import { EventItem } from "@/app/dashboard/types/social";

export default function EventCard({
  title,
  date,
  time,
  location,
  description,
  status,
  image,
}: EventItem) {
  return (
    <div
      className="relative flex flex-col sm:flex-row items-stretch gap-4 
                 bg-[rgba(15,15,35,0.6)] border border-white/10 
                 rounded-xl p-4 shadow-[0_20px_80px_rgba(0,0,0,0.7)] 
                 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] 
                 transition-all duration-300"
    >
      {/* Görsel alanı (varsa) */}
      {image && (
        <div className="relative w-full sm:w-32 h-32 shrink-0 overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}

      {/* Metin alanı */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
          <p className="text-white/70 text-xs leading-snug">{description}</p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-white/50 mt-3">
          <span>{date}</span>
          <span>{time}</span>
          <span>{location}</span>
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wide ${
              status === "planned"
                ? "bg-emerald-400/10 text-emerald-300 border border-emerald-300/20"
                : "bg-white/10 text-white/70"
            }`}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}
