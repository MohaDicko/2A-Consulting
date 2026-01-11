import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="accueil" className="pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Votre partenaire de confiance en <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text">conseil et formation</span> au Mali
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 text-pretty leading-relaxed max-w-2xl mx-auto px-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            2A Consulting Mali accompagne les entreprises et entrepreneurs dans leur développement avec des solutions
            innovantes en comptabilité, formation, informatique et gestion de projets.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-2 sm:px-0 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Button
              size="lg"
              className="shine-effect bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto text-sm sm:text-base shadow-lg hover:shadow-xl group"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir nos services
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent text-sm sm:text-base hover:bg-primary/5 border-2 hover:border-primary/50 shadow-md hover:shadow-lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Demander un devis
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-8 sm:mt-12 md:mt-16 rounded-lg sm:rounded-xl overflow-hidden shadow-xl sm:shadow-2xl hover:shadow-2xl transition-shadow duration-500 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          <img
            src="/modern-african-office-professionals-consulting.jpg"
            alt="2A Consulting Mali - Bureau professionnel"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  )
}
