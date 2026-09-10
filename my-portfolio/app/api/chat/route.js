import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.LOCAL_TUNNEL_URL;
const API_SECRET = process.env.LOCAL_API_SECRET;

export async function POST(request) {
  try {
    if (!API_BASE_URL) {
      return NextResponse.json(
        { error: "Tunnel URL not configured" },
        { status: 500 }
      );
    }

    const body = await request.json();

    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(API_SECRET ? { Authorization: `Bearer ${API_SECRET}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Backend service error" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to connect to backend" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!API_BASE_URL) {
      return NextResponse.json({ status: "offline" }, { status: 503 });
    }

    // Ping the backend or root endpoint to verify connection
    const res = await fetch(`${API_BASE_URL}/health`, {
      method: "GET",
      headers: {
        ...(API_SECRET ? { Authorization: `Bearer ${API_SECRET}` } : {}),
      },
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      return NextResponse.json({ status: "offline" }, { status: res.status });
    }

    return NextResponse.json({ status: "online" }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ status: "offline" }, { status: 500 });
  }
}