import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_URL || 'http://localhost:4000';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get('location') || 'New York';
  const response = await fetch(`${backendUrl}/api/weather?location=${encodeURIComponent(location)}`);
  const data = await response.json();
  return NextResponse.json(data, { status: response.status });
}
