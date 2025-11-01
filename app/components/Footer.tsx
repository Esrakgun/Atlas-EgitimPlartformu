"use client";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#312e81] bg-linear-to-r from-[#1a1442] to-[#312e81] shadow-[0_-0_15px_rgba(79,70,229,0.25)] text-center py-3">
      <p className="text-sm text-zinc-300">
        Bu site{" "}
        <span className="font-semibold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-violet-500">
          Esra Akgündoğru
        </span>{" "}
        tarafından tasarlanmış ve geliştirilmiştir.
      </p>
      <p className="text-[12px] text-zinc-500 mt-1">
        © {new Date().getFullYear()} Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
