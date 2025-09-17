import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default async function AdminStatsPage() {
  const supabase = await createServerClient()

  // Statistiques générales
  const [{ count: totalUsers }, { count: totalCVs }, { count: totalPayments }, { data: recentActivity }] =
    await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("cvs").select("*", { count: "exact", head: true }),
      supabase.from("payments").select("*", { count: "exact", head: true }),
      supabase
        .from("cvs")
        .select(`
        id,
        title,
        status,
        created_at,
        profiles!inner(full_name)
      `)
        .order("created_at", { ascending: false })
        .limit(10),
    ])

  // Statistiques des paiements
  const { data: paymentStats } = await supabase.from("payments").select("status, amount")

  const totalRevenue = paymentStats?.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0) || 0

  const pendingPayments = paymentStats?.filter((p) => p.status === "pending").length || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Statistiques détaillées</h1>
        <p className="text-gray-600">Analyse approfondie de l'activité</p>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Utilisateurs totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">CVs créés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCVs}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Revenus totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue.toLocaleString()} FCFA</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Paiements en attente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingPayments}</div>
          </CardContent>
        </Card>
      </div>

      {/* Activité récente */}
      <Card>
        <CardHeader>
          <CardTitle>Activité récente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity?.map((cv) => (
              <div key={cv.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div>
                  <p className="font-medium">{cv.title}</p>
                  <p className="text-sm text-gray-600">par {cv.profiles[0]?.full_name}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={cv.status === "published" ? "success" : cv.status === "draft" ? "warning" : "default"}
                  >
                    {cv.status}
                  </Badge>
                  <span className="text-sm text-gray-500">{new Date(cv.created_at).toLocaleDateString("fr-FR")}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
