"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"

const technologies = {
  languages: ["C/C++", "Python", "Java", "JavaScript", "HTML/CSS", "SQL"],
  frameworks: ["Node.js", "Express.js", "React.js"],
  tools: ["Git/GitHub", "Unix Shell", "Anaconda", "Postman", "MongoDB"],
  specializations: ["Machine Learning", "Full Stack Development", "Financial Algorithms", "API Development"],
}

const categoryConfig = {
  languages: { color: "from-blue-500 to-cyan-500", icon: "💻", bgColor: "bg-blue-500/10" },
  frameworks: { color: "from-purple-500 to-pink-500", icon: "⚙️", bgColor: "bg-purple-500/10" },
  tools: { color: "from-orange-500 to-red-500", icon: "🛠️", bgColor: "bg-orange-500/10" },
  specializations: { color: "from-green-500 to-emerald-500", icon: "✨", bgColor: "bg-green-500/10" },
}

export function TechSection() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [clickCount, setClickCount] = useState(0)

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category)
    setClickCount((prev) => prev + 1)
  }

  return (
    <section id="tech" className="py-20 bg-gradient-to-b from-card/30 to-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-primary font-semibold text-lg mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Technology Stack
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Skills & Expertise</h2>
          {clickCount > 0 && (
            <p className="text-primary/60 text-sm mt-2 animate-pulse">
              {clickCount === 1 && "Exploring... Keep clicking to filter!"}
              {clickCount > 1 && clickCount < 5 && "Nice! You're discovering my skills..."}
              {clickCount >= 5 && "You're a power user! 🚀"}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(technologies).map(([category, items]) => {
            const config = categoryConfig[category as keyof typeof categoryConfig]
            const isSelected = selectedCategory === category
            const isVisible = selectedCategory === null || isSelected

            return (
              <div
                key={category}
                className={`space-y-4 p-6 rounded-xl border-2 transition-all duration-500 cursor-pointer transform ${
                  isVisible
                    ? `border-primary/50 ${config.bgColor} hover:scale-105 hover:shadow-lg hover:shadow-primary/20`
                    : "border-border/30 bg-card/10 opacity-40 hover:opacity-60"
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{config.icon}</span>
                  <h3
                    className={`text-lg font-bold uppercase tracking-wider bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}
                  >
                    {category.replace(/([A-Z])/g, " $1").trim()}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className={`px-4 py-2 bg-background border-2 text-foreground rounded-full font-medium text-sm transition-all duration-300 transform relative overflow-hidden group ${
                        hoveredItem === `${category}-${item}`
                          ? "border-primary scale-110 bg-primary/15 shadow-xl shadow-primary/30 -translate-y-1"
                          : "border-primary/30 hover:border-primary/70 hover:bg-primary/10 hover:scale-105"
                      }`}
                      onMouseEnter={() => setHoveredItem(`${category}-${item}`)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-500`}
                      />
                      <span className="relative z-10">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-background to-primary/5 border-2 border-primary/30 rounded-xl hover:border-primary/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/50 rounded" />
            <h3 className="text-lg font-bold text-primary">Learning & Development</h3>
          </div>
          <p className="text-foreground/70 leading-relaxed">
            Continuously expanding my knowledge in emerging technologies including AI/ML, cloud computing, and modern
            web frameworks. Currently pursuing a Bachelor of Engineering in Computer Engineering from Vidyavardhini's
            College of Engineering and Technology with a CPI of 8.81/10.
          </p>
        </div>
      </div>
    </section>
  )
}
