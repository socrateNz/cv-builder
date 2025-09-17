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

interface CreativeTemplateProps {
  data: CVData
  className?: string
}

export function CreativeTemplate({ data, className = "" }: CreativeTemplateProps) {
  const { personal_info, experience = [], education = [], skills = [] } = data

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr + "-01")
    return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long" })
  }

  return (
    <div className={`bg-white shadow-lg max-w-4xl mx-auto ${className}`}>
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white p-8">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold">
              {personal_info?.firstName?.[0]}
              {personal_info?.lastName?.[0]}
            </span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">
              {personal_info?.firstName} {personal_info?.lastName}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/90">
              {personal_info?.email && <span>{personal_info.email}</span>}
              {personal_info?.phone && <span>{personal_info.phone}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Summary with creative styling */}
        {personal_info?.summary && (
          <section>
            <div className="relative">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
                À Propos
              </h2>
              <div className="absolute -top-2 -left-2 w-12 h-12 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-50"></div>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{personal_info.summary}</p>
          </section>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6">
                  Expérience
                </h2>
                <div className="space-y-6">
                  {experience.map((exp, index) => (
                    <div key={index} className="relative pl-6">
                      <div className="absolute left-0 top-2 w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                      <div className="absolute left-1.5 top-5 w-0.5 h-full bg-gradient-to-b from-purple-200 to-transparent"></div>
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                        <h3 className="text-lg font-bold text-gray-800">{exp.position}</h3>
                        <p className="text-purple-600 font-medium">{exp.company}</p>
                        <p className="text-gray-500 text-sm mb-2">
                          {formatDate(exp.startDate)} - {exp.current ? "Présent" : formatDate(exp.endDate)}
                        </p>
                        {exp.description && <p className="text-gray-700">{exp.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Education */}
            {education.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6">
                  Formation
                </h2>
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <div key={index} className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg">
                      <h3 className="text-lg font-bold text-gray-800">{edu.degree}</h3>
                      <p className="text-orange-600 font-medium">{edu.school}</p>
                      {edu.field && <p className="text-gray-600">{edu.field}</p>}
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
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6">
                  Compétences
                </h2>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
