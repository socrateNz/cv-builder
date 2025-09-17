import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CreditCard, CheckCircle, XCircle, Clock } from "lucide-react"
import Link from "next/link"

export default async function PaymentsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user payments with template info
  const { data: payments } = await supabase
    .from("payments")
    .select(`
      *,
      cv_templates (
        name,
        description
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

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

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Terminé"
      case "failed":
        return "Échoué"
      case "pending":
        return "En attente"
      default:
        return "Inconnu"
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
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/dashboard">
              <Button variant="outline" className="mb-4 bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Paiements</h1>
            <p className="text-gray-600">Historique de vos achats de templates premium</p>
          </div>

          {payments && payments.length > 0 ? (
            <div className="space-y-4">
              {payments.map((payment) => (
                <Card key={payment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {getStatusIcon(payment.status)}
                        <div>
                          <CardTitle className="text-lg">
                            Template: {payment.cv_templates?.name || "Template supprimé"}
                          </CardTitle>
                          <CardDescription>{payment.cv_templates?.description}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          {payment.amount} {payment.currency}
                        </div>
                        <Badge variant={getStatusVariant(payment.status) as any}>{getStatusText(payment.status)}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <div>
                        <p>Méthode: {payment.payment_method}</p>
                        {payment.transaction_id && <p>Référence: {payment.transaction_id}</p>}
                      </div>
                      <div className="text-right">
                        <p>Date: {new Date(payment.created_at).toLocaleDateString("fr-FR")}</p>
                        <p>Heure: {new Date(payment.created_at).toLocaleTimeString("fr-FR")}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun paiement</h3>
                <p className="text-gray-600 mb-4">Vous n'avez effectué aucun achat de template premium</p>
                <Link href="/templates">
                  <Button>Voir les templates premium</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
