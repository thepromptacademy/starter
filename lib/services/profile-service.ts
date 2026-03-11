import { getDocument } from "@/lib/firebase/firestore"
import type { UserProfile } from "@/lib/types/profile"

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const profile = await getDocument<UserProfile>("users", userId)
    if (!profile) {
      return {
        id: userId,
        role: "viewer",
      }
    }
    return {
      id: userId,
      role: profile.role || "viewer",
      displayName: profile.displayName || null,
      email: profile.email || null,
    }
  } catch {
    return {
      id: userId,
      role: "viewer",
    }
  }
}
