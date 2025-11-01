import { SEARCH_DATA } from "./data";
import type { SearchResultItem } from "./types";

export function searchItemsLocal(q: string): SearchResultItem[] {
  const norm = q.toLowerCase().trim();
  if (!norm) return [];

  return SEARCH_DATA.filter((item) => {
    const inLabel = item.label.toLowerCase().includes(norm);
    const inType = item.type.toLowerCase().includes(norm);
    const inMeta = item.meta
      ? item.meta.toLowerCase().includes(norm)
      : false;

    return inLabel || inType || inMeta;
  });
}
