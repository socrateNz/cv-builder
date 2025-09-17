import { createClient } from "@/lib/supabase/server"

export async function isAdmin(): Promise<boolean> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) return false

    const { data: adminUser } = await supabase.from("admin_users").select("id").eq("id", user.id).single()

    return !!adminUser
  } catch {
    return false
  }
}

export async function requireAdmin() {
  const isAdminUser = await isAdmin()
  if (!isAdminUser) {
    throw new Error("Access denied: Admin privileges required")
  }
}
