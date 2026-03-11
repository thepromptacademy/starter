"use client"

import Script from "next/script"
import { useEffect, useState } from "react"
import { useAuthContext } from "@/components/auth-provider"
import { appizerConfig, isAppizerEnabled } from "@/lib/appizer/config"
import { identifyAppizerUser, initializeAppizer, setAppizerUserId, trackAppizerEvent } from "@/lib/appizer/client"

export function AppizerBootstrap() {
  const { user } = useAuthContext()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!ready || !user) return

    setAppizerUserId(user.uid)
    identifyAppizerUser({
      externalId: user.uid,
      email: user.email,
      name: user.displayName,
      firstName: user.displayName?.split(" ")?.[0] || null,
      lastName: user.displayName?.split(" ")?.slice(1).join(" ") || null,
    })

    trackAppizerEvent("firebase_auth_signed_in", {
      provider: user.providerData?.[0]?.providerId || "google",
      email_present: Boolean(user.email),
    })
  }, [ready, user])

  if (!isAppizerEnabled()) return null

  return (
    <Script
      src={appizerConfig.webSdkUrl}
      strategy="afterInteractive"
      onLoad={() => {
        const ok = initializeAppizer()
        setReady(ok)
      }}
    />
  )
}
