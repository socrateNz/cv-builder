import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { isAdmin } from "@/lib/admin"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, CreditCard, CheckCircle, XCircle, Clock, DollarSign } from "lucide-react"

export default async function AdminPaymentsPage() {
  const supabase = await createClient()

  // Check admin access
  const isAdminUser = await isAdmin()
  if (!isAdminUser) {
    redirect("/dashboard")
  }

  // Get all payments with user and template info
  const { data: payments } = await supabase
    .from("payments")
    .select(`
      *,
      profiles(first_name, last_name, email),
      cv_templates(name)
    `)
    .order("created_at", { ascending: false })

  // Calculate stats
  const totalRevenue = payments?.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0) || 0
  const pendingPayments = payments?.filter((p) => p.status === "pending").length || 0
  const completedPayments = payments?.filter((p) => p.status === "completed").length || 0
  const failedPayments = payments?.filter((p) => p.status === "failed").length || 0

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "failed":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-600" />
      default:
        return <CreditCard className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "failed":
        return "destructive"
      case "pending":
        return "secondary"
      default:
        return "outline"
    }
  }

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
              <CreditCard className="h-6 w-6 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-900">Gestion Paiements</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenus Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalRevenue.toLocaleString()} XAF</div>
              <p className="text-xs text-muted-foreground">Paiements confirmés</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Terminés</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedPayments}</div>
              <p className="text-xs text-muted-foreground">Paiements réussis</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En Attente</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingPayments}</div>
              <p className="text-xs text-muted-foreground">À confirmer</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Échoués</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{failedPayments}</div>
              <p className="text-xs text-muted-foreground">Paiements ratés</p>
            </CardContent>
          </Card>
        </div>

        {/* Payments List */}
        <Card>
          <CardHeader>
            <CardTitle>Tous les paiements ({payments?.length || 0})</CardTitle>
            <CardDescription>Historique complet des transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments?.map((payment) => (
                <div key={payment.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {getStatusIcon(payment.status)}
                      <div>
                        <h3 className="font-semibold">
                          {payment.profiles?.first_name} {payment.profiles?.last_name}
                        </h3>
                        <p className="text-sm text-gray-600">{payment.profiles?.email}</p>
                        <p className="text-sm text-gray-600">Template: {payment.cv_templates?.name}</p>
                        {payment.transaction_id && (
                          <p className="text-xs text-gray-500">Réf: {payment.transaction_id}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold mb-2">
                        {payment.amount} {payment.currency}
                      </div>
                      <Badge variant={getStatusVariant(payment.status) as any}>{payment.status}</Badge>
                      <div className="text-xs text-gray-500 mt-2">
                        {new Date(payment.created_at).toLocaleDateString("fr-FR")} à{" "}
                        {new Date(payment.created_at).toLocaleTimeString("fr-FR")}
                      </div>
                    </div>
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
