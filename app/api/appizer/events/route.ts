import { NextRequest, NextResponse } from "next/server"
import { trackServerEvent } from "@/lib/appizer/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await trackServerEvent({
      ...body,
      ip: request.headers.get("x-forwarded-for") || undefined,
      ua: request.headers.get("user-agent") || undefined,
    })
    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to track Appizer event" },
      { status: 500 }
    )
  }
}
