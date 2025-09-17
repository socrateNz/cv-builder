"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface PDFDownloadButtonProps {
  cvId: string
  title: string
  variant?: "default" | "outline" | "secondary"
  size?: "default" | "sm" | "lg"
}

export function PDFDownloadButton({ cvId, title, variant = "default", size = "default" }: PDFDownloadButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDownload = async () => {

    setIsGenerating(true)

    try {
      const response = await fetch(`/api/cv/${cvId}/pdf`)

      if (!response.ok) {
        throw new Error("Erreur lors de la génération du PDF")
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${title.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      toast.success("PDF téléchargé avec succès!")
    } catch (error) {
      console.error("Erreur téléchargement PDF:", error)
      toast.error("Erreur lors du téléchargement du PDF")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Button onClick={handleDownload} disabled={isGenerating} variant={variant} size={size} className="gap-2">
      {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
      {isGenerating ? "Génération..." : "Télécharger PDF"}
    </Button>
  )
}
