import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CVForm } from "@/components/cv-form"

export default async function CreateCVPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get available templates
  const { data: templates } = await supabase.from("cv_templates").select("*").order("name")

  const initialData = params.template
    ? {
        template_id: params.template,
      }
    : undefined

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Créer un nouveau CV</h1>
            <p className="text-gray-600">Remplissez les informations pour créer votre CV professionnel</p>
          </div>
          <CVForm templates={templates || []} initialData={initialData} />
        </div>
      </div>
    </div>
  )
}
