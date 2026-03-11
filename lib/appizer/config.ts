const appizerEnabled = process.env.NEXT_PUBLIC_ENABLE_APPIZER === "true"

export const appizerConfig = {
  enabled: appizerEnabled,
  appId: process.env.NEXT_PUBLIC_APPIZER_APP_ID || "",
  apiBase: process.env.NEXT_PUBLIC_APPIZER_API_BASE || "https://api.appizer.com",
  webSdkUrl: process.env.NEXT_PUBLIC_APPIZER_WEB_SDK_URL || "https://cdn.appizer.com/js/appizer-web.js",
  debug: process.env.NEXT_PUBLIC_APPIZER_DEBUG === "true",
}

export function isAppizerEnabled() {
  return Boolean(appizerConfig.enabled && appizerConfig.appId)
}

export function getAppizerServerConfig() {
  return {
    apiKey: process.env.APPIZER_API_KEY || "",
    appId: process.env.APPIZER_SERVER_APP_ID || process.env.NEXT_PUBLIC_APPIZER_APP_ID || "",
    apiBase: process.env.APPIZER_API_BASE || process.env.NEXT_PUBLIC_APPIZER_API_BASE || "https://api.appizer.com",
    mcpApiKey: process.env.APPIZER_MCP_API_KEY || "",
  }
}
