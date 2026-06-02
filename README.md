# ClimateX AI

A premium futuristic weather intelligence platform built with Next.js, Tailwind CSS, Framer Motion, and React Three Fiber.

## Features
- 3D rotating Earth with interactive weather experience
- Real-time weather search with AI-powered recommendations
- CO₂ and AQI monitoring dashboard with climate risk insights
- Dynamic weather backgrounds and animated weather visuals
- Voice search support for live city queries
- Responsive futuristic glassmorphism UI
- Backend proxy API with OpenWeather and OpenAQ integration

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your API keys:
   ```bash
   copy .env.example .env
   ```
3. Start development servers:
   ```bash
   npm run dev
   ```

## Environment Variables
- `OPENWEATHER_API_KEY` - Your OpenWeatherMap API key
- `OPENAQ_API_URL` - Optional OpenAQ base URL (default provided)
- `PORT` - Backend server port (default `4000`)
- `BACKEND_URL` - Local backend address used by the Next API proxy

## Notes
The frontend runs on Next.js and proxies weather requests through `app/api/weather/route.ts` to the backend server.
The backend server powers AI-style daily guidance, CO₂ metrics, and live weather intelligence.

## Environment Variables
- `OPENWEATHER_API_KEY` - Your OpenWeatherMap API key
- `OPENAQ_API_URL` - Optional OpenAQ base URL (default provided)
- `PORT` - Backend server port (default `4000`)

## Notes
The backend server runs separately on `http://localhost:4000` and provides the weather and AI-style recommendation API endpoints.
