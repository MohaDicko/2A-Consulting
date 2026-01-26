export function Footer() {
  return (
    <footer className="bg-foreground text-background py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-2 rounded-lg inline-block">
                <img src="/logo.jpg" alt="2A Consulting Mali" className="h-12 w-auto object-contain" />
              </div>
            </div>
            <p className="text-background/80 leading-relaxed text-sm sm:text-base">
              Votre partenaire de confiance pour le développement et la croissance de votre entreprise au Mali.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Services</h4>
            <ul className="space-y-2 text-background/80 text-sm sm:text-base">
              <li>
                <a href="#services" className="hover:text-background transition-colors">
                  Comptabilité
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-background transition-colors">
                  Formation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-background transition-colors">
                  Informatique
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-background transition-colors">
                  Montage de projet
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Liens rapides</h4>
            <ul className="space-y-2 text-background/80 text-sm sm:text-base">
              <li>
                <a href="#accueil" className="hover:text-background transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#apropos" className="hover:text-background transition-colors">
                  À propos
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-background transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 sm:pt-8 text-center text-background/60 text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} 2A Consulting Mali. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
