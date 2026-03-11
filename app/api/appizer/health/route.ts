import { NextResponse } from "next/server"
import { getAppizerServerConfig } from "@/lib/appizer/config"

export async function GET() {
  const config = getAppizerServerConfig()

  return NextResponse.json({
    enabled: process.env.NEXT_PUBLIC_ENABLE_APPIZER === "true",
    hasPublicAppId: Boolean(process.env.NEXT_PUBLIC_APPIZER_APP_ID),
    hasApiKey: Boolean(config.apiKey),
    hasMcpKey: Boolean(config.mcpApiKey),
    apiBase: config.apiBase,
    appId: config.appId || null,
  })
}
