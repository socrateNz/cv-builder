import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FileText, Mail } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">CV Builder</h1>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Mail className="h-16 w-16 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-600">Compte créé avec succès !</CardTitle>
              <CardDescription>Vérifiez votre email pour confirmer votre compte</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground mb-6">
                Nous avons envoyé un email de confirmation à votre adresse. Cliquez sur le lien dans l'email pour
                activer votre compte et commencer à créer vos CV.
              </p>

              <Alert className="mb-6 text-left">
                <AlertDescription>
                  <strong>Problème de confirmation ?</strong>{" "}
                  <Link href="/auth/email-help" className="text-blue-600 underline">
                    Consultez notre guide d'aide
                  </Link>
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <Link href="/auth/login">
                  <Button className="w-full">Retour à la connexion</Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full bg-transparent">
                    Retour à l'accueil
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
