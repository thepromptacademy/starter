import { NextRequest, NextResponse } from "next/server"
import { sendAppizerPush } from "@/lib/appizer/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await sendAppizerPush(body)
    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send Appizer push notification" },
      { status: 500 }
    )
  }
}
