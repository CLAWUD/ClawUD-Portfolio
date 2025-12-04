const experience = [
  {
    title: "Bachelor of Engineering in Computer Engineering",
    company: "Vidyavardhini's College of Engineering and Technology",
    period: "2022 – Present",
    description:
      "Specialized coursework in Object-Oriented Programming, Data Structures & Algorithms, and Embedded Systems",
    achievements: [
      "Current CPI: 8.81/10",
      "Selected for Zonal Round in Intercollegiate Aavishkar Competition",
      "Focus on practical application of computer science fundamentals",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-primary font-semibold text-lg mb-2">Education</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Academic Background</h2>
        </div>

        <div className="space-y-12">
          {experience.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-primary to-accent/50"></div>
              <div className="ml-8 space-y-3">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-0">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </div>
                  <p className="text-foreground/60 font-medium">{exp.period}</p>
                </div>
                <p className="text-foreground/70 leading-relaxed">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-foreground/60 text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
