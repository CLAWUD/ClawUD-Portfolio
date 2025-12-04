import { Mail, MapPin, Github, Linkedin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-card/30 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-lg mb-2">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Let's Connect</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <a
            href="mailto:meghpatil2302@gmail.com"
            className="flex flex-col items-center p-8 bg-background border border-border rounded-lg hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            <Mail className="text-primary mb-4" size={32} />
            <h3 className="font-bold text-foreground mb-2">Email</h3>
            <p className="text-foreground/60 text-sm text-center">meghpatil2302@gmail.com</p>
          </a>

          <div className="flex flex-col items-center p-8 bg-background border border-border rounded-lg">
            <MapPin className="text-primary mb-4" size={32} />
            <h3 className="font-bold text-foreground mb-2">Location</h3>
            <p className="text-foreground/60 text-sm text-center">Mumbai, Maharashtra</p>
          </div>
        </div>

        <div className="flex justify-center gap-6 pt-8 border-t border-border">
          <a
            href="https://github.com/CLAWUD"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-background border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="text-primary" size={24} />
          </a>
          <a
            href="https://linkedin.com/in/megh-patil"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-background border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="text-primary" size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}
