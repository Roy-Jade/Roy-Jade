# Charte graphique — Grégoire Portier, développeur scientifique

Document de référence destiné à des IA de maquette (et à tout humain qui reprend l'identité visuelle). Il décrit l'identité établie pour le site web, puis son application aux supports imprimés et aux visuels.

## 0. Mode d'emploi

- Chaque règle porte un statut :
  - **[Validé]** — appliqué sur le site et approuvé par le propriétaire. À respecter tel quel.
  - **[Proposition]** — déduit des règles validées pour un usage pas encore rencontré (fond clair, impression…). À soumettre au propriétaire avant de le figer.
- Les valeurs exactes (couleurs, proportions, code SVG) priment sur les descriptions en texte.
- Source de vérité côté code : `frontend/src/styles/tokens.scss` (valeurs), `frontend/src/assets/logo-mark.svg` et `logo-wordmark.svg` (logo). En cas d'écart entre ce document et ces fichiers, les fichiers ont raison.

## 1. Identité et ton

**[Validé]**

- **Positionnement** : développeur fullstack issu des sciences. Formule d'accroche : « Un problème. Une solution. Un outil. Un développeur scientifique. »
- **Ce que l'identité doit évoquer** : la rigueur et l'analyse du scientifique, mises au service d'outils concrets. Sobre, précis, chaleureux.
- **Clins d'œil scientifiques** : formules et schémas de chimie détournés vers le code (« C₆H₆ → TypeScript », molécules dessinées sur la page 404). Toujours discrets et en accent, jamais au premier plan face au message.
- **Ton des textes** : direct, vouvoiement, humour léger permis sur les pages secondaires (ex. 404 : « Il n'y a rien à voir ici, donc voici une molécule pour occuper la page. »).
- **Ambiance** : sombre, vert profond avec une seule touche d'orange. Le bleu est volontairement écarté (trop commun dans la tech).

## 2. Logo

### 2.1 Composition

**[Validé]**

Deux éléments :

1. **Le symbole** (carré, 200 × 200) : trois orbites elliptiques entrelacées autour d'un hexagone aux angles arrondis, avec une courte barre oblique au centre. Il présente une **symétrie centrale** : tourné d'un demi-tour (180°), il retombe exactement sur lui-même.
2. **Le nom** (« Grégoire » au-dessus de « Portier », sur deux lignes, sans-serif arrondie), vectorisé.

Interprétation des formes (à confirmer par le propriétaire avant de l'écrire sur un support) : atome stylisé (orbites), cycle benzénique (hexagone), barre oblique de la balise `</>`. Lecture : science + code.

### 2.2 Variantes

**[Validé]**

| Variante | Contenu | Usage |
|---|---|---|
| **Complète** (`full`) | symbole à gauche + nom à droite, centrés verticalement | en-tête, signature, carte de visite |
| **Symbole seul** (`mark`) | le symbole | petits formats, favicon, visuels décoratifs, avatar |

Proportions de la variante complète (reprises du fichier du designer) :
- hauteur du nom = **81 %** de la hauteur du symbole ;
- espace entre symbole et nom = **11 %** de la hauteur du symbole.

### 2.3 Couleurs du logo

**[Validé]** sur fond sombre (le seul usage actuel) :
- symbole : **`#6CC6AE`** (vert d'accent) ;
- nom : **`#F5F5EE`** (crème).

**[Proposition]** sur fond clair (crème `#F5F5EE` ou blanc) — le vert d'accent n'y tient que 1,9:1, illisible :
- symbole : **`#005F4C`** (vert pétrole, 7:1 sur crème) ;
- nom : **`#112A1C`** (vert très sombre, 14:1 sur crème).

**[Proposition]** monochrome (gravure, tampon, impression une couleur) : symbole et nom dans la même couleur unie, `#112A1C` sur fond clair ou `#F5F5EE` sur fond sombre.

### 2.4 Mouvement

**[Validé]** Le symbole fait un demi-tour (rotation de 180°) au chargement de la page d'accueil, et à nouveau au survol. Durée ≈ 1,6 s, courbe `cubic-bezier(0.2, 0.7, 0.2, 1)` (départ franc, arrivée douce). Grâce à la symétrie centrale, il finit exactement dans sa position de départ. Désactivé si l'utilisateur a demandé à réduire les animations.

Idées notées pour plus tard, **non validées** : points lumineux circulant sur les orbites, barre `</>` qui clignote.

### 2.5 Zone de protection et tailles minimales

**[Proposition]** (non définies à ce jour) :
- zone libre autour du logo : au moins **25 % de la hauteur du symbole** de chaque côté ;
- variante complète : hauteur minimale **10 mm** à l'impression, **32 px** à l'écran (en dessous, le nom devient illisible : passer au symbole seul) ;
- symbole seul : **6 mm** à l'impression, **16 px** à l'écran.

### 2.6 À ne pas faire

**[Validé]**
- Ne pas déformer (toujours conserver le rapport largeur/hauteur).
- Ne pas changer les proportions symbole/nom ni les recomposer autrement (nom au-dessus, sur une ligne…).
- Ne pas mettre le symbole en orange : l'orange est réservé aux actions (voir § 3).
- Ne pas ajouter d'ombre portée, de contour, de dégradé ni d'effet 3D.
- Ne pas poser le logo sur un fond chargé (photo, motif dense) sans aplat derrière.
- Ne pas utiliser le vert d'accent `#6CC6AE` sur fond clair.

### 2.7 Code source du logo

Les deux SVG utilisent `fill="currentColor"` : leur couleur est celle donnée au conteneur (voir § 2.3). À reproduire **exactement** à partir de ce code, sans redessiner.

**Symbole** (`logo-mark.svg`, viewBox 200 × 200) :

```svg
<svg viewBox="0 0 200 200" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M152.781 85.397C159.142 91.2981 164.555 97.3712 168.827 103.387C178.689 117.277 183.604 132.609 176.74 144.498C169.876 156.386 154.141 159.795 137.181 158.199C119.742 156.558 98.8047 149.529 78.3306 137.709C72.4476 134.312 66.8891 130.683 61.7124 126.899C61.7854 122.781 61.9952 118.739 62.3316 114.794C68.6028 119.79 75.6434 124.61 83.3306 129.048C102.851 140.318 122.412 146.765 138.119 148.243C154.303 149.766 164.36 145.94 168.08 139.498C171.799 133.055 170.084 122.432 160.673 109.177C158.554 106.193 156.097 103.165 153.333 100.129C153.331 95.1241 153.143 90.2033 152.781 85.397ZM23.2476 55.8785C30.1114 43.9903 45.846 40.5812 62.8062 42.1773C80.2447 43.8185 101.182 50.847 121.656 62.6675C127.248 65.8965 132.547 69.336 137.504 72.9185C137.505 73.1607 137.508 73.4034 137.508 73.646C137.508 77.5593 137.393 81.4146 137.171 85.1968C131.022 80.3384 124.146 75.652 116.656 71.3277C97.1358 60.0579 77.5747 53.6115 61.8687 52.1334C45.6846 50.6103 35.6272 54.4364 31.9077 60.8785C28.1883 67.3207 29.9029 77.9443 39.314 91.1988C41.4405 94.1937 43.9073 97.233 46.6831 100.279C46.6854 105.283 46.875 110.203 47.2378 115.008C40.8626 109.098 35.4394 103.015 31.1607 96.9888C21.2982 83.0988 16.3838 67.7669 23.2476 55.8785Z"/>
  <path d="M66.79 42.585C70.2568 43.1115 73.6171 43.7392 76.8535 44.4619C76.0727 46.2466 75.3237 48.1247 74.6113 50.0918L65.209 46.6875C65.7148 45.2908 66.2421 43.9224 66.79 42.585ZM99.999 11.5684C107.796 11.5685 114.702 15.4979 120.37 21.5088C126.026 27.507 130.76 35.8744 134.422 45.6895L125.053 49.1855C121.687 40.1644 117.552 33.0961 113.095 28.3691C108.65 23.6554 104.202 21.5685 99.999 21.5684C95.7273 21.5684 91.197 23.7261 86.6807 28.6064C84.8968 30.5342 83.1671 32.8368 81.5195 35.4883C78.1777 34.7 74.7119 34.0128 71.1406 33.4307C73.5962 28.9782 76.3383 25.0601 79.3418 21.8145C85.0649 15.6302 92.0702 11.5684 99.999 11.5684Z"/>
  <path d="M133.342 157.415C129.875 156.888 126.515 156.261 123.278 155.538C124.059 153.753 124.808 151.875 125.521 149.908L134.923 153.312C134.417 154.709 133.89 156.078 133.342 157.415ZM100.133 188.432C92.3362 188.432 85.4294 184.502 79.7617 178.491C74.1062 172.493 69.3717 164.126 65.71 154.311L75.0791 150.814C78.4446 159.836 82.5802 166.904 87.0371 171.631C91.4816 176.345 95.9303 178.432 100.133 178.432C104.404 178.432 108.935 176.274 113.451 171.394C115.137 169.572 116.774 167.416 118.34 164.946C121.686 165.743 125.157 166.438 128.735 167.027C126.345 171.291 123.69 175.052 120.79 178.186C115.067 184.37 108.062 188.432 100.133 188.432Z"/>
  <path d="M105.775 87.3477C108.779 89.0971 111.692 90.9045 114.503 92.7607L93.8066 113.457C91.0635 111.68 88.4119 109.857 85.8604 107.997C85.7188 107.894 85.5838 107.783 85.4541 107.668L105.775 87.3477Z"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M27.5743 108.899C29.7461 111.48 32.122 114.06 34.6856 116.62C29.4572 126.416 28.9279 134.31 31.9219 139.496C35.6415 145.938 45.699 149.765 61.8829 148.242C77.5887 146.764 97.1494 140.317 116.669 129.047C124.363 124.605 131.41 119.78 137.685 114.779C138.021 118.724 138.231 122.766 138.304 126.885C133.123 130.674 127.558 134.307 121.669 137.708C101.195 149.528 80.2587 156.557 62.8204 158.198C45.8602 159.794 30.1246 156.384 23.2608 144.496C17.295 134.162 20.2285 121.227 27.5743 108.899ZM159.338 93.0357C161.773 95.6273 163.994 98.2231 165.983 100.8C162.238 105.562 157.805 110.329 152.78 114.989C153.143 110.182 153.331 105.261 153.333 100.255C155.535 97.8383 157.542 95.4259 159.338 93.0357ZM47.2374 85.3765C46.8748 90.182 46.6856 95.1023 46.6837 100.107C44.5916 102.403 42.6769 104.698 40.9503 106.971C38.4955 104.425 36.2461 101.871 34.2178 99.3316C37.9249 94.6473 42.2949 89.9596 47.2374 85.3765ZM137.194 42.1753C154.155 40.5792 169.889 43.9891 176.753 55.8775C182.716 66.2054 179.788 79.1303 172.45 91.4527C170.303 88.8396 167.946 86.2247 165.394 83.6294C170.561 73.8906 171.074 66.0416 168.093 60.8775C164.373 54.4353 154.316 50.6083 138.132 52.1314C122.426 53.6096 102.864 60.0559 83.3438 71.3257C75.861 75.646 68.9888 80.3254 62.8448 85.1792C62.6237 81.402 62.5088 77.552 62.5088 73.6441C62.5088 73.3971 62.5109 73.1503 62.5118 72.9038C67.4639 69.3257 72.7575 65.8909 78.3438 62.6656C98.8177 50.8449 119.756 43.8166 137.194 42.1753Z"/>
  <path fill="none" stroke="currentColor" stroke-width="10" d="M97.8283 142.03C99.2171 142.646 100.801 142.646 102.189 142.03C107.811 139.538 113.501 136.651 119.171 133.377C124.842 130.104 130.187 126.619 135.156 122.997C136.384 122.102 137.176 120.731 137.337 119.22C137.989 113.106 138.334 106.734 138.334 100.187C138.334 93.6392 137.989 87.2675 137.337 81.1533C137.176 79.6427 136.384 78.2713 135.156 77.3765C130.187 73.7544 124.842 70.2698 119.171 66.9961C113.501 63.7223 107.811 60.8352 102.189 58.343C100.801 57.7273 99.2171 57.7273 97.8283 58.343C92.2071 60.8352 86.5165 63.7223 80.8462 66.9961C75.1759 70.2698 69.8303 73.7544 64.8614 77.3765C63.6338 78.2714 62.842 79.6427 62.6808 81.1533C62.0285 87.2675 61.6836 93.6392 61.6836 100.187C61.6836 106.734 62.0285 113.106 62.6808 119.22C62.842 120.731 63.6338 122.102 64.8614 122.997C69.8303 126.619 75.1759 130.104 80.8462 133.377C86.5165 136.651 92.2071 139.538 97.8283 142.03Z"/>
</svg>
```

**Nom** (`logo-wordmark.svg`, viewBox `220 20 336 162`, rapport 336:162) : trop long pour être recopié ici sans risque d'erreur de transcription. Fournir le fichier `frontend/src/assets/logo-wordmark.svg` tel quel à l'outil de maquette.

## 3. Couleurs

**[Validé]** — couleurs relevées sur les bannières LinkedIn du propriétaire. Valeurs sRGB (écran).

| Nom (token) | Hex | Rôle |
|---|---|---|
| Fond profond (`--color-bg-deep`) | `#05240C` | départ du dégradé de fond, zones les plus sombres |
| Fond (`--color-bg`) | `#112A1C` | fond principal ; texte posé sur l'orange |
| Surface (`--color-surface`) | `#173724` | cartes, panneaux, toasts (un cran au-dessus du fond) |
| Reflet (`--color-sheen`) | `#36524A` | reflet métallique diagonal du fond, toujours très atténué |
| Filet (`--color-line`) | `#2B4A39` | bordures, séparateurs, quadrillage |
| Texte (`--color-text`) | `#F5F5EE` | texte principal (crème, jamais blanc pur) |
| Texte secondaire (`--color-text-muted`) | `#BFC8BC` | texte d'accompagnement, libellés |
| Accent (`--color-accent`) | `#6CC6AE` | symbole du logo, liens, mots mis en valeur, traits des schémas |
| Vert pétrole (`--color-accent-fill`) | `#005F4C` | **remplissages uniquement** (boutons secondaires pleins, survols) |
| Étincelle (`--color-spark`) | `#FF751F` | **une seule chose par écran** : l'action principale (bouton pilule plein) ; aussi l'anneau de focus clavier |
| Sur étincelle (`--color-on-spark`) | `#112A1C` | texte posé sur l'orange |
| Danger (`--color-danger`) | `#FF9C8A` | messages d'erreur |

Contrastes mesurés (WCAG ; 4,5:1 requis pour du texte courant, 3:1 pour les grands textes et les éléments d'interface) :

| Texte | Fond | Contraste | Verdict |
|---|---|---|---|
| `#F5F5EE` | `#112A1C` | 14,0:1 | ✅ |
| `#BFC8BC` | `#112A1C` | 8,9:1 | ✅ |
| `#6CC6AE` | `#112A1C` | 7,5:1 | ✅ |
| `#FF751F` | `#112A1C` | 5,7:1 | ✅ |
| `#112A1C` | `#FF751F` | 5,7:1 | ✅ |
| `#F5F5EE` | `#005F4C` | 7,0:1 | ✅ |
| `#005F4C` | `#112A1C` | 2,0:1 | ❌ jamais en texte sur fond sombre |
| `#005F4C` | `#F5F5EE` | 7,0:1 | ✅ (fond clair) |
| `#112A1C` | `#F5F5EE` | 14,0:1 | ✅ (fond clair) |
| `#6CC6AE` | `#F5F5EE` | 1,9:1 | ❌ jamais sur fond clair |
| `#FF751F` | `#F5F5EE` | 2,5:1 | ❌ pas en texte sur fond clair (aplat de bouton seulement, texte `#112A1C` dessus) |

Règles de dosage :
- Fond sombre dominant (≈ 80 %), vert d'accent en touches (≈ 15 %), orange ponctuel (≤ 5 %).
- L'orange n'est jamais décoratif : il signale « c'est ici qu'on agit ». Exception validée : le filet sous le titre de l'accueil.
- Pas de noir pur ni de blanc pur.

## 4. Typographie

**[Validé]** — trois familles, toutes sous licence libre SIL Open Font License (utilisables gratuitement, y compris à l'impression et dans un logo).

| Famille | Rôle | Graisses utilisées | Repli |
|---|---|---|---|
| **Outfit** (variable) | titres, chiffres mis en avant, étiquettes des schémas | 600 (semi-gras), 700 (gras) | Avenir Next, Segoe UI, sans-serif |
| **Figtree** (variable) | texte courant, boutons | 400, 500, 600 | Segoe UI, sans-serif |
| **JetBrains Mono** (variable) | détails techniques : formules, légendes, libellés en capitales | 400–500 | SF Mono, Menlo, monospace |

Échelle (base 16 px) : 12 · 14 · 16 · 18 · 20 · 24 · 32 px, et un titre d'affichage de 32 à 52 px selon la largeur d'écran.

Usages :
- Titres : Outfit gras, interlettrage légèrement resserré (−0,015 em), interligne serré (1,15).
- Texte courant : Figtree 400, interligne 1,6, lignes de 65 caractères au plus.
- Libellés : JetBrains Mono, petites capitales espacées (+0,12 em), couleur secondaire.
- Formules : JetBrains Mono en vert d'accent, avec de vrais indices (C₆H₆, pas C6H6).

## 5. Formes, motifs et décor

**[Validé]**

- **Fond des pages** : dégradé diagonal (115°) du fond profond vers le fond, avec une bande de reflet atténuée vers 62 %. Par-dessus, un **quadrillage « papier millimétré »** : lignes de 1 px couleur filet, maille de 32 px, à environ 45 % d'opacité, fondu à transparent sur les bords gauche et droit.
- **Boutons en pilule** (rayon maximal). Principal : aplat orange, texte `#112A1C`, se soulève de 2 px au survol. Secondaire : contour filet, texte crème ; au survol, contour et texte passent au vert d'accent.
- **Filet orange** de 2 px aux extrémités arrondies sous le titre principal, qui se déploie de gauche à droite à l'apparition.
- **Rayons** : 6 px (petits éléments), 10 px (cartes, panneaux), pilule (boutons).
- **Traits** : 2 px pour les éléments graphiques, 1 px pour les bordures.
- **Cartes** : fond surface, bordure 1 px filet, rayon 10 px, pas d'ombre (l'ombre est réservée aux éléments flottants : toasts, feuille CV).
- **Schémas moléculaires** : formule topologique (zigzag à 120°), traits vert d'accent aux extrémités arrondies, étiquettes d'atomes (O, OH, N) en Outfit semi-gras crème, le trait s'arrêtant avant l'étiquette.
- **Icônes** : traits vert d'accent de 1,6 px sur une grille de 24 px, extrémités et angles arrondis, sans remplissage. Exception : les logos des réseaux sociaux gardent leurs couleurs de marque.

## 6. Espacement et mouvement

**[Validé]**

- **Espacements** : échelle de 4 px — 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 px. Mise en page aérée : marges latérales de 16 à 40 px selon l'écran, contenu centré, largeur maximale ≈ 1150 px.
- **Mouvement** : courbe `cubic-bezier(0.2, 0.7, 0.2, 1)` partout ; 150 ms (survols), 250 ms (transitions), 900 ms (apparitions). Les animations sont des apparitions et des rotations, jamais des rebonds ni des clignotements. Toutes sont coupées si l'utilisateur réduit les animations.

## 7. Exception : la feuille CV

**[Validé]** Le CV imprimable du site a sa propre palette (bleu `#0345A8`, fond blanc, Arial). C'est un **document**, pas un support de marque : **ne jamais reprendre ses couleurs ni sa police** dans un visuel de marque.

## 8. Applications

### 8.1 Carte de visite — besoin immédiat

**[Proposition]** — rien n'a encore été validé pour l'imprimé.

Format et préparation :
- Format européen **85 × 55 mm**, fond perdu de **3 mm** de chaque côté (fichier de 91 × 61 mm), marge de sécurité de **4 mm** à l'intérieur du format fini pour tout texte et le logo.
- Polices vectorisées ou incorporées au PDF (licences libres, voir § 4).
- **Couleurs** : les valeurs du § 3 sont des couleurs d'écran (sRGB). À l'impression, l'outil ou l'imprimeur les convertit en CMJN : **demander une épreuve**, car le vert d'accent et l'orange vif sont les plus susceptibles de ternir. Les grands aplats très sombres (`#112A1C`) gagnent à être imprimés en « noir enrichi » selon les recommandations de l'imprimeur.
- Texte : 7 pt minimum, 8–9 pt pour les coordonnées.

Mise en page proposée :
- **Recto (face marque)** : fond `#112A1C`, éventuellement le quadrillage millimétré très atténué ; logo en variante complète, centré, symbole `#6CC6AE`, nom `#F5F5EE`. Rien d'autre, ou la ligne « Développeur scientifique » en JetBrains Mono capitales espacées, couleur secondaire.
- **Verso (face coordonnées)** : même fond sombre, ou fond crème `#F5F5EE` avec les couleurs du § 2.3 pour fond clair.
  - Nom en Outfit gras, titre « Développeur fullstack » en Figtree.
  - Coordonnées en Figtree 400 : e-mail, téléphone, adresse du site ; pseudos GitHub/GitLab (`Roy-Jade`) en JetBrains Mono, vert d'accent sur fond sombre.
  - Un seul détail scientifique au plus (ex. « C₆H₆ → TypeScript » en petit), jamais d'orange en aplat sur une carte : il n'y a pas d'action à y signaler. Un QR code vers le site est possible, en `#F5F5EE` sur fond sombre (vérifier qu'il se lit) ou en `#112A1C` sur crème.

### 8.2 Visuels LinkedIn — à venir

**[Proposition]** Reprendre le fond du site (dégradé diagonal + quadrillage), logo en symbole seul ou complet, titres en Outfit gras crème avec un mot en vert d'accent, comme le titre de l'accueil. Bannière de profil : 1584 × 396 px, en gardant le tiers gauche du bas libre (la photo de profil le recouvre).

## 9. Résumé prêt à coller (anglais)

À fournir tel quel à un outil qui n'accepte qu'une consigne courte :

> Personal brand of Grégoire Portier, a full-stack developer with a science background ("the scientific developer"). Dark, calm, precise. Background deep forest green #112A1C (darker #05240C, surfaces #173724), subtle diagonal metallic sheen and a faint 32 px graph-paper grid. Text in warm off-white #F5F5EE (never pure white), secondary text #BFC8BC. Accent mint-teal #6CC6AE for the logo symbol, links and highlighted words. Single bright orange #FF751F reserved for the one main call to action, never decorative. Petrol green #005F4C only as fill, never as text on dark. No blue, no pure black, no gradients on the logo, no drop shadows. Typography: Outfit (bold headings, slightly tight tracking), Figtree (body), JetBrains Mono (small uppercase spaced labels, chemical formulas with real subscripts like C₆H₆). Pill-shaped buttons, 10 px radius cards with 1 px borders, thin 2 px strokes. Subtle science-meets-code nods: skeletal molecule drawings in mint-teal lines, formulas such as "C₆H₆ → TypeScript". Logo: a centrally symmetric atom-like symbol (three interlaced elliptical orbits around a rounded hexagon with a small slash) in mint-teal, next to the name "Grégoire / Portier" on two lines in off-white; on light backgrounds the symbol becomes #005F4C and the name #112A1C.
