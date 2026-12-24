# Pages « Offres » et « CGV », refonte de la page d'accueil

**Statut : terminé** (hors visuel dynamique des options, reporté). Les textes des offres et des CGV sont rédigés en dehors du code (Claude.ai) puis intégrés tels quels ; les CGV attendent une vérification juridique.

## Problème

En version statique (en ligne), le bouton principal de l'accueil menait au CV, qui n'y affiche que « Bientôt disponible ». Le site ne disait nulle part ce que je vends, ni à quel prix. Il fallait :

- une page qui présente chaque offre, avec une fiche pour un client non technicien, une fiche détaillée (périmètre, limites, conditions), le prix et les options ;
- une page d'accueil qui explique en quelques secondes, sans jargon, ce que je fournis, et qui renvoie vers les offres ;
- des conditions générales de vente consultables, vers lesquelles les fiches renvoient.

## Décisions actées

### Offres

- **Les offres sont des données** : tableau dans `functions/offers/constants/offers.tsx`. Une offre ajoutée au tableau crée son onglet et sa page sans toucher aux composants (Open/Closed).
- **Une fiche est une liste de sections `{ title?, paragraphs?, items? }`.** Titres et nombre de sections sont libres d'une offre à l'autre. Paragraphes et puces sont des `ReactNode` : le plus souvent une chaîne, parfois un fragment JSX pour insérer un lien (`<>… selon les <CgvLink/>.</>`). C'est pour cela que le fichier est en `.tsx`. Si une fiche a un jour besoin d'une autre forme (tableau, étapes), on passera les fiches entières en composants (`ComponentType`), sans toucher aux routes ni à la navigation. Écartés : une chaîne de HTML (`dangerouslySetInnerHTML`, aucun typage) et un marqueur dans le texte du type `{{cgv}}` (mini-langage de gabarits maison, invisible pour TypeScript).
- **`summary` reste une `string`** : il sert aussi de meta description, qui n'accepte pas de JSX.
- **Les options sont écrites une seule fois, au niveau de l'offre**, avec une description client et une description détaillée facultatives. Avant ce choix, les deux fiches rédigées à la main avaient déjà divergé (« Page supplémentaire » absente de la fiche détaillée).
- **Prix en texte, pas en nombre** : « 200 € puis 100 € par langue » ne se réduit pas à un montant, et rien ne calcule de total (YAGNI).
- **L'offre et la fiche affichées sont dans l'URL, pas dans un état React** : `/offres/site-vitrine` (fiche client, par défaut) et `/offres/site-vitrine/details`. Liens partageables avec un prospect, bouton « Précédent » fonctionnel. Les « onglets » sont donc des `NavLink`, pas des rôles ARIA `tab`.
- **Contenu manquant** : pas d'onglet de fiche vide. Une offre sans fiche affiche son résumé (obligatoire), son prix s'il existe et le lien Contact. Le second niveau d'onglets n'apparaît que si l'offre a ses deux fiches.
- **Prototype IA : offre séparée**, pas une option du site vitrine. Une option s'ajoute au site vitrine, le prototype le remplace. Son prix (350 €) serait incohérent dans une offre « à partir de 1 000 € », et il vise un autre client.
- **Ce qui relève des CGV n'est pas répété dans les fiches** (pénalités de retard, conséquences d'un retard d'envoi des contenus, tarif des reprises) : la fiche renvoie aux CGV. Une seule source de vérité, et pas de contradiction possible entre les deux (la fiche disait « acompte gardé », faux pour un consommateur selon les CGV).

### CGV

- **Le texte vit dans un fichier Markdown** (`frontend/src/assets/CGV-sites-vitrines-épuré.md`), affiché par `react-markdown`. Mettre à jour les CGV revient à remplacer le fichier, sans toucher au code. Le `<h1>` vient du Markdown : un futur document (CGV de l'offre outil métier) apportera son propre titre.
- **Version épurée seulement** : ni marqueurs de travail, ni légende interne. La version annotée reste hors du site.
- **Aucune donnée personnelle dans le `.md`** : le repo est public. L'article « Prestataire » renvoie aux mentions légales, dont l'identité vient des secrets de la CI.
- **`react-markdown` plutôt qu'un convertisseur en chaîne de HTML** (`marked`…) : il produit des éléments React et ignore par défaut le HTML brut du Markdown, sans `dangerouslySetInnerHTML`.

### Commun

- **Pas d'`isBackendRequired` sur `/offres` ni `/cgv`** : tout est compilé dans le site. Le drapeau masquerait ces pages justement en version statique.
- **Accueil minimaliste** : pas de section présentant les offres, un pitch et un bouton vers `/offres`. Le CV disparaît de l'accueil mais reste dans la navigation.
- **Typographie française appliquée une seule fois, sur les données**, et non dans chaque composant d'affichage : un nouveau consommateur (vue PDF…) reçoit des textes déjà corrects (DRY).

## Implémentation

### Routage (`frontend/src/App.tsx` et `pages/Offers/Offers.tsx`)

Trois routes vers le même composant `Offers`, qui reçoit `sheetKind` (`'client'` ou `'detailed'`) en prop :

| URL | Résultat |
|---|---|
| `/offres` | redirection vers la première offre du tableau |
| `/offres/:offerSlug` inconnue | `NotFound` |
| offre sans aucune fiche | titre, prix, résumé, lien Contact |
| `/details` sans fiche détaillée | redirection vers `/offres/:offerSlug` |
| fiche client absente, fiche détaillée présente | redirection vers `/details` (sinon la fiche détaillée serait inaccessible) |
| `/offres/:offerSlug/autre-chose` | `NotFound` (route `*`) |

Toutes les redirections utilisent `replace` : sans ça, « Précédent » ramènerait sur l'URL redirigée, qui redirigerait aussitôt. Les deux dernières redirections ne peuvent pas boucler : l'une exige l'absence de fiche détaillée, l'autre sa présence.

`aria-current` : `"page"` sur l'onglet de fiche (posé par `NavLink`), `"true"` sur l'onglet d'offre, qui reste actif sur ses deux pages.

`/cgv` est chargée à la demande (`React.lazy`) : `react-markdown` pèse environ 42 ko compressés et ne sert qu'à cette page, l'accueil n'en télécharge rien. Un seul `<Suspense fallback={null}>` entoure toutes les routes (header et footer restent affichés pendant le chargement) : une future page différée n'a rien à ajouter.

### Composants (`frontend/src/functions/offers/`)

- `components/OfferSheet` : affiche les sections d'une fiche, sans savoir laquelle.
- `components/OfferOptions` : liste `<dl>` des options. La page lui passe `sheetKind` pour choisir la description à afficher (SRP).

### Page CGV (`frontend/src/functions/core/pages/Cgv/`)

- Le `.md` est importé comme texte brut (`?raw`, fonction intégrée à Vite, sans plugin).
- Les liens internes du Markdown (`[mentions légales](/legal)`) sont rendus par le `Link` du routeur, pour ne pas recharger l'application. Les adresses `//domaine` sont exclues : malgré le `/` initial, elles sont externes.
- Styles ciblés par balise sous `.cgv` (le Markdown ne produit pas de classes), sur le modèle des mentions légales.

### Liens vers les CGV

- `core/components/CgvLink` : lien au fil d'une phrase, texte fixe « conditions générales de vente » (YAGNI : une prop le jour où un autre libellé sera nécessaire), sans classe : le style global des liens (`global.scss`) s'applique. Le chemin `/cgv` n'est écrit que là pour tous les renvois.
- Lien « CGV » dans le footer, à côté des mentions légales.

### Retour en haut de page (`core/hooks/useScrollToTopOnNavigate.ts`)

Bug préexistant, rendu visible par les liens CGV au milieu des fiches : le routeur change le contenu sans toucher au défilement, une page s'ouvrait à la hauteur où l'on avait quitté la précédente. Le hook, appelé une fois dans `App`, remonte en haut quand le `pathname` change, sauf :

- navigation `POP` (`useNavigationType`) : Précédent, Suivant ou rechargement, le navigateur restaure lui-même la position ;
- lien portant `state={keepScrollState}` : changement de page sans changement de contexte, utilisé par les deux niveaux d'onglets des offres.

L'exception est déclarée par le lien, pas codée dans le hook (SRP, Open/Closed) : de futurs onglets ailleurs n'ont qu'à passer `keepScrollState`. Écarté : ramener les onglets en haut de l'écran plutôt que garder la position, puisqu'un onglet doit être visible pour être cliqué, le résultat serait quasiment le même pour un calcul de positions en plus.

### Typographie française (`frontend/src/utils/frenchTypography.ts`)

Fonction pure qui remplace les espaces ordinaires déjà présentes par des insécables, sans en ajouter : fines (U+202F) avant `; ! ?`, à l'intérieur des guillemets et entre les milliers (« 1 000 ») ; normales (U+00A0) avant `: € %`. Les textes sont saisis avec des espaces ordinaires, les insécables, invisibles, ne survivraient pas à un passage par Claude.ai.

- **CGV** : petit plugin remark dans `Cgv.tsx`, qui applique la fonction aux seuls nœuds `text` de l'arbre Markdown (URL des liens intactes). Type d'arbre minimal écrit à la main plutôt que `@types/mdast`, que pnpm ne laisse pas importer sans l'ajouter aux dépendances.
- **Offres** : le tableau saisi s'appelle `rawOffers` ; l'export `offers` en est la version transformée (`typesetOffer`, `typesetSection`, `typesetOption`). Le `slug` n'est pas touché.
- Limites : les fragments JSX ne sont pas des chaînes et passent tels quels (ponctuation à soigner à la main) ; un nombre suivi d'un nombre de trois chiffres (« les 3 100 pages ») serait soudé ; pas de règle pour les dates (« 21 décembre »), choix assumé.

### Styles

- **Onglets d'offres** : l'onglet actif prend la couleur du panneau (`--color-surface`) avec un filet vert en haut. La ligne de base est une ombre interne de la liste (`box-shadow: inset`) plutôt qu'une bordure avec marge négative, car la liste défile horizontalement sur mobile et rognerait tout débordement. Pour la même raison, l'anneau de focus est tracé à l'intérieur de l'onglet (`outline-offset` négatif).
- **Onglets de fiches** : soulignés, en mono majuscules, plus discrets que ceux des offres dont ils dépendent.
- **Puces des fiches et des CGV** : puces natives (`list-style: square`, `decimal`) colorées par `::marker`, et non des `::before`. Le reset met `list-style: none` sur toutes les listes, et Safari/VoiceOver n'annonce alors plus un `<ul>` comme une liste. `::marker` ne sert qu'à la couleur, la seule propriété bien prise en charge par les trois moteurs.
- **Options** : grille nom / prix. Le prix occupe deux lignes de grille à droite, et la seconde ligne est extensible (`grid-template-rows: auto 1fr`) : un prix long (Multilingue) n'écarte ni ne repousse la description.

### Accueil (`frontend/src/functions/core/pages/Home/`)

Titre « Votre site et vos outils web pour votre entreprise. », pitch sans jargon, bouton principal « Découvrir mes offres » et bouton secondaire « Me contacter ». Le second est nécessaire car le bouton Contact du header est masqué sur mobile. En dessous, une courte présentation avec la zone de déplacement (Châteaubriant, Nantes, Rennes, Angers, Laval), reprise aussi dans la meta description pour le référencement local.

### Navigation

Lien « Offres » entre Accueil et CV dans le header : deuxième page la plus importante pour un client. Les quatre liens tiennent à 320 px.

## Limites connues

- **Page CGV après un déploiement** : la CI supprime les anciens fichiers du serveur (`--delete`). Un visiteur dont l'onglet est resté ouvert pendant un déploiement, et qui ouvre ensuite les CGV pour la première fois, demande un `Cgv-xxxx.js` qui n'existe plus : rien ne rattrape l'erreur, l'application tombe en page blanche (un rechargement suffit). Parade possible : un error boundary qui recharge la page. Non traité, cas rare sur un site à faible trafic (YAGNI).
- **Focus masqué par le header fixe** (tablette et plus, tout le site) : en remontant au clavier (Maj+Tab), un élément peut défiler juste sous le header et rester caché (WCAG 2.4.11). Correctif probable : `scroll-padding-top: var(--header-height)` sur `html` à partir de `md`. Déduit du CSS, non testé au clavier.
- **Typographie des textes écrits en dur** hors offres et CGV (ex. `Legal.tsx` : « visiteurs : il ne comporte », « rubrique « Éditeur du site » ») : non traitée, même correctif par `frenchTypography` page par page.

## Reste ouvert

- **Visuel dynamique des options** (chantier isolé) : options à la carte, vue schématique d'une page web où chaque option ajoute un élément (sélecteur de langue, lien de header…). Propre à chaque offre et facultatif : prévoir un champ optionnel du type `OptionsPreview?: ComponentType` dans `Offer`, non ajouté tant qu'il ne sert pas (YAGNI).
- **Textes** : fiche détaillée du prototype IA, fiches de l'outil métier et de la maintenance. Les résumés de ces deux dernières sont provisoires. Le prototype s'appelle encore « Prototype IA » sur le site et « Prototype express » dans les CGV : un seul nom à choisir.
- **CGV** : vérification juridique, médiateur de la consommation à désigner, tribunal compétent à renseigner.
- **Fiches d'offre en Markdown (option A, validée, non planifiée)** : chaque fiche devient un `.md` (ex. `site-vitrine.client.md`) importé avec `?raw` dans `offers.tsx` ; les données (slug, titre, résumé, prix, options) restent en TypeScript, vérifiées par le compilateur. Étapes : extraire de `Cgv.tsx` un composant `MarkdownContent` partagé (plugin de typographie + liens internes, deuxième utilisateur → DRY) ; `clientSheet`/`detailedSheet` deviennent des chaînes, `SheetSection` et `typesetSection` disparaissent ; `OfferSheet` rend `MarkdownContent`, SCSS sur les balises ; `CgvLink` supprimé (le `.md` écrit `[conditions générales de vente](/cgv)`) ; `Offers` chargée avec `React.lazy`, sinon `react-markdown` entre dans le bundle principal — ce qui rend l'*error boundary* de la page blanche après déploiement défendable. Les `.md` de fiche commencent à `##` (le `<h1>` est le titre de l'offre). Option B (tout en `.md` avec frontmatter YAML + `import.meta.glob`) écartée ici : même nombre de lignes pour ajouter une option ou une offre, sans vérification de type, et piège des deux-points français en YAML. Elle est réservée aux sites clients (« site modulable »), en Astro, dont les *content collections* valident le frontmatter par un schéma Zod au build.
- **Impression / PDF** des offres et des CGV, sur le modèle du CV : chantier suivant, noté dans CLAUDE.md. Les CGV imprimées devront préciser que l'identité du prestataire figure dans les mentions légales du site.

## Vérification

`tsc -p tsconfig.app.json`, `eslint` et `vite build --mode static` propres. Rendu vérifié par captures Chromium (320 à 1280 px, sans défilement horizontal de la page) et par des rendus serveur (cas de routage, titres et liens des CGV, comptage des insécables). Chargement à la demande de `/cgv` vérifié par les requêtes réseau (l'accueil ne charge que `index.js`). Défilement mesuré sous Chromium (lien interne → 0, Précédent → position rendue, onglets → position conservée). Vérifiés par l'utilisateur sous Safari et Firefox : navigation (clavier comprise), page CGV et ses liens, défilement.
