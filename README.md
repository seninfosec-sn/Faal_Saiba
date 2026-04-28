# Portfolio — Fall Saibatou

Site portfolio personnel converti en **Next.js 14** (App Router).

## Stack
- **Next.js 14** — App Router, Static Export
- **TypeScript** — typage complet
- **CSS Variables** — design system cohérent (pas de Tailwind, full custom)
- **Google Fonts** — Space Mono + DM Sans

## Structure du projet

```
portfolio-saibatou/
├── app/
│   ├── layout.tsx        # Layout racine + métadonnées SEO
│   ├── page.tsx          # Page principale
│   └── globals.css       # Variables CSS + reset global
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── SectionHeader.tsx
└── lib/
    └── data.ts           # Toutes les données (centralisées)
```

## Installation & lancement

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Export statique → /out
```

## Personnalisation
Modifier uniquement `lib/data.ts` pour mettre à jour le contenu.
Modifier `app/globals.css` pour changer les couleurs.

## Déploiement
- **Vercel** : `vercel` (recommandé)
- **Netlify** : déposer le dossier `/out` après build
- **GitHub Pages** : déployer le dossier `/out`
