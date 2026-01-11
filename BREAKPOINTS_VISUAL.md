# 📐 Visualisation des Breakpoints

## 🎯 Vue d'ensemble des Breakpoints

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    RESPONSIVE BREAKPOINTS                                │
│                    2A Consulting Mali                                    │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┬──────────────┬──────────────┐
│   MOBILE     │   TABLET     │  TABLET+     │   DESKTOP    │    LARGE     │
│   < 640px    │   640px+     │   768px+     │   1024px+    │   1280px+    │
├──────────────┼──────────────┼──────────────┼──────────────┼──────────────┤
│              │              │              │              │              │
│   ┌────┐     │   ┌────┐     │   ┌────┐     │   ┌────┐     │   ┌────┐     │
│   │ 📱 │     │   │ 📱 │     │   │ 💻 │     │   │ 💻 │     │   │ 🖥️ │     │
│   └────┘     │   └────┘     │   └────┘     │   └────┘     │   └────┘     │
│              │              │              │              │              │
│  1 COLONNE   │  2 COLONNES  │  2-3 COLS    │  3 COLONNES  │  4 COLONNES  │
│              │              │              │              │              │
│   ┌─────┐    │  ┌───┬───┐   │  ┌───┬───┐   │ ┌──┬──┬──┐  │ ┌─┬─┬─┬─┐   │
│   │  1  │    │  │ 1 │ 2 │   │  │ 1 │ 2 │   │ │1 │2 │3 │  │ │1│2│3│4│   │
│   └─────┘    │  └───┴───┘   │  └───┴───┘   │ └──┴──┴──┘  │ └─┴─┴─┴─┘   │
│   ┌─────┐    │  ┌───┬───┐   │  ┌───┬───┬──┐│ ┌──┬──┬──┐  │ ┌─┬─┬─┬─┐   │
│   │  2  │    │  │ 3 │ 4 │   │  │ 3 │ 4 │5 ││ │4 │5 │6 │  │ │5│6│7│8│   │
│   └─────┘    │  └───┴───┘   │  └───┴───┴──┘│ └──┴──┴──┘  │ └─┴─┴─┴─┘   │
│   ┌─────┐    │  ┌───┬───┐   │              │              │              │
│   │  3  │    │  │ 5 │ 6 │   │              │              │              │
│   └─────┘    │  └───┴───┘   │              │              │              │
│              │              │              │              │              │
└──────────────┴──────────────┴──────────────┴──────────────┴──────────────┘
```

---

## 📱 Détails par Appareil

### 📱 MOBILE (< 640px)
```
┌─────────────────────┐
│      HEADER         │  ← h-14 (56px)
│  Logo    [☰]       │
├─────────────────────┤
│                     │
│    HERO SECTION     │  ← pt-20 (80px)
│                     │
│  ┌───────────────┐  │
│  │  Titre (3xl)  │  │
│  └───────────────┘  │
│                     │
│  ┌───────────────┐  │
│  │ Bouton (full) │  │
│  └───────────────┘  │
│                     │
├─────────────────────┤
│   SERVICES (1 col)  │
│  ┌───────────────┐  │
│  │  Service 1    │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │  Service 2    │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │  Service 3    │  │
│  └───────────────┘  │
├─────────────────────┤
│      FOOTER         │  ← py-8 (32px)
│    (1 colonne)      │
└─────────────────────┘
```

### 📱 TABLET (640px - 768px)
```
┌─────────────────────────────────┐
│         HEADER                  │  ← h-16 (64px)
│  Logo              [☰]         │
├─────────────────────────────────┤
│                                 │
│       HERO SECTION              │  ← pt-24 (96px)
│                                 │
│  ┌─────────────────────────┐   │
│  │    Titre (4xl)          │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌──────────┐  ┌──────────┐    │
│  │ Bouton 1 │  │ Bouton 2 │    │
│  └──────────┘  └──────────┘    │
│                                 │
├─────────────────────────────────┤
│      SERVICES (2 colonnes)      │
│  ┌─────────┐    ┌─────────┐    │
│  │Service 1│    │Service 2│    │
│  └─────────┘    └─────────┘    │
│  ┌─────────┐    ┌─────────┐    │
│  │Service 3│    │Service 4│    │
│  └─────────┘    └─────────┘    │
├─────────────────────────────────┤
│      FOOTER (2 colonnes)        │
└─────────────────────────────────┘
```

### 💻 DESKTOP (1024px+)
```
┌───────────────────────────────────────────────────────────┐
│                    HEADER                                 │  ← h-16
│  Logo    [Accueil] [Services] [À propos] [Contact] [CTA] │
├───────────────────────────────────────────────────────────┤
│                                                           │
│                  HERO SECTION                             │  ← pt-32
│                                                           │
│         ┌─────────────────────────────────┐              │
│         │      Titre Principal (6xl)      │              │
│         └─────────────────────────────────┘              │
│                                                           │
│         ┌──────────┐      ┌──────────┐                   │
│         │ Bouton 1 │      │ Bouton 2 │                   │
│         └──────────┘      └──────────┘                   │
│                                                           │
├───────────────────────────────────────────────────────────┤
│              SERVICES (3 colonnes)                        │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐              │
│  │Service 1│    │Service 2│    │Service 3│              │
│  └─────────┘    └─────────┘    └─────────┘              │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐              │
│  │Service 4│    │Service 5│    │Service 6│              │
│  └─────────┘    └─────────┘    └─────────┘              │
├───────────────────────────────────────────────────────────┤
│              ABOUT (2 colonnes)                           │
│  ┌──────────────────┐    ┌──────────────────┐            │
│  │                  │    │                  │            │
│  │      Texte       │    │      Image       │            │
│  │                  │    │                  │            │
│  └──────────────────┘    └──────────────────┘            │
├───────────────────────────────────────────────────────────┤
│              CONTACT (3 colonnes)                         │
│  ┌────────────────────────────┐    ┌─────────┐           │
│  │                            │    │ Carte 1 │           │
│  │        Formulaire          │    ├─────────┤           │
│  │                            │    │ Carte 2 │           │
│  │                            │    ├─────────┤           │
│  └────────────────────────────┘    │ Carte 3 │           │
│                                    └─────────┘           │
├───────────────────────────────────────────────────────────┤
│              FOOTER (4 colonnes)                          │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐                 │
│  │ Col 1│  │ Col 2│  │ Col 3│  │ Col 4│                 │
│  └──────┘  └──────┘  └──────┘  └──────┘                 │
└───────────────────────────────────────────────────────────┘
```

---

## 📊 Tableau Comparatif des Tailles

```
┌──────────────┬─────────┬──────────┬──────────┬──────────┬──────────┐
│  ÉLÉMENT     │ MOBILE  │ TABLET   │ TABLET+  │ DESKTOP  │  LARGE   │
│              │ <640px  │ 640px+   │ 768px+   │ 1024px+  │ 1280px+  │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ Header       │         │          │          │          │          │
│  - Hauteur   │  h-14   │  h-16    │  h-16    │  h-16    │  h-16    │
│  - Logo      │ text-lg │ text-xl  │ text-2xl │ text-2xl │ text-2xl │
│  - Menu      │   ☰     │    ☰     │  Links   │  Links   │  Links   │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ Hero         │         │          │          │          │          │
│  - Padding   │  pt-20  │  pt-24   │  pt-32   │  pt-32   │  pt-32   │
│  - Titre     │ text-3xl│ text-4xl │ text-5xl │ text-6xl │ text-6xl │
│  - Boutons   │  w-full │  w-auto  │  w-auto  │  w-auto  │  w-auto  │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ Services     │         │          │          │          │          │
│  - Colonnes  │    1    │    2     │    2     │    3     │    3     │
│  - Gap       │  gap-4  │  gap-5   │  gap-6   │  gap-6   │  gap-6   │
│  - Icônes    │  h-10   │  h-12    │  h-12    │  h-12    │  h-12    │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ About        │         │          │          │          │          │
│  - Colonnes  │    1    │    1     │    1     │    2     │    2     │
│  - Ordre     │ Img→Txt │ Img→Txt  │ Img→Txt  │ Txt→Img  │ Txt→Img  │
│  - Gap       │  gap-8  │  gap-10  │  gap-10  │  gap-12  │  gap-12  │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ Contact      │         │          │          │          │          │
│  - Layout    │ Stack   │  Stack   │  Stack   │  Grid    │  Grid    │
│  - Ordre     │ Info→F  │ Info→F   │ Info→F   │  F→Info  │  F→Info  │
│  - Inputs    │  h-10   │  h-11    │  h-11    │  h-11    │  h-11    │
├──────────────┼─────────┼──────────┼──────────┼──────────┼──────────┤
│ Footer       │         │          │          │          │          │
│  - Colonnes  │    1    │    2     │    2     │    4     │    4     │
│  - Padding   │  py-8   │  py-10   │  py-10   │  py-12   │  py-12   │
│  - Texte     │ text-sm │ text-base│ text-base│ text-base│ text-base│
└──────────────┴─────────┴──────────┴──────────┴──────────┴──────────┘

Légende:
  F = Formulaire
  Img = Image
  Txt = Texte
  ☰ = Menu hamburger
```

---

## 🎨 Espacement Progressif

```
MOBILE (< 640px)
┌─────────────┐
│   py-12     │  ← Espacement vertical réduit
│   px-4      │  ← Espacement horizontal minimal
│   gap-4     │  ← Gap entre éléments compact
│   mb-10     │  ← Marges réduites
└─────────────┘

TABLET (640px - 768px)
┌─────────────┐
│   py-16     │  ← Espacement vertical moyen
│   px-6      │  ← Espacement horizontal moyen
│   gap-5     │  ← Gap entre éléments moyen
│   mb-12     │  ← Marges moyennes
└─────────────┘

DESKTOP (1024px+)
┌─────────────┐
│   py-20     │  ← Espacement vertical généreux
│   px-8      │  ← Espacement horizontal généreux
│   gap-6     │  ← Gap entre éléments large
│   mb-16     │  ← Marges généreuses
└─────────────┘
```

---

## 📐 Typographie Progressive

```
TITRES PRINCIPAUX (H1)
Mobile:    text-3xl  (30px)  ████████████
Tablet:    text-4xl  (36px)  ██████████████
Tablet+:   text-5xl  (48px)  ████████████████████
Desktop:   text-6xl  (60px)  ████████████████████████

TITRES SECONDAIRES (H2)
Mobile:    text-2xl  (24px)  ██████████
Tablet:    text-3xl  (30px)  ████████████
Desktop:   text-4xl  (36px)  ██████████████

PARAGRAPHES
Mobile:    text-base (16px)  ████████
Tablet:    text-lg   (18px)  █████████
Desktop:   text-xl   (20px)  ██████████
```

---

## 🎯 Points de Rupture Critiques

```
375px  ←  iPhone SE (plus petit mobile courant)
390px  ←  iPhone 12 Pro
640px  ←  BREAKPOINT SM (Tablette portrait)
768px  ←  BREAKPOINT MD (Tablette paysage / iPad)
1024px ←  BREAKPOINT LG (Desktop)
1280px ←  BREAKPOINT XL (Large desktop)
1920px ←  Full HD desktop
```

---

## ✅ Checklist de Vérification

```
MOBILE (375px - 640px)
  ✓ Menu hamburger fonctionne
  ✓ Textes lisibles (min 14px)
  ✓ Boutons en pleine largeur
  ✓ Images ne débordent pas
  ✓ 1 colonne partout
  ✓ Espacement confortable

TABLET (640px - 1024px)
  ✓ 2 colonnes pour services
  ✓ Navigation visible (>768px)
  ✓ Textes taille intermédiaire
  ✓ Espacement équilibré
  ✓ Layout adapté

DESKTOP (1024px+)
  ✓ 3-4 colonnes
  ✓ Navigation complète
  ✓ Effets hover visibles
  ✓ Espacement généreux
  ✓ Contenu centré (max-w-7xl)
```

---

**Créé le** : 11 janvier 2026  
**Version** : 1.0
