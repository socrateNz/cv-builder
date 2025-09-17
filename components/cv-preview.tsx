"use client"

import { ModernTemplate } from "./cv-templates/modern-template"
import { ProfessionalTemplate } from "./cv-templates/professional-template"
import { CreativeTemplate } from "./cv-templates/creative-template"
import { MinimalistTemplate } from "./cv-templates/minimalist-template"
import { TechnicalTemplate } from "./cv-templates/technical-template"

interface CVPreviewProps {
  data: any
  templateName?: string
  className?: string
}

export function CVPreview({ data, templateName = "moderne", className = "" }: CVPreviewProps) {
  const renderTemplate = () => {
    switch (templateName.toLowerCase()) {
      case "professionnel":
        return <ProfessionalTemplate data={data} className={className} />
      case "créatif":
        return <CreativeTemplate data={data} className={className} />
      case "minimaliste":
        return <MinimalistTemplate data={data} className={className} />
      case "technique":
        return <TechnicalTemplate data={data} className={className} />
      case "moderne":
      default:
        return <ModernTemplate data={data} className={className} />
    }
  }

  return <div className="cv-preview">{renderTemplate()}</div>
}
