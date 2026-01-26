import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, GraduationCap, Laptop, FolderKanban, FileText, HandshakeIcon, ArrowRight } from "lucide-react"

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
    <section id="services" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 overflow-hidden">
      <div className="absolute inset-0 dots-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-primary font-semibold tracking-wide uppercase text-sm">Nos Domaines d'Expertise</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6 text-balance">
            Des solutions complètes pour votre <span className="text-gradient">réussite</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Nous combinons expertise technique et vision stratégique pour propulser votre entreprise vers de nouveaux sommets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group relative glass-card hover-lift cursor-pointer overflow-hidden border-0 p-2"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-24 h-24 rotate-12 -mr-8 -mt-8 text-primary" />
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <CardHeader className="pb-2 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary group-hover:to-teal-600 flex items-center justify-center mb-4 transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:scale-110">
                    <Icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>

                  <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    En savoir plus <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
