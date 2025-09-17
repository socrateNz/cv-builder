import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"
import { generatePDF, generateTemplateHTML, type CVData } from "@/lib/pdf-generator"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = await createServerClient()

    // Get user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError || !user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    // Get CV data
    const { data: cv, error: cvError } = await supabase
      .from("cvs")
      .select(`
        *,
        cv_templates(name)
      `)
      .eq("id", params.id)
      .eq("user_id", user.id)
      .single()

    if (cvError || !cv) {
      return NextResponse.json({ error: "CV non trouvé" }, { status: 404 })
    }

    // Check if CV is published or user owns it
    if (cv.status !== "published" && cv.user_id !== user.id) {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 })
    }

    // Normalisez et sécurisez les données
    const safeCVData: CVData = {
      ...cv,
      experiences: Array.isArray(cv.experience) ? cv.experience : [],
      educations: Array.isArray(cv.education) ? cv.education : [],
      skills: Array.isArray(cv.skills) ? cv.skills : [],
      languages: Array.isArray(cv.languages) ? cv.languages : [],
      projects: Array.isArray(cv.projects) ? cv.projects : [],
      certifications: Array.isArray(cv.certifications) ? cv.certifications : [],
      personal_info: cv.personal_info || {
        email: '',
        phone: '',
        address: '',
        summary: '',
        lastName: '',
        firstName: ''
      }
    }

    // // Debug: vérifiez la structure
    // console.log("Safe CV data:", {
    //   exp: safeCVData.experiences.length,
    //   edu: safeCVData.education.length,
    //   skills: safeCVData.skills.length,
    //   hasPersonalInfo: !!safeCVData.personal_info
    // })

    // Utilisez le nom du template comme type
    const templateType = cv.cv_templates?.name?.toLowerCase() || "modern"

    // Generate HTML template
    const templateHtml = generateTemplateHTML(safeCVData, templateType)

    // Generate PDF
    const pdfBuffer = await generatePDF(safeCVData, templateHtml)

    // Return PDF
    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${cv.title.replace(/[^a-zA-Z0-9]/g, "_")}.pdf"`,
        "Content-Length": pdfBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error("Erreur génération PDF:", error)
    return NextResponse.json({ 
      error: "Erreur lors de la génération du PDF",
      details: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}