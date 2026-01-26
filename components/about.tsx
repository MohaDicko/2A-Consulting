import { CheckCircle, Target, Users, TrendingUp, ShieldCheck } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "Des standards de qualité internationaux pour chaque mission."
  },
  {
    icon: Users,
    title: "Proximité",
    description: "Une équipe à l'écoute et engagée à vos côtés."
  },
  {
    icon: TrendingUp,
    title: "Résultats",
    description: "Des solutions concrètes orientées vers la performance."
  },
  {
    icon: ShieldCheck,
    title: "Confiance",
    description: "Une relation durable basée sur l'intégrité."
  },
]

export function About() {
  return (
    <section id="apropos" className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text Content */}
          <div className="order-2 lg:order-1 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent-foreground text-sm font-semibold mb-6 border border-accent/20">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Notre Vision
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
              Plus qu'un cabinet, un véritable <span className="text-gradient">partenaire de croissance</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Cabinet de conseil de référence au Mali, <span className="font-semibold text-primary">2A Consulting</span> ne se contente pas de vous conseiller. Nous bâtissons avec vous les fondations de votre succès futur.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Notre force réside dans notre double culture : une parfaite maîtrise des réalités locales maliennes alliée aux meilleures pratiques internationales de gestion et de stratégie.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="group p-4 rounded-xl bg-white/50 border border-primary/10 hover:border-primary/30 hover:bg-white/80 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-snug">{item.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Image / Visuals */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10">
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/professional-team-meeting-african-business.jpg"
                  alt="Équipe 2A Consulting en réunion"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

                {/* Text on Image */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-bold text-xl mb-1">Engagement Total</p>
                  <p className="text-sm opacity-90">Auprès de chaque entrepreneur malien.</p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-xl -z-10 opacity-20 rotate-12"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-full -z-10 opacity-20"></div>

              {/* Floating Badge */}
              <div className="absolute -right-8 top-1/3 glass-card p-4 rounded-xl shadow-xl animate-float-delayed hidden sm:block max-w-[180px]">
                <div className="flex flex-col items-center text-center">
                  <span className="text-3xl font-bold text-primary mb-1">100%</span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Satisfaction Client</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
