import { AdminSetupGuide } from "@/components/admin-setup-guide"

export default function AdminSetupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Configuration Administrateur</h1>
          <p className="text-gray-600">Guide pour configurer le premier utilisateur administrateur</p>
        </div>

        <AdminSetupGuide />
      </div>
    </div>
  )
}
