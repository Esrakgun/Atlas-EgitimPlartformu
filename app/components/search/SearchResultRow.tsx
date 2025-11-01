"use client";

import { SearchResultItem } from "@/lib/search";

export default function SearchResultItemRow({
  item,
  onSelect,
}: {
  item: SearchResultItem;
  onSelect: (item: SearchResultItem) => void;
}) {
  return (
    <button
      className="w-full text-left px-3 py-2 hover:bg-white/10 flex flex-col"
      onClick={() => onSelect(item)}
    >
      <span className="text-white font-medium leading-tight">
        {item.label}
      </span>
      <span className="text-[11px] text-white/60 leading-tight">
       {item.type} {item.extra && `• ${item.extra}`}
      </span>
    </button>
  );
}
