import { getAppizerServerConfig } from "./config"

type AppizerRequestOptions = {
  path: string
  method?: string
  body?: unknown
  headers?: Record<string, string>
}

export async function appizerRequest<T>({ path, method = "GET", body, headers = {} }: AppizerRequestOptions): Promise<T> {
  const { apiBase, apiKey } = getAppizerServerConfig()

  if (!apiKey) {
    throw new Error("APPIZER_API_KEY is not configured")
  }

  const response = await fetch(`${apiBase.replace(/\/$/, "")}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  })

  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    const message = data?.message || data?.error || `Appizer request failed (${response.status})`
    throw new Error(message)
  }

  return data as T
}

export async function trackServerEvent(body: {
  event_name: string
  user_id: string
  properties?: Record<string, unknown>
  ip?: string
  ua?: string
}) {
  return appizerRequest({
    path: "/v1/events",
    method: "POST",
    body,
  })
}

export async function createOrUpdateAppizerUser(body: {
  user_id: string
  email?: string | null
  phone?: string | null
  properties?: Record<string, unknown>
  origin?: Record<string, unknown>
}) {
  return appizerRequest({
    path: "/v1/users",
    method: "POST",
    body,
  })
}

export async function queryAppizerAnalytics(body: {
  query: string
  app_id?: string
  format?: "json" | "csv"
}) {
  const { appId } = getAppizerServerConfig()
  return appizerRequest({
    path: "/v1/analytics/query",
    method: "POST",
    body: {
      app_id: body.app_id || appId,
      query: body.query,
      format: body.format || "json",
    },
  })
}

export async function createAppizerAudience(body: {
  name: string
  criteria: string
  description?: string
  app_id?: string
}) {
  const { appId } = getAppizerServerConfig()
  return appizerRequest({
    path: "/v1/audiences",
    method: "POST",
    body: {
      app_id: body.app_id || appId,
      name: body.name,
      criteria: body.criteria,
      description: body.description,
    },
  })
}

export async function sendAppizerPush(body: Record<string, unknown>) {
  return appizerRequest({
    path: "/v1/notifications/send-push",
    method: "POST",
    body,
  })
}
