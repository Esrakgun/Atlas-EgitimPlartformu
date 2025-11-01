"use client";

import { SearchResultItem, searchItemsLocal } from "@/lib/search";
import { useState, useRef, useEffect, useMemo } from "react";
import SearchResultsList from "./SearchResultsList";
import { MdOutlineSearch } from "react-icons/md";
import clsx from "clsx";
import { useRouter } from "next/navigation";


export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  // dışarı tıklayınca dropdown kapat
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // sonuç listesi (query'ye göre hesaplıyoruz)
  const results: SearchResultItem[] = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return searchItemsLocal(q);
  }, [query]);

  // bir sonuç seçildiğinde ne olacak?
  function handleSelect(item: SearchResultItem) {
    // dropdown kapat
    setOpen(false);

    // ilgili sayfaya git
    if (item.type === "Öğrenci") {
      router.push(`/dashboard/students/${item.id}`);
      return;
    }
    if (item.type === "Öğretmen") {
      router.push(`/dashboard/teachers/${item.id}`);
      return;
    }
    if (item.type === "Sınıf") {
      router.push(`/dashboard/classes/${item.id}`);
      return;
    }
    if (item.type === "Sınav") {
      router.push(`/dashboard/exams/${item.id}`);
      return;
    }

    // bilmediğimiz tip gelirse şimdilik logla
    console.log("Tanınmayan tip:", item);
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-[320px] text-white"
    >
      {/* input alanı */}
      <div
        className={clsx(
          "flex items-center gap-2 rounded-xl border px-3 py-2 bg-[#1e1b4b] border-[#312e81] ring-0",
          "focus-within:border-cyan-400/60 focus-within:shadow-[0_0_10px_rgba(34,211,238,0.4)] transition"
        )}
      >
        <MdOutlineSearch className="text-white/60 text-xl shrink-0" />
        <input
          className="bg-transparent outline-none text-sm w-full placeholder:text-white/40 text-white"
          placeholder="Öğrenci, öğretmen, sınıf, sınav ara…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            if (query.trim().length > 0) setOpen(true);
          }}
        />
      </div>

      {/* dropdown sonuç alanı */}
      {open && (
        <div className="absolute left-0 right-0 mt-2 rounded-xl border border-[#312e81] bg-[#1e1b4b] shadow-xl z-50">
          {results.length > 0 ? (
            <SearchResultsList
              results={results}
              onSelect={handleSelect}
            />
          ) : query.trim().length > 0 ? (
            <div className="text-white/60 px-3 py-4 text-sm">
              Sonuç bulunamadı
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
