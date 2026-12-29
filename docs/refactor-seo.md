# SEO : icône, titres, prerendering et référencement local

**Statut : en cours.** Cadrage fait le 2026-12-29 (branche à créer).

## Problème

Une recherche « gregoire portier » sur Google renvoie bien le site en premier, mais avec le titre générique de `index.html` (« Portfolio de Grégoire Portier »), une description identique au titre et aucune icône. Les `<title>` et `<meta name="description">` déclarés dans chaque page (React 19 les remonte dans le `<head>`) n'existent qu'après exécution du JS : le HTML reçu par un robot ne contient que le gabarit, `<body>` vide.

## Cibles

- **Public** : clients non (ou peu) techniciens, qui ne connaissent pas encore Grégoire Portier. La recherche par nom fonctionne déjà, elle n'est pas la priorité.
- **Requêtes visées** : métier, pas stack (« développeur », « site web », « outil logiciel »…), associées à la zone.
- **Zone** : Châteaubriant et environs, rayon d'environ 50 km (Rennes, Laval, Angers, Nantes). SEO **local** : la concurrence est faible à cette échelle, et la fiche Google Business Profile pèse souvent plus que le site lui-même.
- **Domiciliation** en région parisienne, hors zone : adresse **masquée** (entreprise de services de proximité, zone desservie seulement). Les mentions légales continuent de l'afficher (obligatoire, indépendant de la fiche).

## Options étudiées pour le prerendering

- **Changer de framework (Next, Astro)** : écarté. Disproportionné ; Astro (zéro JS par défaut, îlots) répond à un autre besoin.
- **React Router 7 en mode framework** (`ssr: false` + `prerender`) : écarté. Prerendering intégré, mais bascule coûteuse : `index.html` remplacé par `root.tsx`, table de routes de `App.tsx` déplacée dans `routes.ts` avec un module par route (`<Offers sheetKind="detailed"/>` ne s'écrit plus tel quel), plugin Vite remplacé.
- **Script maison** : retenu. Build Vite SSR d'une entrée serveur, puis script Node qui rend chaque route et injecte le HTML dans le gabarit `index.html`.

## Décisions actées

- **Rendu au build par `prerender` (`react-dom/static`)**, pas `renderToString` : `prerender` attend la résolution des `Suspense`, donc la page CGV (en `lazy()`) est pré-générée comme les autres. Le `lazy()` reste justifié (poids de `react-markdown` hors de l'accueil) et ne pose pas de problème aux futures fiches d'offre en Markdown.
- **Deux builds Vite** : client (inchangé) et SSR (`vite build --ssr src/entry-server.tsx`), car le code importe du `.tsx`, du `.scss` et du `.svg` (svgr) que Node ne lit pas seul.
- **`StaticRouter location={url}`** côté build, `BrowserRouter` côté navigateur.
- **`hydrateRoot` au lieu de `createRoot`** dans `main.tsx`. Contrainte : le premier rendu navigateur doit produire le même HTML que le build.
- **Routes générées** : toutes celles de la table de `App.tsx`. Les slugs de `/offres/:offerSlug` (et `/details`) viennent des données de `offers.tsx`, déjà utilisées pour construire les pages.
- **`/cv` et `/login`** (backend requis) : pré-générées pour afficher `ComingSoon` plutôt qu'une 404, `noindex` (déjà porté par `ComingSoon`).
- **404** : la route `*` génère `404.html`, servi par `ErrorDocument 404 /404.html` avec un vrai code 404 (et non une « soft 404 » en 200). La règle de repli SPA du `.htaccess` (toute URL inconnue → `index.html`) disparaît, sinon l'`ErrorDocument` ne se déclenche jamais.
- **Molécule aléatoire de la 404** : `Math.random()` dans l'initialiseur de `useState` donne un rendu différent au build et au navigateur. Premier rendu sans molécule (place réservée pour éviter un saut de mise en page), tirage dans un `useEffect`, qui ne s'exécute que dans le navigateur.
- **Icône** : faite à partir de `logo-mark.svg` (le wordmark serait illisible à 16 px). Symbole vert d'accent `#6CC6AE` sur fond `#112A1C` (paire validée, 7,5:1) : le fond rend l'icône visible sur un onglet clair comme sombre (le vert pétrole seul ne tient que 2:1 sur sombre, l'orange est interdit pour le logo). Marge de 15 % du symbole de chaque côté, en dessous des 25 % proposés par la charte (§ 2.5) pour garder un symbole lisible à 16 px. Exception validée par l'utilisateur pour l'icône seulement, la proposition de la charte reste valable ailleurs.
  - `public/favicon.svg` : carré à coins arrondis (rayon 20 %), source des autres formats ; `fill="currentColor"` remplacé par la couleur en dur (sans CSS autour, `currentColor` retombe sur le noir).
  - `public/favicon.ico` : PNG 16, 32 et 48 px (48 = taille minimale de Google), déclaré `sizes="32x32"` et non `"any"`, sinon Chrome le préfère au SVG.
  - `public/apple-touch-icon.png` : 180 px, carré **plein** sans transparence (iOS applique son propre masque et remplit la transparence en noir).
  - PNG et ICO générés une fois par un script jetable (`@resvg/resvg-js`), non versionné : à refaire si le logo change.
- **Crédit du logo** : dans les mentions légales (section « Propriété intellectuelle », c'est la « mention contraire » prévue par le texte), rédigé par l'utilisateur. Logo offert par un ami avec une autorisation écrite d'utilisation libre : c'est une autorisation, pas une cession (le Code de la propriété intellectuelle, art. L131-3, exige pour une cession un écrit précisant étendue, durée et territoire). Formulation du type « Logo conçu par X, utilisé avec son autorisation ». Conseillé : lui demander un message explicite couvrant l'usage professionnel sur tous supports.

## Plan

1. **Icône du site** à partir de `logo-mark`. Fait, à vérifier sous Safari.
2. **Prerendering** : entrée serveur, script de build, `hydrateRoot`, correctif de la 404, `.htaccess`.
3. **Titres et descriptions** de chaque page, rédigés pour les cibles (métier + villes).
4. **`sitemap.xml` et `robots.txt`**, générés par le même script, qui connaît la liste des routes.
5. **Données structurées Schema.org** : `ProfessionalService` + `areaServed`, sans adresse.
6. **Google Search Console** : envoi du sitemap, suivi de l'indexation.
7. **Fiche Google Business Profile** (hors code) : première fiche, adresse masquée.

## Points ouverts

- **URL avec ou sans barre finale** : un fichier `offres/xxx/index.html` peut amener Apache à rediriger `/offres/xxx` vers `/offres/xxx/`. Choisir une forme unique (Google considère les deux comme des pages distinctes) ; comportement exact chez OVH à vérifier.
- **Vérification de la fiche Google Business Profile** : Google exige une adresse pour vérifier la fiche, même masquée. Une domiciliation parisienne pour une zone desservie à 350 km passe-t-elle ? Règle à vérifier.
- **Autres décalages d'hydratation** : à surveiller en console pendant l'implémentation (seul `NotFound` repéré parmi les pages pré-générées ; `matchesBreakpoint` ne sert qu'au CV).
- **Limite de validation** : vérifier l'hydratation et l'icône sous Safari et Firefox, pas seulement sous Chromium.
