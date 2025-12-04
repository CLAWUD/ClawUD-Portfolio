import { Linkedin, FileText } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <p className="text-primary font-semibold text-lg mb-2">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">Megh Nitin Patil</h1>
              <p className="text-xl text-foreground/70 mb-2">Computer Engineer</p>
              <p className="text-foreground/60">Mumbai, Maharashtra</p>
            </div>

            <p className="text-lg text-foreground/80 leading-relaxed">
              Aspiring Computer Engineer with a passion for developing innovative solutions through logical thinking and
              creative use of technology. Specializing in full-stack development, AI/ML, and financial tech
              applications.
            </p>

            <div className="flex gap-6 pt-4">
              <a
                href="https://linkedin.com/in/megh-patil"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-accent text-primary-foreground rounded-lg font-medium transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="https://drive.google.com/file/d/1OK4weDKZdbttVRXXacbnOXE-52aGdJ9-/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary hover:bg-primary/10 rounded-lg font-medium transition-colors"
              >
                <FileText size={20} />
                Resume
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-8 border border-primary/20">
              <div className="space-y-4 text-center">
                <div className="text-primary font-mono text-sm opacity-60">// Full Stack Developer</div>
                <div className="text-4xl font-bold text-primary">&lt;/&gt;</div>
                <div className="text-primary font-mono text-sm opacity-60">// Building the future</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
