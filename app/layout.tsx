import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ClimateX AI – Future of Weather Intelligence',
  description: 'A cinematic AI weather intelligence platform with real-time weather, AQI, CO2 monitoring, and 3D visualization.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white">{children}</body>
    </html>
  );
}
