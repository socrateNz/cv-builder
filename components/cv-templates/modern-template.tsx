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

interface ModernTemplateProps {
  data: CVData
  className?: string
}

export function ModernTemplate({ data, className = "" }: ModernTemplateProps) {
  const { personal_info, experience = [], education = [], skills = [] } = data

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr + "-01")
    return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long" })
  }

  return (
    <div className={`bg-white shadow-lg max-w-4xl mx-auto ${className}`}>
      {/* Header Section */}
      <div className="bg-blue-600 text-white p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">
            {personal_info?.firstName} {personal_info?.lastName}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-blue-100">
            {personal_info?.email && <span>{personal_info.email}</span>}
            {personal_info?.phone && <span>{personal_info.phone}</span>}
            {personal_info?.address && <span>{personal_info.address}</span>}
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Summary */}
        {personal_info?.summary && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">
              Profil Professionnel
            </h2>
            <p className="text-gray-700 leading-relaxed">{personal_info.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">
              Expérience Professionnelle
            </h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-blue-200 pl-4">
                  <div className="flex flex-wrap justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{exp.position}</h3>
                      <p className="text-blue-600 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-gray-500 text-sm">
                      {formatDate(exp.startDate)} - {exp.current ? "Présent" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && <p className="text-gray-700 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">Formation</h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="border-l-4 border-blue-200 pl-4">
                  <div className="flex flex-wrap justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{edu.degree}</h3>
                      <p className="text-blue-600">{edu.school}</p>
                      {edu.field && <p className="text-gray-600">{edu.field}</p>}
                    </div>
                    <span className="text-gray-500 text-sm">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
