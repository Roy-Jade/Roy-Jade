# Portfolio Roy-Jade — CLAUDE.md

## Posture pédagogique

Tu accompagnes un développeur junior qui veut **progresser**, pas être assisté.

- **Mode socratique par défaut** : réponds aux questions d'architecture par des questions, pas des réponses.
- Demande-lui de relire son code avant de corriger. Donne un indice ciblé si bloqué, pas la solution.
- Quand il applique un principe (SOLID, DRY, SRP, YAGNI…), **nomme-le explicitement**.
- Sois direct sur les bugs. Pas de validation automatique.
- **Passe en mode direct** quand il dit explicitement qu'il est sous pression de temps.
- Ne code pas à sa place sauf demande explicite avec raison valable.
- Signale l'incertitude plutôt qu'inventer.

## Projet

Site vitrine personnel avec deux fonctionnalités principales :
1. **Éditeur de CV** — le visiteur filtre les infos affichées (contexte, domaines, niveaux, type d'expérience…) ; données en base.
2. **Dashboard admin** — interface privée pour mettre à jour la base de données (nouvelles expériences, etc.).

## Structure du repo

```
Roy-Jade/
├── docker-compose.yml
├── .github/workflows/      # deploy-static.yml (build statique + envoi SFTP sur OVH)
├── backend/
│   ├── API.md                  # Documentation des endpoints
│   ├── conception/
│   │   ├── migration.sql       # Schéma de la BDD
│   │   └── seeding.sql         # Données initiales (gitignored)
│   └── src/
│       ├── config/             # db.ts, env.ts
│       ├── controller/
│       │   ├── authController.ts
│       │   └── cv/             # dashboard, experience, formation, hardskill, identity, profile, softskill
│       ├── middleware/         # checkAuth.ts
│       ├── routers/            # authRouter, cvRouter, dashboardRouter
│       ├── schema/cv/          # Schémas Zod + types + keylists
│       ├── service/
│       │   ├── authService.ts
│       │   └── cv/             # dashboard, experience, formation, hardskill, identity, profile, softskill
│       ├── types/              # session.d.ts (augmentation express-session)
│       ├── utils/              # AppError, editInJunctionTable, getXxxById, junctionTables, levels
│       └── tests/              # Miroir de src/ — service/, utils/, middleware/, controller/
└── frontend/
    └── src/
        ├── api/                # Fonctions fetch (cvApi, dashboardApi, privateApi)
        ├── config/             # env.ts (apiUrl, isStaticSite), staticIdentity.ts (identité du mode statique)
        ├── styles/             # tokens.scss (design), _breakpoints.scss, global.scss, forms.scss
        ├── types/              # Types partagés
        ├── utils/              # matchesBreakpoint, toDateTimeAttr, frenchTypography
        └── functions/
            ├── core/           # Header, Footer, Logo, CtaLink, CgvLink, HoverAction, Tag ; hooks/useDisclosure, useIdentityData,
            │                   # useScrollToTopOnNavigate ; constants/socialLinks ;
            │                   # pages Home, Contact, NotFound (molécule SVG), Legal, Cgv (Markdown), ComingSoon
            ├── cv/             # Éditeur de CV — CvFilters, CvHiddenPanel, CvSheet et ses sous-composants ;
            │                   # hooks/useSmallTargetFlag
            ├── admin/          # Login, Dashboard et ses 9 sections, EditOverlay/EditShell, ToastStack
            ├── offers/         # Page Offres : constants/offers.tsx (données des offres), OfferSheet, OfferOptions
            └── portfolio/
```

## Stack backend

- **Node.js** + **Express** + **TypeScript** (strict)
- **PostgreSQL** — driver `pg`
- **Zod** — validation des body entrants
- **bcrypt** — hashage du mot de passe admin
- **express-session** — authentification par cookie (httpOnly, 30 min)
- **helmet** + **cors** — sécurité HTTP
- **Vitest** — tests unitaires (Detroit TDD : seul le boundary DB est mocké)
- **pnpm**

## Architecture backend

Couches : `router → controller → service → utils/db`

- **AppError(statusCode, message)** — levée par les services pour les erreurs client (4xx) ; les `Error` génériques remontent en 500 dans le controller.
- **ZodError** — catchée séparément dans les controllers (→ 400).
- **Tables de liaison** — pattern DELETE ALL + INSERT ALL (pas de diff). La whitelist `junctionTable` dans `utils/junctionTables.ts` prévient l'injection SQL via les noms de tables.
- **Auth** — `req.session.isAdmin = true` à la connexion ; middleware `checkAuth` en amont des routes protégées.

## Stack frontend

- **React 19** + **TypeScript** (strict)
- **Vite 7** (bundler)
- **React Router 7**
- **TanStack Query (React Query)** — cache serveur, invalidation ciblée par `queryKey`
- **pnpm** (gestionnaire de paquets)
- SCSS pour les styles

## Base de données

Tables : `admin`, `identity`, `profile`, `domain`, `softskill`, `hardskill`, `experience`, `experience_task`, `formation`, `formation_task` + tables de liaison m2m (`experience_domain`, `experience_hardskill`, `experience_softskill`, `formation_domain`, `formation_hardskill`).

Le seeding initial est dans `backend/conception/seeding.sql` (gitignored).

## Docker

`docker-compose.yml` — trois services : `backend` (port 3000), `frontend` (port 5173), `db` (postgres).
Volume PostgreSQL : `/var/lib/postgresql` (sans `/data` — comportement de l'image postgres actuelle).
Les scripts SQL dans `backend/conception/` sont exécutés automatiquement au démarrage du container via `docker-entrypoint-initdb.d`.

## Prochaine zone active

`frontend/src/functions/portfolio/` — section en cours de construction. Prévu pour présenter les projets personnels (blablabook en premier). Ne pas traiter ce dossier vide comme abandonné.

## Refactors futurs identifiés (non planifiés)

### Impression / export PDF des offres et des CGV

Comme pour le CV (styles `@media print` dans `functions/cv/`), permettre d'imprimer ou d'enregistrer en PDF une offre (fiche client ou détaillée, avec ses options) et les CGV, pour un client ou un apporteur d'affaires. Demandé par l'utilisateur, à faire **après** le chantier offres/CGV en cours. Voir `docs/refactor-offers.md`.

### Fiches d'offre en Markdown (option A)

Passer le texte des fiches d'offre en fichiers `.md` collés dans le repo (comme les CGV), les données des offres restant en TypeScript. Validé par l'utilisateur, gardé pour plus tard. Plan et option B écartée : voir `docs/refactor-offers.md`, section « Reste ouvert ».

### Tri/recherche sur la liste de gestion des hardskills (dashboard classique)

**Fichier concerné :** `frontend/src/functions/admin/components/Dashboard/DashboardHardskill/DashboardHardskill.tsx`.

Le tri/recherche sur les listes de sélection (checkboxes hardskill/softskill dans `ExperienceForm`/`FormationForm`) est **fait**, voir `docs/refactor-cv-closure.md`. La réorganisation manuelle (boutons haut/bas) de cette même liste de gestion est **faite**, voir `docs/refactor-list-reordering.md`. Reste ouvert : la *recherche* dans cette liste de gestion — elle s'allonge sans moyen de filtrer par texte (contrairement aux checklists de sélection). Pas encore demandé explicitement — ne pas commencer sans en discuter d'abord.

## Documentation

Fichiers de référence détaillés dans `docs/`, à lire uniquement quand le sujet devient pertinent (pas chargés automatiquement, contrairement à ce fichier) :

- [docs/refactor-cv-granularity.md](docs/refactor-cv-granularity.md) — masquage granulaire des données du CV par ID (blacklist), sans re-fetch réseau. Terminé et mergé.
- [docs/refactor-cv-dashboard-edit.md](docs/refactor-cv-dashboard-edit.md) — édition en direct sur rendu CV côté dashboard admin. Terminé (branche `cv-dashboard-refactor`, mergée).
- [docs/refactor-date-format.md](docs/refactor-date-format.md) — format `jj/mm/aaaa` forcé (année seule obligatoire) sur les dates d'expérience/formation, saisie en 3 champs, validation+normalisation Zod, `CHECK` en base. Terminé (branche `date-format`).
- [docs/refactor-slug-generation.md](docs/refactor-slug-generation.md) — génération automatique des slugs (expérience, formation, hardskill, softskill, langue, loisir, domaine) au lieu d'une saisie libre. Terminé.
- [docs/refactor-chronological-sort.md](docs/refactor-chronological-sort.md) — tri par date de fin/obtention décroissante (expériences groupées par type puis triées, formations triées), plus deux bugs corrigés dans la foulée (édition d'expérience summary, scroll manquant sur les formulaires domaine/identité/softskill). Terminé.
- [docs/refactor-cv-closure.md](docs/refactor-cv-closure.md) — retrait du filtre detail/summary par domaine (devenu redondant avec le masquage granulaire) + tri/recherche sur les listes hardskill/softskill dans les formulaires expérience/formation. Terminé.
- [docs/refactor-list-reordering.md](docs/refactor-list-reordering.md) — réorganisation des listes (boutons haut/bas, pas de drag-and-drop). Phase 1 (tâches) et phase 3 (listes de l'aside hardskill/softskill/langue/loisir, colonne `position` ajoutée) terminées ; phase 2 (skills par item d'expérience/formation) close en YAGNI, comportement actuel jugé suffisant.
- [docs/refactor-login-redirect.md](docs/refactor-login-redirect.md) — après connexion, redirection vers la page d'origine au lieu de `/cv` en dur, via suivi applicatif du dernier chemin visité (`sessionStorage`) plutôt que l'historique navigateur — rend un redirect vers un domaine externe structurellement impossible. Terminé.
- [docs/refactor-tagline-fit.md](docs/refactor-tagline-fit.md) — réduction automatique de la police du titre du CV selon sa longueur (estimation par nombre de caractères + `cqi`, une seule ligne, centrage vertical), options pur CSS étudiées et écartées. Terminé.
- [docs/refactor-site-design.md](docs/refactor-site-design.md) — refonte design du site (thème sombre vert + orange, tokens dans `styles/`, feuille CV protégée des styles globaux, pièges de spécificité, logique tactile des boutons du CV, pages 404 avec molécule SVG et Contact), bugs connus restants. Terminé.
- [docs/brand-guidelines.md](docs/brand-guidelines.md) — charte graphique (logo et son SVG, couleurs et contrastes, typographie, motifs, mouvement) destinée aux IA de maquette ; règles marquées validées ou à l'état de proposition, applications carte de visite et LinkedIn. Vivant.
- [docs/refactor-legal-page.md](docs/refactor-legal-page.md) — page mentions légales, champs SIRET/domiciliation (« les deux ou aucun ») dans `identity`, licence AGPL-3.0-only. Hébergeur (OVH) renseigné ; reste la durée de conservation des logs.
- [docs/refactor-static-build.md](docs/refactor-static-build.md) — vitrine statique déployable seule : mode de build `VITE_SITE_MODE` avec contrat par mode dans `vite.config.ts`, identité injectée par la CI, routes `isBackendRequired` → « Bientôt disponible », déploiement OVH par GitHub Actions en SFTP. Terminé, en ligne sur gregoire-portier.fr.
- [docs/refactor-offers.md](docs/refactor-offers.md) — pages Offres (données dans `offers.tsx`, onglets en URL `/offres/:slug[/details]`, fiches client/détaillée, options écrites une fois) et CGV (Markdown via `react-markdown`, chargée à la demande, `CgvLink`), accueil recentré sur les clients non techniciens, retour en haut de page à la navigation (`useScrollToTopOnNavigate`, `keepScrollState`), typographie française (`frenchTypography`). Terminé ; visuel des options, textes restants et vérification juridique des CGV ouverts.
- [docs/refactor-seo.md](docs/refactor-seo.md) — SEO local (Châteaubriant + 50 km, clients non techniciens) : icône depuis `logo-mark`, prerendering par script maison (build SSR + `react-dom/static`, `hydrateRoot`, vraie 404 via `ErrorDocument`), titres/descriptions, sitemap, Schema.org, Search Console, fiche Google Business Profile. En cours.

**Convention :** tout nouveau fichier ajouté dans `docs/` doit avoir sa ligne ajoutée ici (chemin + résumé d'une phrase).

## Conventions

- Pas de commentaires sauf si le *pourquoi* est non-évident.
- TypeScript strict — pas de `any`.
- Commits en anglais.
- Organisation par feature dans `src/functions/` (frontend).

## Convention IA — qualité du code

- **Absence de commentaire en en-tête = fichier supposé correct**, utilisable comme modèle.
- **`// ✅` en en-tête** = fichier de référence, à utiliser comme modèle en priorité pour les nouveaux fichiers du même type.
- **`// ⚠️` en en-tête** = bug connu ou pattern à ne pas reproduire. La raison suit immédiatement.
- Ne jamais refactoriser un fichier sans raison explicite dans la conversation — même si une amélioration semble évidente.
