import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, GraduationCap, Laptop, FolderKanban, FileText, HandshakeIcon } from "lucide-react"

const services = [
  {
    icon: Calculator,
    title: "Comptabilité",
    description:
      "Gestion comptable complète, tenue de livres, déclarations fiscales et audit financier pour assurer la santé financière de votre entreprise.",
  },
  {
    icon: GraduationCap,
    title: "Formation",
    description:
      "Programmes de formation professionnelle sur mesure pour développer les compétences de vos équipes et améliorer leur performance.",
  },
  {
    icon: Laptop,
    title: "Informatique",
    description:
      "Solutions informatiques adaptées, développement d'applications, maintenance et conseil en transformation digitale.",
  },
  {
    icon: FolderKanban,
    title: "Montage de projet",
    description:
      "Expertise en conception, structuration et mise en œuvre de projets pour maximiser vos chances de réussite.",
  },
  {
    icon: FileText,
    title: "Plan d'affaires",
    description:
      "Élaboration de plans d'affaires détaillés et convaincants pour sécuriser vos financements et planifier votre croissance.",
  },
  {
    icon: HandshakeIcon,
    title: "Appui et conseil",
    description:
      "Accompagnement stratégique personnalisé pour résoudre vos défis et atteindre vos objectifs d'entreprise.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">Nos services</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-2">
            Une gamme complète de services pour accompagner votre entreprise à chaque étape de son développement
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group relative hover:shadow-2xl transition-all duration-500 border-border bg-card hover:scale-[1.03] hover:-translate-y-1 cursor-pointer overflow-hidden"
              >
                {/* Effet de bordure animée */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <CardHeader className="pb-3 sm:pb-4 relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl text-card-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>

                {/* Effet de brillance au survol */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
