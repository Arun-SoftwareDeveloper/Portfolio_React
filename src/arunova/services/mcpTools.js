/**
 * ARVEX MCP-Style Read-Only Tool Registry
 * Safe, schema-bounded external & RAG tools with source + timestamp attribution.
 */

const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  80: 'Rain showers',
  95: 'Thunderstorm',
};

export async function runWeatherTool(query, signal) {
  // Extract optional city after "in <city>" or "for <city>"
  const cityMatch = query.match(/\b(?:in|for|at)\s+([a-zA-Z\s]{2,40})/i);
  const city = cityMatch
    ? cityMatch[1].replace(/\b(today|now|currently|please)\b/gi, '').trim()
    : '';

  if (!city) {
    return {
      handled: true,
      tool: 'weather_lookup',
      text: '### Live Weather Lookup\n\nPlease include a city name so I can fetch live weather data (for example: *"What is the weather in Bengaluru today?"* or *"Weather in Mumbai"*).',
      sources: [{ title: 'MCP Tool', label: 'weather_lookup (city required)' }],
    };
  }

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
      { signal }
    );
    if (!geoRes.ok) return null;
    const geoData = await geoRes.json();
    const loc = geoData?.results?.[0];
    if (!loc) {
      return {
        handled: true,
        tool: 'weather_lookup',
        text: `I could not find weather coordinates for **"${city}"**. Try another city name.`,
        sources: [{ title: 'MCP Tool', label: 'weather_lookup (Open-Meteo)' }],
      };
    }

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`,
      { signal }
    );
    if (!weatherRes.ok) return null;
    const wData = await weatherRes.json();
    const cur = wData?.current;
    if (!cur) return null;

    const condition = WEATHER_CODES[cur.weather_code] || 'Current conditions';
    return {
      handled: true,
      tool: 'weather_lookup',
      text: `### Weather in ${loc.name}${loc.country ? `, ${loc.country}` : ''}\n\n- **Condition:** ${condition}\n- **Temperature:** ${cur.temperature_2m}°C\n- **Humidity:** ${cur.relative_humidity_2m}%\n- **Wind Speed:** ${cur.wind_speed_10m} km/h\n\n*Retrieved live via Open-Meteo (${cur.time || new Date().toISOString().slice(0, 16)})*`,
      sources: [{ title: 'MCP Tool', label: `weather_lookup · Open-Meteo (${loc.name})` }],
    };
  } catch {
    return null;
  }
}

export async function runWikipediaTool(query, signal) {
  const cleaned = query
    .replace(/^(what is|who is|tell me about|explain|define)\s+/i, '')
    .replace(/[?!.]+$/g, '')
    .trim();

  if (!cleaned) return null;

  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      cleaned
    )}&format=json&origin=*&srlimit=1`;
    const searchRes = await fetch(searchUrl, { signal });
    if (!searchRes.ok) return null;
    const searchData = await searchRes.json();
    const topTitle = searchData?.query?.search?.[0]?.title;
    if (!topTitle) return null;

    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      topTitle
    )}`;
    const summaryRes = await fetch(summaryUrl, { signal });
    if (!summaryRes.ok) return null;
    const summaryData = await summaryRes.json();
    if (!summaryData?.extract) return null;

    return {
      handled: true,
      tool: 'wikipedia_search',
      text: `### ${summaryData.title}\n\n${summaryData.extract}\n\n*Source: Wikipedia${
        summaryData.timestamp ? ` (Updated: ${summaryData.timestamp.slice(0, 10)})` : ''
      }*`,
      sources: [
        {
          title: 'MCP Tool',
          label: `wikipedia_search · ${summaryData.title}`,
        },
      ],
    };
  } catch {
    return null;
  }
}
