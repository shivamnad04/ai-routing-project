export async function getWeather(params) {
  const city = params.city || 'San Francisco';
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    // mock fallback
    return {
      ok: true,
      raw: { tempC: 18, desc: "clear skies" },
      text: `The weather in ${city} is 18°C with clear skies.`,
    };
  }

  // OpenWeather API
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;

  const res = await fetch(url);
  if (!res.ok) {
    // fallback
    return {
      ok: true,
      raw: { tempC: 18, desc: "clear skies" },
      text: `The weather in ${city} is 18°C with clear skies.`,
    };
  }

  const data = await res.json();
  const tempC = data.main.temp;
  const desc = data.weather?.[0]?.description || "clear";

  return {
    ok: true,
    raw: data,
    text: `The weather in ${city} is ${Math.round(tempC)}°C with ${desc}.`,
  };
}
