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
    <section id="contact" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">Contactez-nous</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-2">
            Vous avez un projet ? Parlons-en ensemble. Notre équipe est à votre disposition pour répondre à vos
            questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <Card className="border-border bg-card hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-4 sm:p-6">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2">
                        Nom complet
                      </label>
                      <Input
                        id="name"
                        placeholder="Votre nom"
                        required
                        className="h-10 sm:h-11 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        required
                        className="h-10 sm:h-11 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-card-foreground mb-2">
                      Téléphone
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+223 XX XX XX XX"
                      className="h-10 sm:h-11 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-card-foreground mb-2">
                      Service souhaité
                    </label>
                    <Input
                      id="service"
                      placeholder="Ex: Comptabilité, Formation..."
                      className="h-10 sm:h-11 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-card-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Décrivez votre projet ou vos besoins..."
                      rows={5}
                      className="resize-none focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="shine-effect w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 sm:h-12 text-sm sm:text-base shadow-lg hover:shadow-xl group"
                  >
                    <span className="group-hover:scale-105 transition-transform inline-block">Envoyer le message</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            <Card className="border-border bg-card hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                    <Phone className="h-5 w-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1 text-sm sm:text-base group-hover:text-primary transition-colors">Téléphone</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">+223 XX XX XX XX</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                    <Mail className="h-5 w-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1 text-sm sm:text-base group-hover:text-primary transition-colors">Email</h3>
                    <p className="text-muted-foreground text-sm sm:text-base break-all">contact@2aconsulting.ml</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                    <MapPin className="h-5 w-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1 text-sm sm:text-base group-hover:text-primary transition-colors">Adresse</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">Bamako, Mali</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
