# Déployer un site statique sur OVH (hébergement gratuit + GitHub Actions)

Chaîne complète : **push sur `main` → GitHub Actions construit le site → envoi SFTP dans `www/` sur OVH → servi en HTTPS sur ton domaine.**

Vaut pour tout site qui produit un dossier de fichiers statiques (Vite → `dist/`, Astro, HTML pur…).

---

## 1. Domaine

- Acheter le domaine chez OVH. Regarder le **prix de renouvellement**, pas seulement celui de la première année (`.dev` : ×4 au renouvellement ; `.fr` : le moins cher des classiques).
- `.fr` : l'AFNIC masque par défaut les données des particuliers dans le WHOIS. À vérifier au moment de l'achat si tu achètes en tant qu'entreprise.

## 2. Hébergement gratuit OVH

**Activation** : Web Cloud → Noms de domaine → *ton domaine* → ligne **« Hébergement Web et e-mail gratuit »** → activer.
Conditions : domaine chez OVH, sans autre hébergement ni MX Plan rattaché, client en Europe. 100 Mo, pas de base de données, 1 seul accès FTP. Identifiants FTP envoyés par e-mail.

**Où trouver les infos** (Web Cloud → Hébergements → *ton hébergement*) :

| Onglet | Ce qu'on y trouve / fait |
|---|---|
| Informations générales | État du service (« Actif »), **serveur FTP** (`ftp.clusterXXX.hosting.ovh.net`) |
| FTP-SSH | **Identifiant**, chemin du home, ports. **Protocole : choisir « FTP et SFTP »** (SFTP = port 22, chiffré). Définir le mot de passe. |
| SSL | Certificat Let's Encrypt du domaine et du `www.` → doit être « Actif » (peut prendre quelques heures) |

Le site est servi depuis le dossier **`www/`** à la racine du home.

**Vérifier depuis un terminal :**

```bash
dig +short A mondomaine.fr            # une IP OVH
dig +short A www.mondomaine.fr
curl -sI https://mondomaine.fr | head -1   # HTTP/… 200 (page par défaut OVH)
```

## 3. SFTP et empreinte du serveur

```bash
sftp identifiant@ftp.clusterXXX.hosting.ovh.net
#  → noter l'empreinte SHA256 affichée, accepter, `ls` (doit montrer www/), puis `bye`
```

**Ensuite, dans le terminal normal (pas dans la session sftp)** :

```bash
ssh-keyscan ftp.clusterXXX.hosting.ovh.net 2>/dev/null > /tmp/ovh_known_hosts   # ajouter -p PORT si ≠ 22
ssh-keygen -lf /tmp/ovh_known_hosts    # empreintes : l'une doit être IDENTIQUE à celle vue dans sftp
cat /tmp/ovh_known_hosts               # → ceci (les lignes longues, toutes) = secret SFTP_KNOWN_HOSTS
```

⚠️ Le secret contient la sortie de **`cat`** (clés complètes), **pas** celle de `ssh-keygen -lf` (empreintes). Les lignes en `#` sont des commentaires sans effet.

## 4. Fichiers à prévoir dans le projet

- **`.htaccess`** dans le dossier copié tel quel dans le build (`public/` chez Vite) : HTTPS forcé + une seule adresse (sans `www`) + fallback SPA. Modèle :

  ```apache
  RewriteEngine On

  # Une seule adresse officielle, en HTTPS et sans www (301).
  RewriteCond %{SERVER_PORT} 80 [OR]
  RewriteCond %{HTTP_HOST} ^www\. [NC]
  RewriteRule ^ https://mondomaine.fr%{REQUEST_URI} [R=301,L]

  # SPA uniquement : toute URL qui n'est pas un fichier/dossier réel → index.html.
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ /index.html [L]
  ```

  Testé et fonctionnel sur l'offre gratuite OVH (Apache). Le fichier lui-même répond 403, il n'est donc pas lisible.
- **Workflow** `.github/workflows/deploy.yml` (modèle en section 6).
- **Mentions légales** : l'hébergeur est une mention obligatoire (LCEN). OVH SAS, 2 rue Kellermann, 59100 Roubaix, France, téléphone +33 9 72 10 10 07. Le téléphone est absent de leurs mentions légales ; il vient du contact registrar dans `whois ovh.com`.

**Données à anticiper :**
- Toute variable `VITE_*` (ou équivalent côté client) est **écrite en clair dans le JS publié** : jamais de vrai secret dedans.
- Données perso qu'on ne veut pas dans Git → secrets CI injectés au build.
- Fichier ignoré par Git mais importé par le code (photo…) → **le build CI échoue**. Le rendre optionnel (ex. `import.meta.glob`) ou le servir autrement.
- Valeur sur plusieurs lignes : `"a\nb"` fonctionne dans un fichier `.env`, mais **pas** dans un secret CI → y taper un vrai retour à la ligne.
- **pnpm ≥ 10** bloque les scripts d'installation des dépendances (`ERR_PNPM_IGNORED_BUILDS` en CI, invisible en local tant que `node_modules` existe). Lancer `pnpm approve-builds` en local, n'approuver que le nécessaire (ex. `esbuild`), puis commiter `pnpm-workspace.yaml`. Tester avec `rm -rf node_modules && pnpm install --frozen-lockfile`.

## 5. GitHub

- **Settings → Environments → New environment `production`** → *Deployment branches* : limiter à `main`.
- Secrets de l'environnement : `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`, `SFTP_KNOWN_HOSTS`, plus les variables de build du site. Les noms doivent être **exacts**, sinon la valeur est lue vide.
- Si « *An owner of this repository has disabled the ability to open pull requests* » : Settings → General → **Features → Pull requests** (réglage distinct des options merge/squash/rebase). Le mettre de préférence sur « collaborateurs uniquement » pour un repo public. Un merge local puis `git push` déclenche aussi le déploiement.

## 6. Le workflow (modèle)

Points clés : actions officielles **épinglées sur un SHA** (un tag peut être déplacé), **pas d'action tierce** pour l'envoi (`lftp` installé par apt), mot de passe passé par variable d'environnement, **un seul déploiement à la fois**, droits en lecture seule.

Trouver le SHA d'une version : `git ls-remote --tags https://github.com/actions/checkout.git | tail -3`

```yaml
name: Déploiement

on:
  push:
    branches: [main]
    paths: ['app/**', '.github/workflows/deploy.yml']   # adapter
  workflow_dispatch:

concurrency:
  group: deploy
  cancel-in-progress: false

permissions:
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    defaults:
      run:
        working-directory: app        # dossier du front, adapter
    steps:
      - uses: actions/checkout@<SHA> # vX.Y.Z
      - uses: actions/setup-node@<SHA> # vX.Y.Z
        with:
          node-version: 26            # = version locale
      - run: npm install --global pnpm@12
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
        env:
          VITE_EXEMPLE: ${{ secrets.VITE_EXEMPLE }}
      - run: sudo apt-get update && sudo apt-get install --yes lftp
      - name: Empreinte du serveur
        run: |
          mkdir -p ~/.ssh
          printf '%s\n' "$SFTP_KNOWN_HOSTS" > ~/.ssh/known_hosts
          chmod 600 ~/.ssh/known_hosts
        env:
          SFTP_KNOWN_HOSTS: ${{ secrets.SFTP_KNOWN_HOSTS }}
      - name: Envoi
        run: >
          lftp
          -e "set cmd:fail-exit yes; set net:max-retries 2; set net:timeout 20;
          mirror --reverse --delete --verbose dist/ www/; bye"
          -u "$SFTP_USER" --env-password "sftp://$SFTP_HOST"
        env:
          SFTP_HOST: ${{ secrets.SFTP_HOST }}
          SFTP_USER: ${{ secrets.SFTP_USER }}
          LFTP_PASSWORD: ${{ secrets.SFTP_PASSWORD }}
```

`--delete` retire du serveur ce qui n'existe plus dans `dist/`, notamment les anciens fichiers hachés et la page par défaut d'OVH.

## 7. Vérifier après déploiement

```bash
D=mondomaine.fr
curl -sS -o /dev/null -w "%{http_code} -> %{redirect_url}\n" http://$D/            # 301 -> https://$D/
curl -sS -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://www.$D/page   # 301 -> https://$D/page
curl -sSL -o /dev/null -w "final %{http_code} en %{num_redirects} redirection(s)\n" http://www.$D/page  # 200 en 1
curl -sS -o /dev/null -w "%{http_code}\n" https://$D/une-route-du-spa             # 200 (fallback OK)
curl -sS -o /dev/null -w "%{http_code}\n" https://$D/.htaccess                    # 403
```

Puis dans le navigateur : tour du site sous **Safari, Firefox et Chrome**, ordinateur et téléphone, avec l'onglet Réseau ouvert (pas d'appel inattendu, pas de 404).

---

## Prompt pour un LLM

> Je déploie un site statique sur l'hébergement web gratuit d'OVH (Apache, dossier `www/`, accès SFTP port 22, pas de SSH shell) via GitHub Actions. Génère deux fichiers :
>
> 1. **`.htaccess`** (à placer dans le dossier copié tel quel dans le build, `[public/]`) : redirection 301 vers `https://[mondomaine.fr]` si la requête arrive sur le port 80 ou sur `www.` (chemin et paramètres conservés) ; [si SPA :] puis fallback vers `/index.html` pour toute URL qui n'est ni un fichier ni un dossier réel. Utilise `%{SERVER_PORT}`, pas `%{HTTPS}`.
> 2. **`.github/workflows/deploy.yml`** : déclenché par un push sur `main` touchant `[dossier/]**` ou le workflow, plus `workflow_dispatch`. Job sur `ubuntu-latest`, `environment: production`, `permissions: contents: read`, `concurrency` sans annulation, `working-directory: [dossier]`. Étapes : `actions/checkout` et `actions/setup-node` **épinglées sur le SHA de commit de leur dernière version** (avec le tag en commentaire), Node `[version]`, `[gestionnaire de paquets et version]` installé sans action tierce, installation avec lockfile figé, `[commande de build]` avec les variables `[liste]` lues dans `secrets.*`, installation de `lftp` par apt, écriture du secret `SFTP_KNOWN_HOSTS` dans `~/.ssh/known_hosts` (chmod 600), puis `lftp` avec `--env-password` (mot de passe dans `LFTP_PASSWORD`), `set cmd:fail-exit yes`, et `mirror --reverse --delete --verbose [dist]/ www/`. Secrets : `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`, `SFTP_KNOWN_HOSTS`. Aucune action GitHub tierce. Commente uniquement le *pourquoi* non évident.
>
> Si tu ne peux pas vérifier les SHA actuels, laisse `<SHA>` et dis-moi comment les obtenir plutôt que d'en inventer.
