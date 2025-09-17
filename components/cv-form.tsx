"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trash2, Save, ArrowLeft, Eye } from "lucide-react"
import Link from "next/link"
import { CVPreview } from "./cv-preview"

interface Template {
  id: string
  name: string
  description: string
  is_premium: boolean
  price: number
}

interface CVFormProps {
  templates: Template[]
  initialData?: any
  cvId?: string
}

export function CVForm({ templates, initialData, cvId }: CVFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  // Form state
  const [title, setTitle] = useState(initialData?.title || "")
  const [templateId, setTemplateId] = useState(initialData?.template_id || "")

  // Personal info
  const [personalInfo, setPersonalInfo] = useState({
    firstName: initialData?.personal_info?.firstName || "",
    lastName: initialData?.personal_info?.lastName || "",
    email: initialData?.personal_info?.email || "",
    phone: initialData?.personal_info?.phone || "",
    address: initialData?.personal_info?.address || "",
    summary: initialData?.personal_info?.summary || "",
    ...initialData?.personal_info,
  })

  // Experience
  const [experience, setExperience] = useState(
    initialData?.experience || [
      {
        id: Date.now(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ],
  )

  // Education
  const [education, setEducation] = useState(
    initialData?.education || [
      {
        id: Date.now(),
        school: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ],
  )

  // Skills
  const [skills, setSkills] = useState(initialData?.skills || [""])

  const selectedTemplate = templates.find((t) => t.id === templateId)

  const getCurrentCVData = () => ({
    title,
    personal_info: personalInfo,
    experience: experience.filter((exp) => exp.company || exp.position),
    education: education.filter((edu) => edu.school || edu.degree),
    skills: skills.filter((skill) => skill.trim()),
  })

  const handleSave = async (isDraft = true) => {
    if (!title.trim()) {
      setError("Le titre du CV est requis")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error("Utilisateur non connecté")

      const cvData = {
        title,
        template_id: templateId || null,
        personal_info: personalInfo,
        experience: experience.filter((exp) => exp.company || exp.position),
        education: education.filter((edu) => edu.school || edu.degree),
        skills: skills.filter((skill) => skill.trim()),
        is_completed: !isDraft,
        user_id: user.id,
      }

      let result
      if (cvId) {
        // Update existing CV
        result = await supabase.from("cvs").update(cvData).eq("id", cvId).select()
      } else {
        // Create new CV
        result = await supabase.from("cvs").insert(cvData).select()
      }

      if (result.error) throw result.error

      if (!isDraft && result.data?.[0]) {
        // Redirect to preview if completing the CV
        router.push(`/cv/preview/${result.data[0].id}`)
      } else {
        router.push("/dashboard")
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Une erreur s'est produite")
    } finally {
      setIsLoading(false)
    }
  }

  // ... existing code for add/remove/update functions ...
  const addExperience = () => {
    setExperience([
      ...experience,
      {
        id: Date.now(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ])
  }

  const removeExperience = (id: number) => {
    setExperience(experience.filter((exp) => exp.id !== id))
  }

  const updateExperience = (id: number, field: string, value: any) => {
    setExperience(experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now(),
        school: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ])
  }

  const removeEducation = (id: number) => {
    setEducation(education.filter((edu) => edu.id !== id))
  }

  const updateEducation = (id: number, field: string, value: any) => {
    setEducation(education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  const addSkill = () => {
    setSkills([...skills, ""])
  }

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index))
  }

  const updateSkill = (index: number, value: string) => {
    setSkills(skills.map((skill, i) => (i === index ? value : skill)))
  }

  if (showPreview) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setShowPreview(false)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'édition
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleSave(true)} disabled={isLoading}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder brouillon
            </Button>
            <Button onClick={() => handleSave(false)} disabled={isLoading}>
              {isLoading ? "Enregistrement..." : "Terminer le CV"}
            </Button>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <CVPreview data={getCurrentCVData()} templateName={selectedTemplate?.name || "moderne"} />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/dashboard">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour au dashboard
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowPreview(true)}>
            <Eye className="h-4 w-4 mr-2" />
            Aperçu
          </Button>
          <Button variant="outline" onClick={() => handleSave(true)} disabled={isLoading}>
            <Save className="h-4 w-4 mr-2" />
            Sauvegarder brouillon
          </Button>
          <Button onClick={() => handleSave(false)} disabled={isLoading}>
            {isLoading ? "Enregistrement..." : "Terminer le CV"}
          </Button>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

      {/* ... existing form content ... */}
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Informations générales</CardTitle>
          <CardDescription>Titre et template de votre CV</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Titre du CV *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: CV Développeur Web"
            />
          </div>
          <div>
            <Label htmlFor="template">Template</Label>
            <Select value={templateId} onValueChange={setTemplateId}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir un template" />
              </SelectTrigger>
              <SelectContent>
                {templates.map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    <div className="flex items-center gap-2">
                      {template.name}
                      {template.is_premium && (
                        <Badge variant="secondary" className="text-xs">
                          Premium
                        </Badge>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for different sections */}
      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="personal">Personnel</TabsTrigger>
          <TabsTrigger value="experience">Expérience</TabsTrigger>
          <TabsTrigger value="education">Formation</TabsTrigger>
          <TabsTrigger value="skills">Compétences</TabsTrigger>
        </TabsList>

        {/* Personal Info Tab */}
        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Informations personnelles</CardTitle>
              <CardDescription>Vos coordonnées et présentation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    value={personalInfo.firstName}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    value={personalInfo.lastName}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, lastName: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={personalInfo.email}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={personalInfo.phone}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  value={personalInfo.address}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="summary">Résumé professionnel</Label>
                <Textarea
                  id="summary"
                  value={personalInfo.summary}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                  placeholder="Décrivez brièvement votre profil professionnel..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Experience Tab */}
        <TabsContent value="experience">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Expérience professionnelle</CardTitle>
                  <CardDescription>Vos expériences de travail</CardDescription>
                </div>
                <Button onClick={addExperience} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {experience.map((exp, index) => (
                <div key={exp.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Expérience {index + 1}</h4>
                    {experience.length > 1 && (
                      <Button variant="outline" size="sm" onClick={() => removeExperience(exp.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Entreprise</Label>
                      <Input
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Poste</Label>
                      <Input
                        value={exp.position}
                        onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date de début</Label>
                      <Input
                        type="month"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Date de fin</Label>
                      <Input
                        type="month"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                        disabled={exp.current}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                      placeholder="Décrivez vos responsabilités et réalisations..."
                      rows={3}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Education Tab */}
        <TabsContent value="education">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Formation</CardTitle>
                  <CardDescription>Votre parcours éducatif</CardDescription>
                </div>
                <Button onClick={addEducation} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {education.map((edu, index) => (
                <div key={edu.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Formation {index + 1}</h4>
                    {education.length > 1 && (
                      <Button variant="outline" size="sm" onClick={() => removeEducation(edu.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>École/Université</Label>
                      <Input value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} />
                    </div>
                    <div>
                      <Label>Diplôme</Label>
                      <Input value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>Domaine d'étude</Label>
                    <Input value={edu.field} onChange={(e) => updateEducation(edu.id, "field", e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date de début</Label>
                      <Input
                        type="month"
                        value={edu.startDate}
                        onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Date de fin</Label>
                      <Input
                        type="month"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Compétences</CardTitle>
                  <CardDescription>Vos compétences techniques et soft skills</CardDescription>
                </div>
                <Button onClick={addSkill} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={skill}
                    onChange={(e) => updateSkill(index, e.target.value)}
                    placeholder="Ex: JavaScript, Communication, Gestion de projet..."
                  />
                  {skills.length > 1 && (
                    <Button variant="outline" size="sm" onClick={() => removeSkill(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
