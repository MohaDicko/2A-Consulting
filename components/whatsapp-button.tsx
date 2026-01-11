"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"

export function WhatsAppButton() {
    const [isHovered, setIsHovered] = useState(false)
    const [showTooltip, setShowTooltip] = useState(false)

    // Remplacez par votre vrai numéro WhatsApp (format international sans +)
    const phoneNumber = "22300000000" // Format: 223XXXXXXXX pour le Mali
    const message = encodeURIComponent("Bonjour, je souhaite obtenir plus d'informations sur vos services.")
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

    return (
        <>
            {/* Bouton WhatsApp Flottant */}
            <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
                {/* Tooltip animé */}
                {(isHovered || showTooltip) && (
                    <div className="hidden sm:block animate-in fade-in slide-in-from-right-2 duration-300">
                        <div className="bg-background border border-border rounded-lg shadow-lg px-4 py-2 max-w-[200px]">
                            <p className="text-sm font-medium text-foreground">Besoin d'aide ?</p>
                            <p className="text-xs text-muted-foreground">Contactez-nous sur WhatsApp</p>
                        </div>
                    </div>
                )}

                {/* Bouton principal */}
                <button
                    onClick={() => window.open(whatsappUrl, "_blank")}
                    onMouseEnter={() => {
                        setIsHovered(true)
                        setShowTooltip(true)
                    }}
                    onMouseLeave={() => {
                        setIsHovered(false)
                        setTimeout(() => setShowTooltip(false), 300)
                    }}
                    className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
                    aria-label="Contactez-nous sur WhatsApp"
                >
                    {/* Effet de pulsation */}
                    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>

                    {/* Icône WhatsApp */}
                    <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7 group-hover:rotate-12 transition-transform duration-300" />

                    {/* Badge de notification (optionnel) */}
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-[10px] font-bold">!</span>
                    </span>
                </button>
            </div>

            {/* Version mobile compacte - Affiche après 3 secondes */}
            <style jsx>{`
        @keyframes slideInUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
        </>
    )
}
