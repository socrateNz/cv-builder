import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { FileText, Plus, Edit, Download, Trash2, Eye, CreditCard } from "lucide-react"
import { LogoutButton } from "@/components/logout-button"
import { PDFDownloadButton } from "@/components/pdf-download-button"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Get user CVs
  const { data: cvs } = await supabase
    .from("cvs")
    .select(`
      *,
      cv_templates (
        name,
        is_premium
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  // Get payment stats
  const { data: payments } = await supabase
    .from("payments")
    .select("status")
    .eq("user_id", user.id)
    .eq("status", "completed")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">CV Builder</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Bonjour, {profile?.first_name || user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h2>
          <p className="text-gray-600">Gérez vos CV et créez-en de nouveaux</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                Nouveau CV
              </CardTitle>
              <CardDescription>Créez un nouveau CV professionnel</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/cv/create">
                <Button className="w-full">Créer un CV</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Mes CV
              </CardTitle>
              <CardDescription>Vous avez {cvs?.length || 0} CV(s)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{cvs?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-purple-600" />
                Templates
              </CardTitle>
              <CardDescription>Explorez nos templates premium</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/templates">
                <Button variant="outline" className="w-full bg-transparent">
                  Voir les templates
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-orange-600" />
                Paiements
              </CardTitle>
              <CardDescription>{payments?.length || 0} achat(s) effectué(s)</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/payments">
                <Button variant="outline" className="w-full bg-transparent">
                  Voir l'historique
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* CV List */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Mes CV</h3>
          {cvs && cvs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cvs.map((cv) => (
                <Card key={cv.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{cv.title}</CardTitle>
                        <CardDescription>
                          Template: {cv.cv_templates?.name || "Aucun"}
                          {cv.cv_templates?.is_premium && (
                            <Badge className="ml-2" variant="secondary">
                              Premium
                            </Badge>
                          )}
                        </CardDescription>
                      </div>
                      <Badge variant={cv.is_completed ? "default" : "secondary"}>
                        {cv.is_completed ? "Terminé" : "Brouillon"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link href={`/cv/edit/${cv.id}`}>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Modifier
                        </Button>
                      </Link>
                      <Link href={`/cv/preview/${cv.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Aperçu
                        </Button>
                      </Link>
                      {cv.is_completed && (
                        <PDFDownloadButton cvId={cv.id} title={cv.title} variant="outline" size="sm" />
                      )}
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Créé le {new Date(cv.created_at).toLocaleDateString("fr-FR")}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun CV créé</h3>
                <p className="text-gray-600 mb-4">Commencez par créer votre premier CV professionnel</p>
                <Link href="/cv/create">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Créer mon premier CV
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
