import { NextRequest, NextResponse } from "next/server"
import { createAppizerAudience } from "@/lib/appizer/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await createAppizerAudience(body)
    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create Appizer audience" },
      { status: 500 }
    )
  }
}
