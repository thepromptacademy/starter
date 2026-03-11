import { appizerConfig, isAppizerEnabled } from "./config"

export type AppizerUserPayload = {
  appId?: string
  websiteUrl?: string
  email?: string | null
  firstName?: string | null
  lastName?: string | null
  name?: string | null
  externalId?: string | null
}

type AppizerWebApi = {
  init: (options: Record<string, unknown>) => void
  trackEvent: (eventName: string, properties?: Record<string, unknown>, options?: Record<string, unknown>) => void
  setUserId: (userId: string) => void
  getUserId?: () => string
  sendUser?: (options: Record<string, unknown>, payload: Record<string, unknown>) => Promise<unknown>
}

function getAppizerWeb(): AppizerWebApi | null {
  if (typeof window === "undefined") return null
  return window.AppizerWeb || null
}

export function initializeAppizer() {
  if (!isAppizerEnabled()) return false
  const appizer = getAppizerWeb()
  if (!appizer) return false

  appizer.init({
    appId: appizerConfig.appId,
    apiBase: appizerConfig.apiBase,
    autoHook: true,
    autoEvents: true,
    debug: appizerConfig.debug,
  })

  return true
}

export function setAppizerUserId(userId: string) {
  const appizer = getAppizerWeb()
  if (!appizer || !userId) return
  appizer.setUserId(userId)
}

export function identifyAppizerUser(payload: AppizerUserPayload) {
  const appizer = getAppizerWeb()
  if (!appizer || !appizer.sendUser || !isAppizerEnabled()) return

  const websiteUrl = typeof window !== "undefined" ? window.location.origin : undefined

  void appizer.sendUser(
    {
      appId: appizerConfig.appId,
      websiteUrl,
    },
    {
      appId: appizerConfig.appId,
      websiteUrl,
      ...payload,
    }
  )
}

export function trackAppizerEvent(eventName: string, properties?: Record<string, unknown>) {
  const appizer = getAppizerWeb()
  if (!appizer || !eventName) return
  appizer.trackEvent(eventName, properties)
}
