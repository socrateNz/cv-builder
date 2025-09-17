"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { CVPreview } from "@/components/cv-preview"
import { PaymentModal } from "@/components/payment-modal"

// Sample data for template previews
const sampleData = {
  personal_info: {
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@email.com",
    phone: "+33 6 12 34 56 78",
    address: "Paris, France",
    summary:
      "Développeur web passionné avec 5 ans d'expérience dans la création d'applications modernes et performantes.",
  },
  experience: [
    {
      company: "TechCorp",
      position: "Développeur Full Stack",
      startDate: "2020-01",
      endDate: "2024-12",
      current: true,
      description:
        "Développement d'applications web avec React, Node.js et PostgreSQL. Gestion d'équipe de 3 développeurs.",
    },
    {
      company: "StartupXYZ",
      position: "Développeur Frontend",
      startDate: "2018-06",
      endDate: "2019-12",
      current: false,
      description: "Création d'interfaces utilisateur modernes avec React et TypeScript.",
    },
  ],
  education: [
    {
      school: "École Supérieure d'Informatique",
      degree: "Master en Informatique",
      field: "Développement Web",
      startDate: "2016-09",
      endDate: "2018-06",
    },
  ],
  skills: ["JavaScript", "React", "Node.js", "PostgreSQL", "TypeScript", "Git"],
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([])
  const [userPayments, setUserPayments] = useState<any[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const supabase = createClient()

    // Get templates
    const { data: templatesData } = await supabase.from("cv_templates").select("*").order("name")

    // Get user payments
    const { data: paymentsData } = await supabase
      .from("payments")
      .select("*")
      .eq("status", "completed")
      .order("created_at", { ascending: false })

    setTemplates(templatesData || [])
    setUserPayments(paymentsData || [])
    setIsLoading(false)
  }

  const hasAccessToTemplate = (templateId: string) => {
    return userPayments.some((payment) => payment.template_id === templateId)
  }

  const handleTemplateAction = (template: any) => {
    if (template.is_premium && !hasAccessToTemplate(template.id)) {
      setSelectedTemplate(template)
      setShowPaymentModal(true)
    } else {
      // Redirect to create CV with this template
      window.location.href = `/cv/create?template=${template.id}`
    }
  }

  const handlePaymentSuccess = () => {
    loadData() // Reload to update payment status
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des templates...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="outline" className="mb-4 bg-transparent">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Templates de CV</h1>
          <p className="text-gray-600">Choisissez parmi nos templates professionnels</p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {templates.map((template) => {
            const hasAccess = !template.is_premium || hasAccessToTemplate(template.id)

            return (
              <Card key={template.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant={template.is_premium ? "default" : "secondary"}>
                        {template.is_premium ? `${template.price} XAF` : "Gratuit"}
                      </Badge>
                      {hasAccess && template.is_premium && (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Acheté
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 border rounded-lg overflow-hidden bg-white">
                    <div className="transform scale-[0.3] origin-top-left w-[333%] h-96 overflow-hidden">
                      <CVPreview data={sampleData} templateName={template.name} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button className="w-full" onClick={() => handleTemplateAction(template)}>
                      {template.is_premium && !hasAccess
                        ? `Acheter pour ${template.price} XAF`
                        : "Utiliser ce template"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {selectedTemplate && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          template={selectedTemplate}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  )
}
