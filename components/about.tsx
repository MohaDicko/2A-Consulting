import { CheckCircle } from "lucide-react"

const values = [
  "Excellence et professionnalisme",
  "Expertise locale et internationale",
  "Solutions personnalisées",
  "Accompagnement de proximité",
]

export function About() {
  return (
    <section id="apropos" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
              À propos de 2A Consulting Mali
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              Cabinet de conseil de référence au Mali, 2A Consulting accompagne entreprises et entrepreneurs dans leur
              développement et leur transformation.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Notre équipe d&apos;experts combine une connaissance approfondie du marché malien et des standards
              internationaux pour offrir des solutions adaptées à vos besoins spécifiques.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-2 sm:gap-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 rounded-lg sm:rounded-xl overflow-hidden shadow-lg sm:shadow-xl">
            <img src="/professional-team-meeting-african-business.jpg" alt="Équipe 2A Consulting" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
