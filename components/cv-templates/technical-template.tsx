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

interface TechnicalTemplateProps {
  data: CVData
  className?: string
}

export function TechnicalTemplate({ data, className = "" }: TechnicalTemplateProps) {
  const { personal_info, experience = [], education = [], skills = [] } = data

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    const date = new Date(dateStr + "-01")
    return date.toLocaleDateString("fr-FR", { year: "numeric", month: "long" })
  }

  return (
    <div className={`bg-gray-900 text-green-400 shadow-lg max-w-4xl mx-auto font-mono ${className}`}>
      {/* Terminal-style header */}
      <div className="bg-gray-800 p-4 border-b border-green-400">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-gray-400 text-sm ml-4">~/cv/{personal_info?.firstName?.toLowerCase()}</span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Header */}
        <section>
          <div className="text-green-400 mb-4">
            <span className="text-gray-500">$</span> whoami
          </div>
          <h1 className="text-3xl font-bold mb-2">
            {personal_info?.firstName} {personal_info?.lastName}
          </h1>
          <div className="text-gray-400 space-y-1">
            {personal_info?.email && (
              <div>
                <span className="text-green-400">email:</span> {personal_info.email}
              </div>
            )}
            {personal_info?.phone && (
              <div>
                <span className="text-green-400">phone:</span> {personal_info.phone}
              </div>
            )}
            {personal_info?.address && (
              <div>
                <span className="text-green-400">location:</span> {personal_info.address}
              </div>
            )}
          </div>
        </section>

        {/* Summary */}
        {personal_info?.summary && (
          <section>
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> cat about.txt
            </div>
            <p className="text-gray-300 leading-relaxed bg-gray-800 p-4 rounded border-l-4 border-green-400">
              {personal_info.summary}
            </p>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> ls skills/
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {skills.map((skill, index) => (
                <div key={index} className="text-gray-300 bg-gray-800 px-3 py-1 rounded">
                  <span className="text-green-400">./</span>
                  {skill}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> git log --oneline experience/
            </div>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="bg-gray-800 p-4 rounded border-l-4 border-blue-400">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-blue-400 font-bold">{exp.position}</h3>
                      <p className="text-gray-300">{exp.company}</p>
                    </div>
                    <span className="text-gray-500 text-sm">
                      {formatDate(exp.startDate)} - {exp.current ? "HEAD" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="text-gray-400 text-sm">
                      <span className="text-green-400">commit:</span> {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> find education/ -type f
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-800 p-4 rounded border-l-4 border-purple-400">
                  <h3 className="text-purple-400 font-bold">{edu.degree}</h3>
                  <p className="text-gray-300">{edu.school}</p>
                  {edu.field && <p className="text-gray-400">{edu.field}</p>}
                  <p className="text-gray-500 text-sm">
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="text-gray-500 text-sm border-t border-gray-700 pt-4">
          <span className="text-gray-500">$</span> echo "Thanks for reviewing my profile!"
        </div>
      </div>
    </div>
  )
}
