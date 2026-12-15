# Vitrine statique déployable seule (mode de build)

**Statut : terminé.** En ligne sur https://gregoire-portier.fr depuis le 2026-12-15 (branche `static-build`, fusionnée dans `main`).

## Problème

Le site vitrine devait être en ligne rapidement, sans attendre le déploiement du backend (CV, dashboard). Il fallait un site statique sur un hébergeur gratuit, sans jeter la partie dynamique.

## Options étudiées

- **Nouveau repo vitrine** : démarrage rapide, mais design (tokens, composants, charte) dupliqué et voué à diverger. Écarté.
- **Monorepo à workspaces** (`packages/ui`, `apps/vitrine`, `apps/cv`) : propre sur le papier, mais chantier d'outillage disproportionné (YAGNI). Écarté.
- **Même repo, front déployable seul selon un mode de build** : retenu. Une seule base de code produit les deux versions, sans intervention manuelle ; `main` reste la branche publiée.
- **Repli automatique du dynamique vers le statique si le backend ne répond pas** : écarté. Deux sources de vérité pour l'identité (base + variables), détection « backend mort » délicate (retries React Query, lenteur vs panne), gain faible (seule l'identité a une version statique). À réévaluer quand le backend sera en production.

## Décisions actées

- **Mode de site au build** : `VITE_SITE_MODE` (`static` | `dynamic`), **obligatoire**, sans valeur par défaut (une faute de frappe ferait partir en dynamique en silence). Fourni par les modes Vite : `.env.static` (versionné, ne contient que `VITE_SITE_MODE=static`) chargé par `--mode static`.
- **Contrat par mode dans `vite.config.ts`** (`REQUIRED_ENV`) : statique = toutes les `VITE_IDENTITY_*`, dynamique = `VITE_API_URL`. Une variable absente ou vide (espaces compris) fait échouer le serveur de dev ou le build, jamais le navigateur du visiteur (*fail fast*). Remplace l'ancien `checkEnv` de `config/env.ts`, qui plantait à l'exécution.
- **Identité statique** : une variable `VITE_IDENTITY_*` par champ, injectée par la CI (secrets GitHub), `.env.static.local` (ignoré par `*.local`) en local. Rien dans Git. `rqth: null` en dur (donnée sensible, affichage futur non décidé) ; `town` requis (servira à la zone d'intervention des offres). Les valeurs nulles ne sont pas gérées : usage purement personnel.
- **React Query conservé** : en statique, `useIdentityData` passe `enabled: false` + `initialData`. `enabled: false` plutôt que `staleTime: Infinity`, qui laisserait une invalidation relancer `getIdentity`.
- **Code API laissé dans le bundle statique** : jamais appelé, gain de poids négligeable (YAGNI).
- **Routes par table** dans `App.tsx` : liste unique (une seule source de vérité), drapeau `isBackendRequired?: true`. La table reste de la donnée pure ; la décision page / `ComingSoon` est prise dans le `.map()`. Une page à venir s'affiche « Bientôt disponible » plutôt qu'une 404 ; navigation inchangée.
- **Hébergement** : domaine `.fr` et hébergement gratuit (100 Mo) chez OVH, en vue du futur hébergement payant avec backend. Vercel exclu (usage commercial interdit en offre gratuite).

## Implémentation

- `frontend/vite.config.ts` — `REQUIRED_ENV`, `isSiteMode` (`Object.hasOwn`, pas `in`, qui accepterait `toString`), `assertEnvContract` appelé avec `loadEnv(mode, …)`.
- `frontend/src/vite-env.d.ts` (nouveau) — typage `ImportMetaEnv`. Toutes les variables typées `string` : chacune n'est garantie que dans son mode, par le contrat (un `string | undefined` aurait laissé passer `${undefined}/api/...`).
- `frontend/src/config/env.ts` — `apiUrl` et `isStaticSite`.
- `frontend/src/config/staticIdentity.ts` (nouveau) — objet `Identity` construit depuis les variables.
- `frontend/src/functions/core/hooks/useIdentityData.ts` — déplacé depuis `cv/hooks/` (utilisé par `core`). Passe DRY dans la foulée, hors périmètre assumé : Footer, CV, DashboardMenu, CvFilters, CvAside utilisent désormais `useIdentityData` / `useFiltersData` / `useAsideData` au lieu de `useQuery` redéclarés.
- `frontend/src/functions/core/hooks/useAdminSession.ts` — `enabled: !isStaticSite` : plus d'appel à `/api/auth/session` depuis le Header ; sans donnée, le bouton de déconnexion reste caché.
- `frontend/src/functions/core/pages/ComingSoon/` (nouveau) — page générique « Bientôt disponible », `noindex`, liens contact / accueil. `Portfolio.tsx` la rend aussi en attendant la V2 (page vide liée depuis le Header).
- `frontend/src/functions/cv/components/CvSheet/CvAside/CvAside.tsx` — photo chargée par `import.meta.glob` au lieu d'un `import` : le fichier est hors de Git, son absence (en CI) ne casse plus le build et la photo n'est simplement pas rendue. Garantit aussi qu'elle n'est jamais publiée par la CI.
- `frontend/src/functions/core/pages/Legal/Legal.tsx` — `HOST` = OVH SAS, 2 rue Kellermann, 59100 Roubaix ; téléphone (+33 9 72 10 10 07) absent des mentions légales OVHcloud, repris du contact registrar du WHOIS d'`ovh.com`.
- `frontend/public/.htaccess` (nouveau) — redirection 301 vers `https://gregoire-portier.fr` (port 80 ou `www.`), puis fallback SPA vers `index.html`.
- `frontend/package.json` — scripts `dev:static`, `build:static`. `frontend/pnpm-workspace.yaml` — scripts d'installation : esbuild approuvé, `@parcel/watcher` refusé (dépendance optionnelle de sass pour le mode watch, inutile à Vite).
- `.github/workflows/deploy-static.yml` (nouveau) — push sur `main` touchant `frontend/` (ou manuel) : Node 26, pnpm 12 (installé par npm, pas d'action tierce), `pnpm install --frozen-lockfile`, `pnpm build:static`, puis `lftp mirror --reverse --delete` de `dist/` vers `www/` en SFTP. Actions officielles épinglées par SHA, mot de passe via `--env-password`, `concurrency` pour un seul déploiement à la fois, `permissions: contents: read`.

## Configuration hors repo

- **GitHub → Settings → Environments → `production`**, limité à `main`. Secrets : `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`, `SFTP_KNOWN_HOSTS` (sortie complète de `ssh-keyscan`, pas les empreintes de `ssh-keygen -lf`), et les 10 `VITE_IDENTITY_*`.
- **OVH** : hébergement gratuit activé depuis le domaine, protocole « FTP et SFTP » (port 22), SSL Let's Encrypt actif sur le domaine et `www`.
- **Local** : `frontend/.env` contient `VITE_SITE_MODE=dynamic` (Docker) ; `frontend/.env.static.local` les valeurs d'identité.

## Pièges rencontrés

- **Priorité des variables Vite** : une variable de l'environnement du processus l'emporte sur les fichiers `.env*`. Dans le conteneur Docker, `env_file` impose `VITE_SITE_MODE=dynamic` : lancer `pnpm dev:static` hors de Docker. En CI, ne pas définir `VITE_SITE_MODE`.
- **Retours à la ligne** : `\n` entre guillemets doubles est converti dans un fichier `.env`, mais pas dans une variable venant de la CI. Dans le secret GitHub de la domiciliation, saisir un vrai retour à la ligne.
- **pnpm ≥ 10 bloque les scripts d'installation** non approuvés (`ERR_PNPM_IGNORED_BUILDS`) : invisible en local tant que `node_modules` existe, révélé par l'installation propre de la CI. Corrigé par `pnpm approve-builds`.
- **Asset hors de Git importé statiquement** (photo du CV) : le build CI échoue même si la page n'est jamais affichée — Vite résout tous les imports, `React.lazy` n'y change rien.
- **Pull requests désactivées** sur le repo (réglage GitHub de février 2026, Settings → General → Features → Pull requests) : sans lien avec les options de merge.

## Pistes notées

- Photo du CV servie par le backend (envoyée depuis le dashboard) le jour du déploiement dynamique : la CI n'a pas le fichier.
- Le fallback SPA répond `index.html` en 200 pour un `/assets/…` manquant (onglet ouvert pendant un redéploiement) : exclure `/assets/` de la règle.
- En-tête HSTS, si l'hébergement gratuit permet de définir des en-têtes.
- Les pages inexistantes répondent 200 (fallback SPA), compensé par le `noindex` de NotFound.

## Vérification

`tsc -p tsconfig.app.json`, `eslint` (fichiers touchés) et `pnpm build` / `pnpm build:static` propres à chaque étape ; contrat testé (mode absent, variables manquantes ou vides). Testé par l'utilisateur en `dev:static` (données affichées, domiciliation sur deux lignes, aucun appel à `/api/cv/identity`) et en dynamique sous Docker. Site en ligne vérifié en ligne de commande : redirections HTTP et `www` en une seule 301 (paramètres conservés, pas de boucle), toutes les routes en 200 au rechargement direct, bundle sans photo ni URL d'API, `.htaccess` en 403. Vérification visuelle Safari / Firefox / Chrome du site en ligne laissée à l'utilisateur.
