"use client";

import { SearchResultItem } from "@/lib/search";
import SearchResultRow from "./SearchResultRow";

export default function SearchResultsList({
  results,
  onSelect,
}: {
  results: SearchResultItem[];
  onSelect: (item: SearchResultItem) => void;
}) {
  if (results.length === 0) {
    return (
      <div className="text-white/60 px-3 py-4 text-sm">
        Sonuç bulunamadı
      </div>
    );
  }

  return (
    <div className="max-h-[300px] overflow-y-auto text-sm">
      {results.map((item) => (
        <SearchResultRow
          key={item.id}
          item={item}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
