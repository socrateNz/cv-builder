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

interface ProfessionalTemplateProps {
  data: CVData
  className?: string
}

export function ProfessionalTemplate({ data, className = "" }: ProfessionalTemplateProps) {
  const { personal_info, experience = [], education = [], skills = [] } = data

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr + "-01")
    return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long" })
  }

  return (
    <div className={`bg-white shadow-lg max-w-4xl mx-auto ${className}`}>
      <div className="grid grid-cols-3 gap-0 min-h-screen">
        {/* Left Sidebar */}
        <div className="bg-gray-800 text-white p-6 space-y-6">
          {/* Personal Info */}
          <div className="text-center">
            <div className="w-32 h-32 bg-gray-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl font-bold">
                {personal_info?.firstName?.[0]}
                {personal_info?.lastName?.[0]}
              </span>
            </div>
            <h1 className="text-xl font-bold mb-2">
              {personal_info?.firstName} {personal_info?.lastName}
            </h1>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold mb-3 text-gray-300">CONTACT</h2>
            <div className="space-y-2 text-sm">
              {personal_info?.email && <p className="break-words">{personal_info.email}</p>}
              {personal_info?.phone && <p>{personal_info.phone}</p>}
              {personal_info?.address && <p className="break-words">{personal_info.address}</p>}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 text-gray-300">COMPÉTENCES</h2>
              <div className="space-y-2">
                {skills.map((skill, index) => (
                  <div key={index} className="text-sm">
                    <p>{skill}</p>
                    <div className="w-full bg-gray-600 rounded-full h-2 mt-1">
                      <div className="bg-white h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="col-span-2 p-8 space-y-8">
          {/* Summary */}
          {personal_info?.summary && (
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Profil Professionnel</h2>
              <p className="text-gray-700 leading-relaxed">{personal_info.summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">
                Expérience Professionnelle
              </h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{exp.position}</h3>
                        <p className="text-gray-600 font-medium">{exp.company}</p>
                      </div>
                      <span className="text-gray-500 text-sm font-medium">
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
              <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Formation</h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{edu.degree}</h3>
                        <p className="text-gray-600">{edu.school}</p>
                        {edu.field && <p className="text-gray-500">{edu.field}</p>}
                      </div>
                      <span className="text-gray-500 text-sm font-medium">
                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
