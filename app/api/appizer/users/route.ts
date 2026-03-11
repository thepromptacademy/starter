import { NextRequest, NextResponse } from "next/server"
import { createOrUpdateAppizerUser } from "@/lib/appizer/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await createOrUpdateAppizerUser(body)
    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to sync Appizer user" },
      { status: 500 }
    )
  }
}
