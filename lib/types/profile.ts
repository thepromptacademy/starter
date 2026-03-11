export type UserRole = "admin" | "creator" | "viewer"

export interface UserProfile {
  id?: string
  role?: UserRole
  displayName?: string | null
  email?: string | null
}
