# 💻 Exemples de Code - Patterns Responsive

## 🎯 Patterns Réutilisables

Ce document contient des exemples de code responsive que vous pouvez réutiliser dans d'autres projets.

---

## 📐 1. Espacement Progressif

### Pattern de Base
```tsx
// Padding vertical progressif
className="py-12 sm:py-16 md:py-20"

// Padding horizontal progressif
className="px-4 sm:px-6 lg:px-8"

// Margin progressif
className="mt-8 sm:mt-12 md:mt-16"

// Gap progressif
className="gap-4 sm:gap-5 md:gap-6"
```

### Exemple Complet
```tsx
<section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="space-y-8 sm:space-y-10 md:space-y-12">
      {/* Contenu */}
    </div>
  </div>
</section>
```

---

## 📝 2. Typographie Responsive

### Titres Principaux (H1)
```tsx
className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
```

### Titres Secondaires (H2)
```tsx
className="text-2xl sm:text-3xl md:text-4xl font-bold"
```

### Titres Tertiaires (H3)
```tsx
className="text-xl sm:text-2xl font-semibold"
```

### Paragraphes
```tsx
className="text-base sm:text-lg leading-relaxed"
```

### Petits Textes
```tsx
className="text-sm sm:text-base"
```

### Exemple Complet
```tsx
<div className="text-center max-w-4xl mx-auto">
  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
    Titre Principal
  </h1>
  <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">
    Description du service ou de la section
  </p>
</div>
```

---

## 🎨 3. Grilles Adaptatives

### Grille 1-2-3 Colonnes
```tsx
// Mobile: 1 col, Tablette: 2 cols, Desktop: 3 cols
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6"
```

### Grille 1-2-4 Colonnes
```tsx
// Mobile: 1 col, Tablette: 2 cols, Desktop: 4 cols
className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
```

### Grille Asymétrique
```tsx
// Formulaire + Sidebar
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
  <div className="lg:col-span-2">
    {/* Contenu principal */}
  </div>
  <div>
    {/* Sidebar */}
  </div>
</div>
```

### Exemple Complet
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
  {items.map((item, index) => (
    <Card key={index} className="hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-3 sm:pb-4">
        <CardTitle className="text-lg sm:text-xl">{item.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm sm:text-base">{item.description}</p>
      </CardContent>
    </Card>
  ))}
</div>
```

---

## 🔘 4. Boutons Responsive

### Bouton Pleine Largeur Mobile
```tsx
<Button className="w-full sm:w-auto">
  Cliquez ici
</Button>
```

### Bouton avec Taille Adaptative
```tsx
<Button 
  size="lg" 
  className="w-full sm:w-auto h-11 sm:h-12 text-sm sm:text-base"
>
  Envoyer
</Button>
```

### Groupe de Boutons
```tsx
<div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
  <Button className="w-full sm:w-auto">
    Action Primaire
  </Button>
  <Button variant="outline" className="w-full sm:w-auto">
    Action Secondaire
  </Button>
</div>
```

---

## 📦 5. Cartes Responsive

### Carte Simple
```tsx
<Card className="hover:shadow-lg transition-all duration-300">
  <CardHeader className="pb-3 sm:pb-4">
    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 mb-3 sm:mb-4">
      <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
    </div>
    <CardTitle className="text-lg sm:text-xl">Titre</CardTitle>
  </CardHeader>
  <CardContent>
    <CardDescription className="text-sm sm:text-base">
      Description
    </CardDescription>
  </CardContent>
</Card>
```

### Carte avec Padding Adaptatif
```tsx
<Card>
  <CardContent className="p-4 sm:p-6">
    {/* Contenu */}
  </CardContent>
</Card>
```

---

## 🖼️ 6. Images Responsive

### Image avec Bordures Adaptatives
```tsx
<div className="rounded-lg sm:rounded-xl overflow-hidden shadow-lg sm:shadow-xl">
  <img 
    src="/image.jpg" 
    alt="Description" 
    className="w-full h-auto object-cover"
  />
</div>
```

### Image avec Espacement
```tsx
<div className="mt-8 sm:mt-12 md:mt-16">
  <img 
    src="/hero.jpg" 
    alt="Hero" 
    className="w-full h-auto object-cover rounded-lg sm:rounded-xl"
  />
</div>
```

---

## 📱 7. Navigation Mobile

### Header Responsive
```tsx
<header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-14 sm:h-16">
      {/* Logo */}
      <a href="#" className="text-lg sm:text-xl md:text-2xl font-bold">
        Logo
      </a>
      
      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-6 lg:gap-8">
        <a href="#" className="text-sm font-medium">Lien</a>
      </nav>
      
      {/* Mobile Button */}
      <button className="md:hidden p-2">
        <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
    </div>
  </div>
</header>
```

### Menu Mobile
```tsx
{mobileMenuOpen && (
  <div className="md:hidden border-t bg-background/98">
    <nav className="px-4 py-4 space-y-2">
      <a 
        href="#section" 
        className="block py-2 px-3 rounded-md hover:bg-muted"
        onClick={() => setMobileMenuOpen(false)}
      >
        Lien
      </a>
    </nav>
  </div>
)}
```

---

## 📋 8. Formulaires Responsive

### Input Adaptatif
```tsx
<Input 
  id="email" 
  type="email" 
  placeholder="votre@email.com"
  className="h-10 sm:h-11"
/>
```

### Formulaire Complet
```tsx
<form className="space-y-4 sm:space-y-6">
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm font-medium mb-2">
        Nom
      </label>
      <Input className="h-10 sm:h-11" />
    </div>
    <div>
      <label className="block text-sm font-medium mb-2">
        Email
      </label>
      <Input type="email" className="h-10 sm:h-11" />
    </div>
  </div>
  
  <div>
    <label className="block text-sm font-medium mb-2">
      Message
    </label>
    <Textarea rows={5} className="resize-none" />
  </div>
  
  <Button 
    type="submit" 
    className="w-full h-11 sm:h-12 text-sm sm:text-base"
  >
    Envoyer
  </Button>
</form>
```

---

## 🔄 9. Ordre Visuel Adaptatif

### Inverser l'Ordre sur Mobile
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {/* Sur mobile: apparaît en 2e, sur desktop: à gauche */}
  <div className="order-2 lg:order-1">
    Texte
  </div>
  
  {/* Sur mobile: apparaît en 1er, sur desktop: à droite */}
  <div className="order-1 lg:order-2">
    Image
  </div>
</div>
```

---

## 🎭 10. Visibilité Conditionnelle

### Afficher/Masquer selon Taille
```tsx
{/* Visible uniquement sur mobile */}
<div className="block md:hidden">
  Contenu mobile
</div>

{/* Visible uniquement sur desktop */}
<div className="hidden md:block">
  Contenu desktop
</div>

{/* Visible sur tablette et desktop */}
<div className="hidden sm:block">
  Contenu tablette+
</div>
```

---

## 🎨 11. Icônes Adaptatives

### Taille d'Icône Progressive
```tsx
<Icon className="h-5 w-5 sm:h-6 sm:w-6" />
<Icon className="h-4 w-4 sm:h-5 sm:w-5" />
```

### Icône dans Bouton
```tsx
<Button>
  Texte
  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
</Button>
```

---

## 📐 12. Conteneurs Max-Width

### Conteneur Standard
```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Contenu */}
</div>
```

### Conteneur Texte
```tsx
<div className="max-w-2xl mx-auto px-2">
  <p className="text-base sm:text-lg">Texte</p>
</div>
```

### Conteneur Étroit
```tsx
<div className="max-w-4xl mx-auto">
  {/* Contenu centré */}
</div>
```

---

## 🎯 13. Pattern Complet : Section

```tsx
export function ResponsiveSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* En-tête de section */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            Titre de Section
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Description de la section
          </p>
        </div>

        {/* Grille de contenu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {items.map((item, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <CardHeader className="pb-3 sm:pb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 sm:mb-4">
                  <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm sm:text-base">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## 🔧 14. Utilitaires Personnalisés

### Classes Réutilisables
```tsx
// Titre de section standard
const sectionTitle = "text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance"

// Description de section standard
const sectionDescription = "text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-2"

// Espacement de section standard
const sectionSpacing = "py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"

// Utilisation
<section className={sectionSpacing}>
  <h2 className={sectionTitle}>Titre</h2>
  <p className={sectionDescription}>Description</p>
</section>
```

---

## 📱 15. Breakpoints de Référence

```typescript
// Breakpoints Tailwind CSS
const breakpoints = {
  sm: '640px',   // Tablette portrait
  md: '768px',   // Tablette paysage
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large
}

// Appareils courants
const devices = {
  'iPhone SE': '375px',
  'iPhone 12': '390px',
  'iPhone 12 Pro Max': '428px',
  'iPad': '768px',
  'iPad Pro': '1024px',
  'Desktop': '1920px'
}
```

---

## ✅ Checklist d'Implémentation

Pour chaque nouveau composant :

- [ ] Espacement progressif (py, px, mt, mb, gap)
- [ ] Typographie adaptative (text-sm → text-base → text-lg)
- [ ] Grille responsive (grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-3)
- [ ] Boutons adaptés (w-full sm:w-auto)
- [ ] Images optimisées (rounded-lg sm:rounded-xl)
- [ ] Icônes adaptatives (h-5 w-5 sm:h-6 sm:w-6)
- [ ] Ordre visuel optimisé (order-1/order-2)
- [ ] Padding de cartes (p-4 sm:p-6)
- [ ] Hauteur d'inputs (h-10 sm:h-11)
- [ ] Test sur 5 tailles d'écran

---

**Dernière mise à jour** : 11 janvier 2026  
**Version** : 1.0
