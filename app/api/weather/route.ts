import { NextResponse } from "next/server";

const LAT = 41.015137; // Istanbul latitude
const LON = 28.97953;  // Istanbul longitude

export async function GET() {
  const apiKey = process.env.OPENWEATHER_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENWEATHER_KEY" },
      { status: 500 }
    );
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${LAT}&lon=${LON}&units=metric&lang=tr&appid=${apiKey}`;

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      return NextResponse.json(
        { error: `OpenWeather API failed (${res.status})` },
        { status: 500 }
      );
    }

    const raw = await res.json();

    // frontend'e sade data dönüyoruz
    const cleaned = {
      city: raw.name,
      temp: Math.round(raw.main.temp),
      feelsLike: Math.round(raw.main.feels_like),
      desc: raw.weather?.[0]?.description ?? "",
      icon: raw.weather?.[0]?.icon ?? "",
      humidity: raw.main.humidity,
    };

    return NextResponse.json(cleaned);
  } catch (err: unknown) {
    // err unknown olduğu için güvenle stringify ediyoruz
    const message =
      err instanceof Error ? err.message : "Unknown server error";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
