"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Loader2, CheckCircle, XCircle, Smartphone } from "lucide-react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  template: {
    id: string
    name: string
    price: number
    description: string
  }
  onSuccess: () => void
}

export function PaymentModal({ isOpen, onClose, template, onSuccess }: PaymentModalProps) {
  const [phone, setPhone] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [paymentStep, setPaymentStep] = useState<"form" | "processing" | "success" | "error">("form")
  const [paymentData, setPaymentData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handlePayment = async () => {
    if (!phone.trim()) {
      setError("Le numéro de téléphone est requis")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Initiate payment
      const response = await fetch("/api/payments/initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          templateId: template.id,
          phone: phone.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error("Erreur lors de l'initiation du paiement")
      }

      const data = await response.json()
      setPaymentData(data)
      setPaymentStep("processing")

      // Poll for payment status
      const pollPayment = async () => {
        try {
          const statusResponse = await fetch(`/api/payments/status/${data.paymentId}`)
          const statusData = await statusResponse.json()

          if (statusData.status === "completed") {
            setPaymentStep("success")
            setTimeout(() => {
              onSuccess()
              onClose()
            }, 2000)
          } else if (statusData.status === "failed") {
            setPaymentStep("error")
            setError("Le paiement a échoué")
          } else {
            // Continue polling
            setTimeout(pollPayment, 3000)
          }
        } catch (error) {
          console.error("Error polling payment status:", error)
        }
      }

      // Start polling after a short delay
      setTimeout(pollPayment, 5000)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Une erreur s'est produite")
      setPaymentStep("error")
    } finally {
      setIsLoading(false)
    }
  }

  const resetModal = () => {
    setPaymentStep("form")
    setPhone("")
    setError(null)
    setPaymentData(null)
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Acheter le template premium</DialogTitle>
          <DialogDescription>Achetez le template "{template.name}" pour créer des CV professionnels</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Template Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold">{template.name}</h3>
              <Badge>{template.price} XAF</Badge>
            </div>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>

          {paymentStep === "form" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Ex: 237612345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">Numéro Mobile Money (Orange Money, MTN Mobile Money)</p>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <div className="flex gap-2">
                <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                  Annuler
                </Button>
                <Button onClick={handlePayment} disabled={isLoading} className="flex-1">
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Traitement...
                    </>
                  ) : (
                    `Payer ${template.price} XAF`
                  )}
                </Button>
              </div>
            </div>
          )}

          {paymentStep === "processing" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Smartphone className="h-16 w-16 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Paiement en cours</h3>
                <p className="text-sm text-gray-600 mb-4">Composez le code USSD suivant sur votre téléphone :</p>
                <div className="bg-gray-100 p-3 rounded-lg font-mono text-lg font-bold text-center">
                  {paymentData?.ussdCode}
                </div>
                <p className="text-xs text-gray-500 mt-2">Opérateur: {paymentData?.operator}</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Loader2 className="h-4 w-4 animate-spin" />
                En attente de confirmation...
              </div>
            </div>
          )}

          {paymentStep === "success" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-600 mb-2">Paiement réussi !</h3>
                <p className="text-sm text-gray-600">
                  Votre achat a été confirmé. Vous pouvez maintenant utiliser le template premium.
                </p>
              </div>
            </div>
          )}

          {paymentStep === "error" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <XCircle className="h-16 w-16 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-600 mb-2">Paiement échoué</h3>
                <p className="text-sm text-gray-600">{error}</p>
              </div>
              <Button onClick={resetModal} variant="outline" className="bg-transparent">
                Réessayer
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
