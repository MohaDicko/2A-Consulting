"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="accueil" className="relative pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background">
      {/* Noise Texture Overlay */}
      <div className="bg-noise"></div>

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>

      {/* Animated Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 blob animation-delay-2000"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/20 blob animation-delay-4000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300/20 blob"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-left w-full space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 border border-white/60 shadow-sm backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary">Leader en Conseil au Mali</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Expertise & <br />
              <span className="text-gradient animate-text-shimmer relative inline-block bg-[length:200%_auto]">
                Stratégie
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-60" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 2.49986 63.2501 0.749833 198.0003 3.99998" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /> </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed max-w-xl animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
              Transformez votre vision en réalité avec <span className="font-semibold text-primary">2A Consulting</span>. Nous accompagnons votre croissance par l'excellence en comptabilité, formation et gestion de projets.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Button
                size="lg"
                className="shine-effect bg-primary text-white hover:bg-primary/90 h-14 px-8 text-lg font-medium shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 rounded-2xl transition-all duration-300"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Nos Solutions
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg font-medium bg-white/50 backdrop-blur-md border-2 border-primary/10 hover:border-primary/30 text-primary hover:bg-primary/5 shadow-lg hover:shadow-xl rounded-2xl transition-all duration-300"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Parler à un expert
              </Button>
            </div>

            <div className="pt-4 flex items-center gap-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-400">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-accent text-lg">★</span>)}
                </div>
                <p className="text-sm font-medium text-muted-foreground"><span className="font-bold text-foreground">50+</span> Entreprises accompagnées</p>
              </div>
            </div>
          </div>

          {/* Hero Image / Composition */}
          <div className="relative mt-12 lg:mt-0 animate-in fade-in slide-in-from-right-12 duration-1000 delay-200 perspective-1000">
            <div className="relative z-10 glass-card p-4 rounded-[2rem] transform rotate-y-6 hover:rotate-y-0 transition-transform duration-700 ease-out">
              <div className="rounded-[1.5rem] overflow-hidden shadow-2xl relative aspect-[4/3]">
                <img
                  src="/modern-african-office-professionals-consulting.jpg"
                  alt="2A Consulting Mali - Consultants au travail"
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[1.5s]"
                />
                {/* Floating Overlay Card 1 */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent ring-4 ring-white">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Croissance</p>
                      <p className="text-lg font-bold text-foreground">+125%</p>
                    </div>
                  </div>
                </div>

                {/* Floating Overlay Card 2 */}
                <div className="absolute bottom-6 left-6 bg-primary/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 text-white max-w-[200px] animate-float-delayed">
                  <p className="text-sm font-medium leading-snug">"2A Consulting a transformé notre gestion comptable."</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-white/20"></div>
                    <span className="text-xs opacity-80">Directeur Général, Bamako</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Background Elements behind image */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent rounded-full opacity-20 blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary rounded-full opacity-30 blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
