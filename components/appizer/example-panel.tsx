"use client"

import { useMemo, useState } from "react"
import { appizerConfig, isAppizerEnabled } from "@/lib/appizer/config"
import { trackAppizerEvent } from "@/lib/appizer/client"
import { Button } from "@/components/ui/button"

export function AppizerExamplePanel() {
  const enabled = isAppizerEnabled()
  const [lastEvent, setLastEvent] = useState<string | null>(null)

  const status = useMemo(() => {
    if (!appizerConfig.enabled) return "disabled"
    if (!appizerConfig.appId) return "missing app id"
    return "ready"
  }, [])

  const handleTrack = (eventName: string) => {
    trackAppizerEvent(eventName, {
      source: "starter_dashboard",
      ts: new Date().toISOString(),
    })
    setLastEvent(eventName)
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Appizer starter layer</h2>
          <p className="text-sm text-gray-600 mt-1">
            This template ships with Appizer event tracking, auto page views, form auto-hooking, and server-side helpers for analytics, audiences, and push workflows.
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${enabled ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
          {status}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">Client SDK</p>
          <p className="mt-2 text-sm text-gray-700">Web SDK loads globally from the root layout and auto-tracks page views plus eligible forms.</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">User sync</p>
          <p className="mt-2 text-sm text-gray-700">Authenticated Firebase users are identified in Appizer so downstream campaigns and analytics work immediately.</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="text-xs uppercase tracking-wide text-gray-500">Server actions</p>
          <p className="mt-2 text-sm text-gray-700">Ready-made API routes proxy analytics, audiences, notifications, and user/event sync without exposing secrets.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={() => handleTrack("starter_cta_clicked")}>Track starter CTA</Button>
        <Button type="button" variant="outline" onClick={() => handleTrack("starter_demo_viewed")}>Track demo view</Button>
      </div>

      <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
        <p className="font-medium text-gray-900">What to edit next</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Replace the sample events with your product events.</li>
          <li>Use the `/api/appizer/*` routes for secure analytics, audience creation, and push operations.</li>
          <li>Disable or remove Appizer cleanly by setting <code>NEXT_PUBLIC_ENABLE_APPIZER=false</code>.</li>
        </ul>
        {lastEvent ? <p className="mt-3 text-xs text-gray-500">Last tracked event: {lastEvent}</p> : null}
      </div>
    </div>
  )
}
