import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"

export function AdminSetupGuide() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <InfoIcon className="h-5 w-5" />
          Configuration Admin
        </CardTitle>
        <CardDescription>Guide pour créer le premier utilisateur administrateur</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            <strong>Étapes pour créer un admin :</strong>
          </AlertDescription>
        </Alert>

        <div className="space-y-3 text-sm">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-medium">1. Créer un compte utilisateur</p>
            <p className="text-muted-foreground">
              Inscrivez-vous normalement avec l'email que vous voulez utiliser comme admin (ex: admin@cvbuilder.com)
            </p>
          </div>

          <div className="border-l-4 border-yellow-500 pl-4">
            <p className="font-medium">2. Confirmer l'email (si nécessaire)</p>
            <p className="text-muted-foreground">
              Si vous recevez "Email not confirmed", exécutez le script{" "}
              <code className="bg-muted px-1 rounded">006_confirm_admin_email.sql</code>
              pour confirmer automatiquement l'email admin
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-medium">3. Récupérer l'ID utilisateur</p>
            <p className="text-muted-foreground">
              Connectez-vous à votre base de données Supabase et trouvez l'ID dans la table auth.users
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-medium">4. Exécuter le script admin</p>
            <p className="text-muted-foreground">
              Lancez le script <code className="bg-muted px-1 rounded">005_create_default_admin.sql</code>
              en modifiant l'email ou l'UUID selon votre cas
            </p>
          </div>

          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-medium">5. Accéder à l'admin</p>
            <p className="text-muted-foreground">
              Vous pouvez maintenant accéder à <code className="bg-muted px-1 rounded">/admin</code>
              avec votre compte promu administrateur
            </p>
          </div>
        </div>

        <Alert className="border-yellow-500">
          <AlertDescription>
            <strong>Problème "Email not confirmed" ?</strong> Exécutez d'abord le script{" "}
            <code className="bg-muted px-1 rounded">006_confirm_admin_email.sql</code> pour confirmer automatiquement
            l'email admin, puis connectez-vous normalement.
          </AlertDescription>
        </Alert>

        <Alert>
          <AlertDescription>
            <strong>Sécurité :</strong> Assurez-vous de changer l'email par défaut et d'utiliser un mot de passe fort
            pour votre compte admin.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
