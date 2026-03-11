import * as functions from "firebase-functions"

/**
 * Lightweight Firebase Functions examples for the starter.
 * Keep secret-backed Appizer work on the server side.
 */

export const helloWorld = functions.https.onRequest((request, response) => {
  response.send("Hello from the Appizer Firebase Starter!")
})

export const echo = functions.https.onCall((data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "User must be authenticated"
    )
  }

  return {
    message: "Echo",
    data,
    userId: context.auth.uid,
  }
})

export const appizerConfigStatus = functions.https.onRequest((_request, response) => {
  response.json({
    appizerEnabled: process.env.NEXT_PUBLIC_ENABLE_APPIZER === "true",
    hasRestApiKey: Boolean(process.env.APPIZER_API_KEY),
    hasMcpApiKey: Boolean(process.env.APPIZER_MCP_API_KEY),
    hasPublicAppId: Boolean(process.env.NEXT_PUBLIC_APPIZER_APP_ID),
  })
})
