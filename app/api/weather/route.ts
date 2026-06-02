import { NextResponse } from 'next/server';

const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;

function buildAdvice(weather: any, aqi = 42, uv = 4) {
  const condition = weather.weather?.[0]?.main || 'Clear';
  const description = weather.weather?.[0]?.description || 'stable skies';
  const temp = Math.round(weather.main?.temp ?? 20);
  const humidity = weather.main?.humidity ?? 50;

  const summary = `Today feels ${description} with ${humidity}% humidity and an air quality index of ${aqi}.`;
  const dos: string[] = [];
  const donts: string[] = [];
  if (aqi > 100) {
    dos.push('Keep windows closed and use air purifiers indoors');
    donts.push('Avoid intense outdoor exercise until air quality improves');
  } else {
    dos.push('Stay hydrated throughout the day');
    donts.push('Don’t stay too long in busy outdoor areas');
  }
  if (temp >= 28) {
    dos.push('Wear breathable, light clothing and seek shade periodically');
    donts.push('Avoid direct sun exposure during peak afternoon hours');
  }
  if (uv >= 7) {
    donts.push('Avoid unprotected sun exposure when UV levels are high');
  }
  return { summary, dos: dos.slice(0, 3), donts: donts.slice(0, 3) };
}

export async function GET(request: Request) {
  if (!OPENWEATHER_KEY) {
    return NextResponse.json({ message: 'OPENWEATHER_API_KEY is not configured on the server.' }, { status: 500 });
  }
  const url = new URL(request.url);
  const location = url.searchParams.get('location') || 'New York';

try {
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=metric&appid=${OPENWEATHER_KEY}`
    );
    if (!weatherRes.ok) {
      const body = await weatherRes.json().catch(() => ({}));
      return NextResponse.json({ message: body.message || 'Weather fetch failed' }, { status: weatherRes.status });
    }
    const weatherData = await weatherRes.json();
    const { coord } = weatherData;

    const pollutionRes = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${coord.lat}&lon=${coord.lon}&appid=${OPENWEATHER_KEY}`
    );
    const pollutionData = pollutionRes.ok ? await pollutionRes.json() : null;
    const aqi = pollutionData?.list?.[0]?.main?.aqi ? (pollutionData.list[0].main.aqi * 50) : 42;

    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&cnt=8&appid=${OPENWEATHER_KEY}`
    );
    const forecastData = forecastRes.ok ? await forecastRes.json() : null;
    const uvIndex = 4; // UV index is not available in standard forecast API, using default
    const rainProbability = Math.round((forecastData?.list?.[0]?.pop ?? 0) * 100);

    const advice = buildAdvice(weatherData, aqi, uvIndex);

    const response = {
      weather: {
        location: `${weatherData.name}, ${weatherData.sys?.country}`,
        temperature: Math.round(weatherData.main?.temp),
        feelsLike: Math.round(weatherData.main?.feels_like),
        humidity: weatherData.main?.humidity,
        windSpeed: Math.round((weatherData.wind?.speed ?? 0) * 3.6),
        condition: weatherData.weather?.[0]?.main,
        description: weatherData.weather?.[0]?.description,
        aqi,
        uvIndex: Math.round(uvIndex),
        visibility: Math.round((weatherData.visibility ?? 0) / 1000),
        pressure: weatherData.main?.pressure,
        feelsLikeTemp: Math.round(weatherData.main?.feels_like),
        rainChance: rainProbability,
        sunrise: new Date((weatherData.sys?.sunrise ?? 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sunset: new Date((weatherData.sys?.sunset ?? 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        clouds: weatherData.clouds?.all ?? 0,
        co2: null,
        pollutionLevel: aqi <= 50 ? 'Safe' : aqi <= 100 ? 'Moderate' : 'Dangerous',
        riskIndicator: aqi <= 50 ? 'Low' : aqi <= 100 ? 'Moderate' : 'High',
      },
      advice,
    };

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json({ message: 'Server error fetching weather data' }, { status: 500 });
  }
}
