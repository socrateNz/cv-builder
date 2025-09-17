import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { FileText, Zap, Shield, Download } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">CV Builder</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Connexion</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Créer un compte</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Nouveau : Templates Premium disponibles
          </Badge>
          <h2 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            Créez votre CV professionnel en quelques minutes
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
            Utilisez nos templates modernes et notre interface intuitive pour créer un CV qui vous démarque
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Commencer gratuitement
              </Button>
            </Link>
            <Link href="#templates">
              <Button size="lg" variant="outline">
                Voir les templates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Pourquoi choisir CV Builder ?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Zap className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>Rapide et Simple</CardTitle>
                <CardDescription>Interface intuitive pour créer votre CV en moins de 10 minutes</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Sécurisé</CardTitle>
                <CardDescription>Vos données sont protégées et stockées de manière sécurisée</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Download className="h-12 w-12 text-purple-600 mb-4" />
                <CardTitle>Export PDF</CardTitle>
                <CardDescription>Téléchargez votre CV en PDF haute qualité prêt à envoyer</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section id="templates" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Nos Templates</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center">
                  <FileText className="h-16 w-16 text-blue-600" />
                </div>
                <CardTitle>Moderne</CardTitle>
                <CardDescription>Template épuré et moderne</CardDescription>
                <Badge variant="secondary">Gratuit</Badge>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-4 flex items-center justify-center">
                  <FileText className="h-16 w-16 text-green-600" />
                </div>
                <CardTitle>Créatif</CardTitle>
                <CardDescription>Pour les secteurs créatifs</CardDescription>
                <Badge>Premium - 2500 XAF</Badge>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <div className="h-48 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg mb-4 flex items-center justify-center">
                  <FileText className="h-16 w-16 text-purple-600" />
                </div>
                <CardTitle>Technique</CardTitle>
                <CardDescription>Optimisé pour les développeurs</CardDescription>
                <Badge>Premium - 3000 XAF</Badge>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="h-6 w-6" />
            <span className="text-xl font-bold">CV Builder</span>
          </div>
          <p className="text-gray-400">© 2024 CV Builder. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
