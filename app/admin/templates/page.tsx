import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { isAdmin } from "@/lib/admin"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, BookTemplate as Template, Plus, Edit, Trash2, Eye } from "lucide-react"

export default async function AdminTemplatesPage() {
  const supabase = await createClient()

  // Check admin access
  const isAdminUser = await isAdmin()
  if (!isAdminUser) {
    redirect("/dashboard")
  }

  // Get all templates with usage stats
  const { data: templates } = await supabase
    .from("cv_templates")
    .select(`
      *,
      cvs(count),
      payments(count)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour Admin
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Template className="h-6 w-6 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">Gestion Templates</h1>
            </div>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouveau Template
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates?.map((template) => (
            <Card key={template.id}>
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
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Usage Stats */}
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{template.cvs?.[0]?.count || 0}</div>
                      <div className="text-sm text-blue-600">CV créés</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{template.payments?.[0]?.count || 0}</div>
                      <div className="text-sm text-green-600">Ventes</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Eye className="h-4 w-4 mr-1" />
                      Aperçu
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Template Info */}
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>Créé le {new Date(template.created_at).toLocaleDateString("fr-FR")}</div>
                    {template.is_premium && (
                      <div>Revenus: {((template.payments?.[0]?.count || 0) * template.price).toLocaleString()} XAF</div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
