import { NextRequest, NextResponse } from "next/server"
import { queryAppizerAnalytics } from "@/lib/appizer/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await queryAppizerAnalytics(body)
    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to query Appizer analytics" },
      { status: 500 }
    )
  }
}
