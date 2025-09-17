import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CVForm } from "@/components/cv-form"

export default async function EditCVPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error) {
    redirect("/auth/login")
  }

  // Get the CV data
  const { data: cv } = await supabase
    .from("cvs")
    .select(`
      *,
      cv_templates (
        name,
        is_premium
      )
    `)
    .eq("id", id)
    .eq("user_id", user?.id)
    .single()

  if (!cv) {
    redirect("/dashboard")
  }

  // Get available templates
  const { data: templates } = await supabase.from("cv_templates").select("*").order("name")

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Modifier le CV</h1>
            <p className="text-gray-600">Modifiez les informations de votre CV "{cv.title}"</p>
          </div>
          <CVForm templates={templates || []} initialData={cv} cvId={cv.id} />
        </div>
      </div>
    </div>
  )
}
