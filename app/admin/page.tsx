import { createServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Users, FileText, CreditCard, BookTemplate as Template, TrendingUp, DollarSign, UserCheck } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = createServerClient()

  // Get statistics
  const [
    { count: totalUsers },
    { count: totalCVs },
    { count: totalPayments },
    { count: totalTemplates },
    { data: recentPayments },
    { data: recentUsers },
  ] = await Promise.all([
    (await supabase).from("profiles").select("*", { count: "exact", head: true }),
    (await supabase).from("cvs").select("*", { count: "exact", head: true }),
    (await supabase).from("payments").select("*", { count: "exact", head: true }),
    (await supabase).from("cv_templates").select("*", { count: "exact", head: true }),
    (await supabase)
      .from("payments")
      .select(`*, profiles(first_name, last_name), cv_templates(name)`)
      .order("created_at", { ascending: false })
      .limit(5),
    (await supabase).from("profiles").select("*").order("created_at", { ascending: false }).limit(5),
  ])

  // Calculate revenue
  const { data: completedPayments } = await (await supabase).from("payments").select("amount").eq("status", "completed")
  const totalRevenue = completedPayments?.reduce((sum, payment) => sum + payment.amount, 0) || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600">Vue d'ensemble de l'application CV Builder</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilisateurs Total</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers || 0}</div>
            <p className="text-xs text-muted-foreground">Comptes créés</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CV Créés</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCVs || 0}</div>
            <p className="text-xs text-muted-foreground">CV générés</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenus</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue.toLocaleString()} FCFA</div>
            <p className="text-xs text-muted-foreground">Ventes templates</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Templates</CardTitle>
            <Template className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTemplates || 0}</div>
            <p className="text-xs text-muted-foreground">Templates disponibles</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/admin/users">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Utilisateurs
              </CardTitle>
              <CardDescription>Gérer les comptes utilisateurs</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/admin/templates">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Template className="h-5 w-5 text-green-600" />
                Templates
              </CardTitle>
              <CardDescription>Gérer les templates de CV</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/admin/payments">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-purple-600" />
                Paiements
              </CardTitle>
              <CardDescription>Suivre les transactions</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/admin/stats">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-orange-600" />
                Statistiques
              </CardTitle>
              <CardDescription>Analytics détaillées</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle>Paiements Récents</CardTitle>
            <CardDescription>Les 5 dernières transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments?.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {payment.profiles?.first_name} {payment.profiles?.last_name}
                    </p>
                    <p className="text-sm text-gray-600">{payment.cv_templates?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{payment.amount} FCFA</p>
                    <Badge
                      variant={
                        payment.status === "completed" ? "success" : payment.status === "failed" ? "error" : "warning"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card>
          <CardHeader>
            <CardTitle>Nouveaux Utilisateurs</CardTitle>
            <CardDescription>Les 5 dernières inscriptions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers?.map((user) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <UserCheck className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {user.first_name} {user.last_name}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{new Date(user.created_at).toLocaleDateString("fr-FR")}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
