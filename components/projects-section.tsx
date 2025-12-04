import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Clustering and Translation of Multilingual Articles",
    description:
      "An intelligent system that clusters articles in different languages based on content similarity using machine learning algorithms.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    highlights: [
      "Language detection across multiple languages",
      "TF-IDF vectorization for text analysis",
      "KMeans and DBSCAN clustering algorithms",
      "Content-based article grouping",
    ],
    links: {
      github: "https://github.com/CLAWUD/Clustering-and-Translation-of-Multilingual-Articles",
      demo: "https://clustering-frontend.onrender.com/",
    },
  },
  {
    title: "XcursionXpert",
    description:
      "An intelligent travel planning chatbot that helps users plan and navigate their travels with real-time information.",
    technologies: ["JavaScript", "Express.js", "Node.js", "SQL", "APIs"],
    highlights: [
      "Automatic tourist guide chatbot",
      "Travel recommendations engine",
      "Itinerary management system",
      "Real-time travel information",
    ],
    links: {
      github: "https://github.com/CLAWUD/XcursionXpert",
      demo: "#",
    },
  },
  {
    title: "WealthWise",
    description:
      "A comprehensive financial planning application that guides users on optimal salary allocation and investment strategies.",
    technologies: ["Express.js", "React.js", "JavaScript", "SQL", "Financial Algorithms"],
    highlights: [
      "Risk tolerance assessment",
      "Personalized investment recommendations",
      "Portfolio performance tracking",
      "Real-time market trend analysis",
    ],
    links: {
      github: "https://github.com/CLAWUD/WealthWiser",
      demo: "#",
    },
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-primary font-semibold text-lg mb-2">Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Projects</h2>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground/70 mb-4 leading-relaxed">{project.description}</p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Key Features</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-foreground/60 text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-border">
                <a
                  href={project.links.github}
                  className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-sm font-medium"
                >
                  <Github size={16} />
                  Code
                </a>
                <a
                  href={project.links.demo}
                  className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-sm font-medium"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
