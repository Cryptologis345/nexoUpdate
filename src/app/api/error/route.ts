import { NextResponse } from "next/server";

export async function GET() {
  // Always fail with 503 Service Unavailable for server configuration issues
  return NextResponse.json(
    { error: "Server configuration issues" },
    { status: 503 }
  );
}

export async function POST() {
  return NextResponse.json(
    {
      message: 'Session refreshed',
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
