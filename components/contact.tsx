"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Parlons de votre Avenir
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Prêt à <span className="text-gradient">transformer</span> votre entreprise ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Notre équipe est à votre écoute pour définir ensemble les solutions adaptées à vos ambitions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Card className="glass-card border-0 p-1 bg-gradient-to-br from-white/80 to-white/40 dark:from-black/60 dark:to-black/30">
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">
                        Nom complet
                      </label>
                      <Input
                        id="name"
                        placeholder="Votre nom"
                        required
                        className="h-12 bg-white/50 border-primary/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl hover:bg-white/80"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">
                        Email professionnel
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        required
                        className="h-12 bg-white/50 border-primary/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl hover:bg-white/80"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground ml-1">
                        Téléphone
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+223 77 55 50 00"
                        className="h-12 bg-white/50 border-primary/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl hover:bg-white/80"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-medium text-foreground ml-1">
                        Sujet
                      </label>
                      <Input
                        id="service"
                        placeholder="Ex: Audit, Formation..."
                        className="h-12 bg-white/50 border-primary/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl hover:bg-white/80"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">
                      Votre message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Comment pouvons-nous vous aider ?"
                      rows={6}
                      className="resize-none bg-white/50 border-primary/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-xl hover:bg-white/80"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-white hover:bg-primary/90 h-14 text-base font-semibold shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shine-effect"
                  >
                    Envoyer ma demande
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2 flex flex-col justify-center">
            <div className="relative">
              <div className="absolute -left-6 top-10 w-1 h-32 bg-gradient-to-b from-primary to-accent rounded-full"></div>

              <h3 className="text-2xl font-bold mb-8 pl-4">Nos Coordonnées</h3>

              <div className="space-y-5">
                <Card className="glass-card border-0 hover-lift group cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CardContent className="p-5 flex items-center gap-5 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Appelez-nous</p>
                      <p className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">+223 77 55 50 00</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-0 hover-lift group cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CardContent className="p-5 flex items-center gap-5 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent-foreground group-hover:bg-accent group-hover:text-white transition-colors duration-300 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Écrivez-nous</p>
                      <p className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">contact@2aconsulting.ml</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-0 hover-lift group cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CardContent className="p-5 flex items-center gap-5 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Rendez-nous visite</p>
                      <p className="text-lg font-bold text-foreground">Bamako, Mali</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Placeholder Map or Visual */}
              <div className="mt-8 rounded-2xl overflow-hidden h-48 w-full relative shadow-lg group">
                <div className="absolute inset-0 bg-gray-900/10 z-10 group-hover:bg-transparent transition-colors"></div>
                <img src="/modern-african-office-professionals-consulting.jpg" alt="Map Location Placeholder" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                  <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold shadow-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Bureaux ouverts
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
