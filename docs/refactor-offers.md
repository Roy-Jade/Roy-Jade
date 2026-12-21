# Page « Offres » et refonte de la page d'accueil

**Statut : terminé** (hors visuel dynamique des options, reporté). Les textes des offres sont encore en cours de rédaction, en dehors du code.

## Problème

En version statique (en ligne), le bouton principal de l'accueil menait au CV, qui n'y affiche que « Bientôt disponible ». Le site ne disait nulle part ce que je vends, ni à quel prix. Il fallait :

- une page qui présente chaque offre, avec une fiche pour un client non technicien, une fiche détaillée (périmètre, limites, conditions), le prix et les options ;
- une page d'accueil qui explique en quelques secondes, sans jargon, ce que je fournis, et qui renvoie vers les offres.

## Décisions actées

- **Les offres sont des données, pas du JSX** : tableau `offers` dans `functions/offers/constants/offers.ts`. Une offre ajoutée au tableau crée son onglet et sa page sans toucher aux composants (Open/Closed).
- **Une fiche est une liste de sections `{ title?, paragraphs?, items? }`.** Titres et nombre de sections sont libres d'une offre à l'autre. Si une fiche a un jour besoin d'une autre forme (tableau, étapes), on passera les fiches en composants JSX (`ComponentType`), sans toucher aux routes ni à la navigation. Écarté : une chaîne de HTML, qui imposerait `dangerouslySetInnerHTML` et échapperait au typage.
- **Les options sont écrites une seule fois, au niveau de l'offre**, avec une description client et une description détaillée facultatives. Avant ce choix, les deux fiches rédigées à la main avaient déjà divergé (« Page supplémentaire » absente de la fiche détaillée).
- **Prix en texte, pas en nombre** : « 200 € puis 100 € par langue » ne se réduit pas à un montant, et rien ne calcule de total (YAGNI).
- **L'offre et la fiche affichées sont dans l'URL, pas dans un état React** : `/offres/site-vitrine` (fiche client, par défaut) et `/offres/site-vitrine/details`. Liens partageables avec un prospect, bouton « Précédent » fonctionnel. Les « onglets » sont donc des `NavLink`, pas des rôles ARIA `tab`.
- **Contenu manquant** : pas d'onglet de fiche vide. Une offre sans fiche affiche son résumé (obligatoire), son prix s'il existe et le lien Contact. Le second niveau d'onglets n'apparaît que si l'offre a ses deux fiches.
- **Prototype IA : offre séparée**, pas une option du site vitrine. Une option s'ajoute au site vitrine, le prototype le remplace. Son prix (350 €) serait incohérent dans une offre « à partir de 1 000 € », et il vise un autre client.
- **Pas d'`isBackendRequired` sur les routes `/offres`** : tout est compilé dans le site. Le drapeau masquerait la page justement en version statique.
- **Accueil minimaliste** : pas de section présentant les offres, un pitch et un bouton vers `/offres`. Le CV disparaît de l'accueil mais reste dans la navigation.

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

### Composants (`frontend/src/functions/offers/`)

- `components/OfferSheet` : affiche les sections d'une fiche, sans savoir laquelle.
- `components/OfferOptions` : liste `<dl>` des options. La page lui passe `sheetKind` pour choisir la description à afficher (SRP).

### Styles

- **Onglets d'offres** : l'onglet actif prend la couleur du panneau (`--color-surface`) avec un filet vert en haut. La ligne de base est une ombre interne de la liste (`box-shadow: inset`) plutôt qu'une bordure avec marge négative, car la liste défile horizontalement sur mobile et rognerait tout débordement. Pour la même raison, l'anneau de focus est tracé à l'intérieur de l'onglet (`outline-offset` négatif).
- **Onglets de fiches** : soulignés, en mono majuscules, plus discrets que ceux des offres dont ils dépendent.
- **Puces des fiches** : puces natives (`list-style: square`) colorées par `::marker`, et non des `::before`. Le reset met `list-style: none` sur toutes les listes, et Safari/VoiceOver n'annonce alors plus un `<ul>` comme une liste. `::marker` ne sert qu'à la couleur, la seule propriété bien prise en charge par les trois moteurs.
- **Options** : grille nom / prix. Le prix occupe deux lignes de grille à droite, et la seconde ligne est extensible (`grid-template-rows: auto 1fr`) : un prix long (Multilingue) n'écarte ni ne repousse la description.

### Accueil (`frontend/src/functions/core/pages/Home/`)

Titre « Votre site et vos outils web pour votre entreprise. », pitch sans jargon, bouton principal « Découvrir mes offres » et bouton secondaire « Me contacter ». Le second est nécessaire car le bouton Contact du header est masqué sur mobile. En dessous, une courte présentation avec la zone de déplacement (Châteaubriant, Nantes, Rennes, Angers, Laval), reprise aussi dans la meta description pour le référencement local.

### Navigation

Lien « Offres » entre Accueil et CV dans le header : deuxième page la plus importante pour un client. Les quatre liens tiennent à 320 px.

## Retirés des fiches de l'offre 1, à traiter ailleurs

- **Pénalités de retard** : le taux mentionné (« taux légal ») semble inférieur au minimum de l'article L441-10 du Code de commerce entre professionnels (trois fois le taux d'intérêt légal), à vérifier. Clause à placer dans des CGV, qui restent à rédiger.
- **Présentation « Je suis Grégoire… »** : déplacée sur l'accueil.
- **« Une question, un devis ? »** : lien Contact commun en bas de chaque offre.

## Reste ouvert

- **Visuel dynamique des options** (chantier isolé) : options à la carte, vue schématique d'une page web où chaque option ajoute un élément (sélecteur de langue, lien de header…). Propre à chaque offre et facultatif : prévoir un champ optionnel du type `OptionsPreview?: ComponentType` dans `Offer`, non ajouté tant qu'il ne sert pas (YAGNI).
- **Textes** : fiches du prototype IA, de l'outil métier et de la maintenance. Les résumés de ces deux dernières sont provisoires.
- **CGV** à rédiger, puis à lier depuis les fiches.

## Vérification

`tsc -p tsconfig.app.json`, `eslint` et `vite build --mode static` propres. Rendu vérifié par captures Chromium (320 à 1280 px, sans défilement horizontal de la page) et par un rendu serveur des cas de routage. Redirections et « Précédent » vérifiés sous Chromium, puis navigation (clavier comprise) vérifiée par l'utilisateur sous Safari et Firefox.
