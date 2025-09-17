import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CVPreview } from "@/components/cv-preview"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit } from "lucide-react"
import Link from "next/link"
import { PDFDownloadButton } from "@/components/pdf-download-button"

export default async function CVPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get the CV data with template info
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
    .eq("user_id", user.id)
    .single()

  if (!cv) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{cv.title}</h1>
              <p className="text-sm text-gray-600">Template: {cv.cv_templates?.name || "Moderne"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/cv/edit/${cv.id}`}>
              <Button variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </Button>
            </Link>
            <PDFDownloadButton cvId={cv.id} title={cv.title} />
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <CVPreview data={cv} templateName={cv.cv_templates?.name || "moderne"} />
        </div>
      </div>
    </div>
  )
}
