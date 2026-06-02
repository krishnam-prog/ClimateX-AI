import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

// Load local env first for development, then fallback to .env if needed.
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const openWeatherKey = process.env.OPENWEATHER_API_KEY;
const openAQUrl = process.env.OPENAQ_API_URL || 'https://api.openaq.org/v2/latest';

if (!openWeatherKey) {
  // Don't crash the whole server if the API key is missing; log and handle per-request.
  // This allows the frontend or dev environment to still load while returning
  // a clear error from the API route if someone tries to use weather features.
  // eslint-disable-next-line no-console
  console.warn('Warning: OPENWEATHER_API_KEY is not set. Weather endpoints will return an error.');
}

app.use(cors());
app.use(express.json());

function buildAdvice(weather: any, aqi = 0, uv = 4) {
  const condition = weather.weather?.[0]?.main || 'Clear';
  const description = weather.weather?.[0]?.description || 'stable skies';
  const temp = Math.round(weather.main?.temp ?? 20);
  const humidity = weather.main?.humidity ?? 50;

  const summary = `Today feels ${description} with ${humidity}% humidity and an air quality index of ${aqi}. Expect smart weather alerts and lifestyle guidance tailored for your location.`;
  const dos = [];
  const donts = [];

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
  } else if (temp <= 12) {
    dos.push('Layer up with warmer activewear to stay comfortable');
    donts.push('Avoid prolonged exposure to cold winds without protection');
  } else {
    dos.push('Enjoy fresh air and take breaks in green zones');
    donts.push('Avoid overheating by staying hydrated');
  }

  if (uv >= 7) {
    donts.push('Avoid unprotected sun exposure when UV levels are high');
  }

  if (condition.toLowerCase().includes('rain') || condition.toLowerCase().includes('storm')) {
    dos.push('Carry a waterproof jacket or umbrella');
    donts.push('Avoid open rooftop or riverside activities');
  }

  if (condition.toLowerCase().includes('snow')) {
    dos.push('Keep warm and choose footwear with secure traction');
    donts.push('Avoid slippery walkways and icy roads');
  }

  return { summary, dos: dos.slice(0, 3), donts: donts.slice(0, 3) };
}

function getPollutionLevel(aqi: number) {
  if (aqi <= 50) return 'Safe';
  if (aqi <= 100) return 'Moderate';
  return 'Dangerous';
}

app.get('/api/weather', async (req, res) => {
  const location = String(req.query.location || 'New York');

  if (!openWeatherKey) {
    return res.status(500).json({ message: 'OPENWEATHER_API_KEY is not configured on the server.' });
  }

  try {
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=metric&appid=${openWeatherKey}`
    );
    if (!weatherRes.ok) {
      const body = await weatherRes.json();
      return res.status(weatherRes.status).json({ message: body.message || 'Weather fetch failed' });
    }
    const weatherData = await weatherRes.json();
    const { coord } = weatherData;

    const pollutionRes = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${coord.lat}&lon=${coord.lon}&appid=${openWeatherKey}`
    );
    const pollutionData = pollutionRes.ok ? await pollutionRes.json() : null;
    const aqi = pollutionData?.list?.[0]?.main?.aqi ? (pollutionData.list[0].main.aqi * 50) : 42;

    const openAQRes = await fetch(`${openAQUrl}?coordinates=${coord.lat},${coord.lon}&radius=5000&limit=1`);
    const openAQData = openAQRes.ok ? await openAQRes.json() : null;
    const co2 = openAQData?.results?.[0]?.measurements?.find((m: any) => m.parameter === 'co2')?.value ?? 415;

    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/onecall?lat=${coord.lat}&lon=${coord.lon}&exclude=minutely,daily,alerts&units=metric&appid=${openWeatherKey}`
    );
    const forecastData = forecastRes.ok ? await forecastRes.json() : null;
    const uvIndex = forecastData?.current?.uvi ?? 4;
    const rainProbability = Math.round((forecastData?.hourly?.[0]?.pop ?? 0) * 100);

    const advice = buildAdvice(weatherData, aqi, uvIndex);
    const response = {
      weather: {
        location: `${weatherData.name}, ${weatherData.sys.country}`,
        temperature: Math.round(weatherData.main.temp),
        feelsLike: Math.round(weatherData.main.feels_like),
        humidity: weatherData.main.humidity,
        windSpeed: Math.round(weatherData.wind.speed * 3.6),
        condition: weatherData.weather[0].main,
        description: weatherData.weather[0].description,
        aqi,
        uvIndex: Math.round(uvIndex),
        visibility: Math.round(weatherData.visibility / 1000),
        pressure: weatherData.main.pressure,
        feelsLikeTemp: Math.round(weatherData.main.feels_like),
        rainChance: rainProbability,
        sunrise: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sunset: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        clouds: weatherData.clouds.all,
        co2: Math.round(co2),
        pollutionLevel: getPollutionLevel(aqi),
        riskIndicator: aqi <= 50 ? 'Low' : aqi <= 100 ? 'Moderate' : 'High',
      },
      advice,
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching weather data' });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`ClimateX backend running on http://localhost:${port}`);
});
