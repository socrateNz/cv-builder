interface CVData {
  personal_info?: {
    firstName?: string
    lastName?: string
    email?: string
    phone?: string
    address?: string
    summary?: string
  }
  experience?: Array<{
    company: string
    position: string
    startDate: string
    endDate: string
    current?: boolean
    description: string
  }>
  education?: Array<{
    school: string
    degree: string
    field: string
    startDate: string
    endDate: string
    description?: string
  }>
  skills?: string[]
}

interface MinimalistTemplateProps {
  data: CVData
  className?: string
}

export function MinimalistTemplate({ data, className = "" }: MinimalistTemplateProps) {
  const { personal_info, experience = [], education = [], skills = [] } = data

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr + "-01")
    return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long" })
  }

  return (
    <div className={`bg-white shadow-lg max-w-4xl mx-auto ${className}`}>
      <div className="p-12 space-y-12">
        {/* Header - Ultra minimal */}
        <header className="text-center border-b border-gray-200 pb-8">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            {personal_info?.firstName} {personal_info?.lastName}
          </h1>
          <div className="flex justify-center gap-8 text-gray-600 text-sm">
            {personal_info?.email && <span>{personal_info.email}</span>}
            {personal_info?.phone && <span>{personal_info.phone}</span>}
            {personal_info?.address && <span>{personal_info.address}</span>}
          </div>
        </header>

        {/* Summary */}
        {personal_info?.summary && (
          <section>
            <p className="text-gray-700 leading-relaxed text-lg font-light text-center max-w-3xl mx-auto">
              {personal_info.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-xl font-light text-gray-900 mb-8 text-center uppercase tracking-widest">Expérience</h2>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                  <p className="text-gray-600 mb-2">{exp.company}</p>
                  <p className="text-gray-500 text-sm mb-4">
                    {formatDate(exp.startDate)} - {exp.current ? "Présent" : formatDate(exp.endDate)}
                  </p>
                  {exp.description && (
                    <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-xl font-light text-gray-900 mb-8 text-center uppercase tracking-widest">Formation</h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-lg font-medium text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-600">{edu.school}</p>
                  {edu.field && <p className="text-gray-500">{edu.field}</p>}
                  <p className="text-gray-500 text-sm">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-xl font-light text-gray-900 mb-8 text-center uppercase tracking-widest">Compétences</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill, index) => (
                <span key={index} className="text-gray-700 font-light">
                  {skill}
                  {index < skills.length - 1 && <span className="text-gray-400 ml-4">•</span>}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
