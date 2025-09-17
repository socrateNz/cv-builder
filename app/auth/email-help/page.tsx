import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { FileText, Mail, AlertTriangle } from "lucide-react"

export default function EmailHelpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">CV Builder</h1>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="h-16 w-16 text-yellow-600" />
              </div>
              <CardTitle className="text-2xl text-yellow-600">Email non confirmé</CardTitle>
              <CardDescription>Solutions pour résoudre le problème de confirmation d'email</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <Mail className="h-4 w-4" />
                <AlertDescription>
                  <strong>Problème :</strong> Vous recevez le message "Email not confirmed" lors de la connexion.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Solutions :</h3>

                <div className="space-y-3">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <p className="font-medium">1. Vérifiez votre boîte email</p>
                    <p className="text-sm text-muted-foreground">
                      Cherchez un email de confirmation de Supabase et cliquez sur le lien de confirmation.
                    </p>
                  </div>

                  <div className="border-l-4 border-yellow-500 pl-4">
                    <p className="font-medium">2. Pour l'admin (développement)</p>
                    <p className="text-sm text-muted-foreground">
                      Si vous configurez un compte admin, exécutez le script{" "}
                      <code className="bg-muted px-1 rounded">006_confirm_admin_email.sql</code>
                      pour confirmer automatiquement l'email.
                    </p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <p className="font-medium">3. Créer un nouveau compte</p>
                    <p className="text-sm text-muted-foreground">
                      Si le problème persiste, créez un nouveau compte avec une autre adresse email.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/auth/login">
                  <Button className="w-full">Retour à la connexion</Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button variant="outline" className="w-full bg-transparent">
                    Créer un nouveau compte
                  </Button>
                </Link>
                <Link href="/admin-setup">
                  <Button variant="ghost" className="w-full">
                    Guide configuration admin
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
