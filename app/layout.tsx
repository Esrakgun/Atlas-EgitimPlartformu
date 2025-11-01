import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Analytics Panel",
  description: "Modern dashboard UI with Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="bg-black text-zinc-100 antialiased">
        <div className="min-h-dvh grid grid-rows-[auto_1fr_auto]">
          {/* Header */}
          <Header />

          {/* Body: Sidebar + Content */}
          <div className="grid grid-cols-[260px_1fr] gap-0">
            <Sidebar />
            <main className="min-h-[calc(100dvh-64px-48px)] p-6 bg-zinc-950">
              {children}
            </main>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
