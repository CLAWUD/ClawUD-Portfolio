export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">CLAWUD</h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Computer Engineer passionate about creating innovative solutions through technology.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Projects", href: "#projects" },
                { name: "Skills", href: "#tech" },
                { name: "Experience", href: "#experience" },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-foreground/60 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <ul className="space-y-2">
              {[
                { name: "GitHub", href: "https://github.com/CLAWUD" },
                { name: "LinkedIn", href: "https://linkedin.com/in/megh-patil" },
                { name: "Email", href: "mailto:meghpatil2302@gmail.com" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-foreground/50 text-sm">
            © {currentYear} Megh Nitin Patil. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
