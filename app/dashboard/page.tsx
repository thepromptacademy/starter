"use client"

import { useEffect } from "react"
import { useAuth } from "@/lib/firebase/auth-guard"
import { signOut } from "@/lib/firebase/auth"
import { useRouter } from "next/navigation"
import { AppizerExamplePanel } from "@/components/appizer/example-panel"
import { trackAppizerEvent } from "@/lib/appizer/client"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    trackAppizerEvent("starter_dashboard_loaded", {
      area: "dashboard",
    })
  }, [])

  const handleSignOut = async () => {
    trackAppizerEvent("starter_sign_out_clicked", {
      area: "dashboard",
    })
    await signOut()
    router.push("/")
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome to the Appizer Firebase Starter Kit
        </h1>
        <p className="text-gray-600 mb-6">
          Signed in as {user?.email}. Firebase handles auth and core app infrastructure, while Appizer is pre-wired for event tracking, user sync, analytics workflows, audience creation, and notification scaffolding.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="font-semibold text-gray-900 mb-2">What ships by default</h2>
            <p className="text-sm text-gray-600">
              Google auth, Firebase config, Appizer Web SDK bootstrap, secure Appizer API routes, and agent instructions for future vibe-coded changes.
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="font-semibold text-gray-900 mb-2">What stays removable</h2>
            <p className="text-sm text-gray-600">
              Set <code>NEXT_PUBLIC_ENABLE_APPIZER=false</code> to disable it, or remove the dedicated <code>lib/appizer</code> and <code>components/appizer</code> modules later.
            </p>
          </div>
        </div>
      </div>

      <AppizerExamplePanel />

      <div>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
