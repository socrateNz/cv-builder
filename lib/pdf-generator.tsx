import puppeteer from "puppeteer"

export interface CVData {
  experiences: any
  id: string
  title: string
  template_id: string
  personal_info: {
    first_name: string
    last_name: string
    email: string
    phone: string
    address: string
    linkedin?: string
    website?: string
  }
  professional_summary: string
  work_experience: Array<{
    company: string
    position: string
    start_date: string
    end_date?: string
    description: string
    current: boolean
  }>
  education: Array<{
    institution: string
    degree: string
    field: string
    start_date: string
    end_date?: string
    current: boolean
  }>
  skills: {
    [x: string]: any
    technical: string[]
    languages: Array<{
      language: string
      level: string
    }>
    soft_skills: string[]
  }
  certifications?: Array<{
    name: string
    issuer: string
    date: string
  }>
}

export async function generatePDF(cvData: CVData, templateHtml: string): Promise<Buffer> {
  const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    executablePath: executablePath || undefined,
  })

  try {
    const page = await browser.newPage()

    // Set viewport for consistent rendering
    await page.setViewport({ width: 1200, height: 1600 })

    // Set content with the template HTML
    await page.setContent(templateHtml, {
      waitUntil: "networkidle0",
    })

    // Generate PDF
    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "0.5in",
        right: "0.5in",
        bottom: "0.5in",
        left: "0.5in",
      },
    })

    return Buffer.from(pdf)
  } finally {
    await browser.close()
  }
}

export function generateTemplateHTML(cvData: CVData, templateType: string): string {
  const { personal_info, professional_summary, work_experience, education, skills, certifications } = cvData

  switch (templateType) {
    case "modern":
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>${personal_info.first_name} ${personal_info.last_name} - CV</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 800px; margin: 0 auto; background: white; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px; text-align: center; }
            .header h1 { font-size: 2.5em; margin-bottom: 10px; }
            .header p { font-size: 1.1em; opacity: 0.9; }
            .contact-info { display: flex; justify-content: center; gap: 20px; margin-top: 20px; flex-wrap: wrap; }
            .contact-item { font-size: 0.9em; }
            .content { padding: 40px; }
            .section { margin-bottom: 30px; }
            .section-title { font-size: 1.4em; color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 5px; margin-bottom: 15px; }
            .experience-item, .education-item { margin-bottom: 20px; }
            .item-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
            .item-title { font-weight: bold; color: #333; }
            .item-date { color: #666; font-size: 0.9em; }
            .item-company { color: #667eea; font-weight: 500; }
            .item-description { margin-top: 8px; color: #555; }
            .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
            .skill-category h4 { color: #667eea; margin-bottom: 8px; }
            .skill-list { list-style: none; }
            .skill-list li { padding: 2px 0; }
            .language-item { display: flex; justify-content: space-between; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${personal_info.first_name} ${personal_info.last_name}</h1>
              <div class="contact-info">
                <div class="contact-item">${personal_info.email}</div>
                <div class="contact-item">${personal_info.phone}</div>
                <div class="contact-item">${personal_info.address}</div>
                ${personal_info.linkedin ? `<div class="contact-item">${personal_info.linkedin}</div>` : ""}
              </div>
            </div>
            
            <div class="content">
              ${
                professional_summary
                  ? `
                <div class="section">
                  <h2 class="section-title">Résumé Professionnel</h2>
                  <p>${professional_summary}</p>
                </div>
              `
                  : ""
              }
              
              <div class="section">
                <h2 class="section-title">Expérience Professionnelle</h2>
                ${work_experience
                  .map(
                    (exp) => `
                  <div class="experience-item">
                    <div class="item-header">
                      <div>
                        <div class="item-title">${exp.position}</div>
                        <div class="item-company">${exp.company}</div>
                      </div>
                      <div class="item-date">${exp.start_date} - ${exp.current ? "Présent" : exp.end_date}</div>
                    </div>
                    <div class="item-description">${exp.description}</div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              
              <div class="section">
                <h2 class="section-title">Formation</h2>
                ${education
                  .map(
                    (edu) => `
                  <div class="education-item">
                    <div class="item-header">
                      <div>
                        <div class="item-title">${edu.degree} en ${edu.field}</div>
                        <div class="item-company">${edu.institution}</div>
                      </div>
                      <div class="item-date">${edu.start_date} - ${edu.current ? "En cours" : edu.end_date}</div>
                    </div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              
              <div class="section">
                <h2 class="section-title">Compétences</h2>
                <div class="skills-grid">
                  <div class="skill-category">
                    <h4>Compétences Techniques</h4>
                    <ul class="skill-list">
                      ${skills.technical.map((skill) => `<li>${skill}</li>`).join("")}
                    </ul>
                  </div>
                  <div class="skill-category">
                    <h4>Langues</h4>
                    <ul class="skill-list">
                      ${skills.languages
                        .map(
                          (lang) => `
                        <li class="language-item">
                          <span>${lang.language}</span>
                          <span>${lang.level}</span>
                        </li>
                      `,
                        )
                        .join("")}
                    </ul>
                  </div>
                  <div class="skill-category">
                    <h4>Compétences Transversales</h4>
                    <ul class="skill-list">
                      ${skills.soft_skills.map((skill) => `<li>${skill}</li>`).join("")}
                    </ul>
                  </div>
                </div>
              </div>
              
              ${
                certifications && certifications.length > 0
                  ? `
                <div class="section">
                  <h2 class="section-title">Certifications</h2>
                  ${certifications
                    .map(
                      (cert) => `
                    <div class="education-item">
                      <div class="item-header">
                        <div>
                          <div class="item-title">${cert.name}</div>
                          <div class="item-company">${cert.issuer}</div>
                        </div>
                        <div class="item-date">${cert.date}</div>
                      </div>
                    </div>
                  `,
                    )
                    .join("")}
                </div>
              `
                  : ""
              }
            </div>
          </div>
        </body>
        </html>
      `

    case "professional":
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>${personal_info.first_name} ${personal_info.last_name} - CV</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Times New Roman', serif; line-height: 1.5; color: #333; background: #f8f9fa; }
            .container { max-width: 800px; margin: 0 auto; background: white; box-shadow: 0 0 20px rgba(0,0,0,0.1); }
            .header { background: #2c3e50; color: white; padding: 30px; }
            .header h1 { font-size: 2.2em; margin-bottom: 8px; }
            .header .subtitle { font-size: 1.1em; opacity: 0.9; margin-bottom: 15px; }
            .contact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
            .contact-item { font-size: 0.9em; }
            .content { padding: 30px; }
            .section { margin-bottom: 25px; }
            .section-title { font-size: 1.3em; color: #2c3e50; border-bottom: 1px solid #2c3e50; padding-bottom: 3px; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1px; }
            .experience-item, .education-item { margin-bottom: 18px; padding-bottom: 15px; border-bottom: 1px solid #eee; }
            .item-header { margin-bottom: 8px; }
            .item-title { font-weight: bold; font-size: 1.1em; }
            .item-meta { color: #666; font-style: italic; margin-top: 2px; }
            .item-description { margin-top: 8px; text-align: justify; }
            .skills-section { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
            .skill-category h4 { color: #2c3e50; margin-bottom: 8px; font-size: 1em; }
            .skill-list { list-style: none; }
            .skill-list li { padding: 1px 0; font-size: 0.95em; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${personal_info.first_name} ${personal_info.last_name}</h1>
              <div class="contact-grid">
                <div class="contact-item">📧 ${personal_info.email}</div>
                <div class="contact-item">📱 ${personal_info.phone}</div>
                <div class="contact-item">📍 ${personal_info.address}</div>
                ${personal_info.linkedin ? `<div class="contact-item">🔗 ${personal_info.linkedin}</div>` : ""}
              </div>
            </div>
            
            <div class="content">
              ${
                professional_summary
                  ? `
                <div class="section">
                  <h2 class="section-title">Profil Professionnel</h2>
                  <p style="text-align: justify;">${professional_summary}</p>
                </div>
              `
                  : ""
              }
              
              <div class="section">
                <h2 class="section-title">Expérience Professionnelle</h2>
                ${work_experience
                  .map(
                    (exp) => `
                  <div class="experience-item">
                    <div class="item-header">
                      <div class="item-title">${exp.position}</div>
                      <div class="item-meta">${exp.company} • ${exp.start_date} - ${exp.current ? "Présent" : exp.end_date}</div>
                    </div>
                    <div class="item-description">${exp.description}</div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              
              <div class="section">
                <h2 class="section-title">Formation Académique</h2>
                ${education
                  .map(
                    (edu) => `
                  <div class="education-item">
                    <div class="item-header">
                      <div class="item-title">${edu.degree} en ${edu.field}</div>
                      <div class="item-meta">${edu.institution} • ${edu.start_date} - ${edu.current ? "En cours" : edu.end_date}</div>
                    </div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              
              <div class="section">
                <h2 class="section-title">Compétences & Qualifications</h2>
                <div class="skills-section">
                  <div class="skill-category">
                    <h4>Compétences Techniques</h4>
                    <ul class="skill-list">
                      ${skills.technical.map((skill) => `<li>• ${skill}</li>`).join("")}
                    </ul>
                  </div>
                  <div class="skill-category">
                    <h4>Langues</h4>
                    <ul class="skill-list">
                      ${skills.languages.map((lang) => `<li>• ${lang.language} (${lang.level})</li>`).join("")}
                    </ul>
                  </div>
                  <div class="skill-category">
                    <h4>Compétences Transversales</h4>
                    <ul class="skill-list">
                      ${skills.soft_skills.map((skill) => `<li>• ${skill}</li>`).join("")}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `

    default:
      return generateTemplateHTML(cvData, "modern")
  }
}
