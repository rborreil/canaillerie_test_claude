# La Canaillerie — Prototype « Canaille Rétro »

Prototype web interactif réalisé pour une **proposition commerciale** à La Canaillerie, restaurant d’Anglet (Chambre d’Amour).
Il montre une direction artistique et des parcours, **pas** un site de production : aucun service réel n’est connecté.

> ⚠️ Prototype non officiel. Les textes, photos, plats, prix et événements sont illustratifs et doivent être validés par les gérants.
> Les pages portent `noindex` et `robots.txt` bloque l’indexation.

## Aperçu

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Hero immersif, présentation, carte du moment (onglets), 3 prochains événements, groupes & entreprises, réservation (simulée), infos pratiques |
| La carte | `carte.html` | Catégories, filtres « végétarien » / « à partager », recherche, état vide, barre de filtres collante sur mobile |
| Événements | `evenements.html` | Agenda filtrable, fiches événement (fenêtre modale), export `.ics`, inscription newsletter (simulée) |
| Entreprises & groupes | `entreprises.html` | 5 formats, prestations sur mesure, étapes, emplacements de références, formulaire de devis validé, FAQ |
| 404 | `404.html` | Page d’erreur dans le ton de la marque |

## Structure

```
.
├── index.html, carte.html, evenements.html, entreprises.html, 404.html
├── assets/
│   ├── css/styles.css      # Une feuille unique, mobile-first, tokens en tête de fichier
│   ├── js/data.js          # Données de démo (carte, événements) — préfigure les champs ACF
│   ├── js/main.js          # Interactions (Vanilla JS, script classique, sans build)
│   └── img/favicon.svg
├── docs/
│   ├── analyse-et-plan.md            # Analyse, choix créatifs et techniques
│   ├── fonctionnalites-simulees.md   # Ce qui est simulé et ce qui fonctionne vraiment
│   ├── contenus-a-valider.md         # Checklist à remplir avec les gérants
│   └── migration-wordpress-acf.md    # Recommandations pour la suite
├── netlify.toml, robots.txt, .nojekyll
```

## Lancer en local

Aucune installation : **ouvrez `index.html` dans un navigateur** (double-clic). Tout fonctionne en `file://` (pas de module ES ni de `fetch`).

Pour un rendu identique à la mise en ligne, un petit serveur suffit :

```bash
python3 -m http.server 8080      # puis http://localhost:8080
# ou
npx serve .
```

Une connexion internet est nécessaire pour les polices (Google Fonts) et les photos (Unsplash). Hors ligne, des polices système prennent le relais et les blocs photo gardent leur couleur de fond.

## Déployer

**Netlify** — glisser-déposer le dossier sur app.netlify.com/drop, ou connecter le dépôt : `netlify.toml` indique qu’il n’y a pas de build (`publish = "."`), ajoute des en-têtes (dont `X-Robots-Tag: noindex`) et `404.html` est servi automatiquement.

**GitHub Pages** — *Settings → Pages → Deploy from a branch*, branche voulue, dossier `/ (root)`. Le fichier `.nojekyll` désactive Jekyll. Les liens sont relatifs, donc le site fonctionne aussi sous `https://<compte>.github.io/<depot>/`. Note : la page 404 n’utilise que des chemins relatifs ; elle s’affiche correctement pour les URL d’un seul niveau.

## Choix techniques

- **HTML sémantique + CSS moderne + JavaScript Vanilla**, aucune dépendance ni étape de build : simple à présenter, à héberger et à reprendre dans un thème WordPress.
- **Plusieurs pages statiques** plutôt qu’une SPA : URL partageables, meilleur SEO, navigation native.
- **Données séparées** dans `assets/js/data.js` : la structure correspond aux futurs champs ACF.
- **Images** : Unsplash via son CDN (`auto=format` → AVIF/WebP), `srcset`/`sizes`, `loading="lazy"`, dimensions déclarées (pas de décalage de mise en page). Hero en `fetchpriority="high"`.
- **Accessibilité** : lien d’évitement, navigation au clavier (onglets ARIA avec flèches, piège de focus du menu mobile, `Échap`), `dialog` natif, `aria-live` pour les résultats et messages, erreurs de formulaire reliées aux champs + récapitulatif cliquable, contrastes AA (déclinaisons `--coral-deep`, `--ink-soft`), cibles tactiles ≥ 44 px.
- **Mouvement** : animations (révélation au scroll, bandeau défilant, tampon rotatif, tracé du soulignement) désactivées avec `prefers-reduced-motion: reduce`. Sans JavaScript, tout le contenu reste visible.
- **SEO de base** : `title`/`description` par page, Open Graph, `lang="fr"`, hiérarchie de titres, JSON-LD `Restaurant` minimal (uniquement des données sûres : nom, Anglet, 64600).

## Vérifications effectuées

Testé avec Chromium headless (Playwright) en 390 px (mobile) et 1440 px (bureau) : aucune erreur JavaScript, aucun défilement horizontal, aucun lien interne cassé (vérification automatique des fichiers et ancres). Parcours testés : menu mobile, onglets de la carte, filtres et recherche, état vide, filtres de l’agenda, fiche événement, réservation simulée, formulaire de devis (erreurs, chargement, confirmation), pré-sélection du format par URL.

Limite : le site existant (lacanaillerie-anglet.fr) et les photos Unsplash n’étaient pas accessibles depuis l’environnement de développement. Les photos n’ont donc pas pu être vérifiées visuellement : à contrôler à l’ouverture dans un navigateur.

## Livrables complémentaires

- [Analyse et plan](docs/analyse-et-plan.md)
- [Fonctionnalités simulées](docs/fonctionnalites-simulees.md)
- [Contenus à faire valider](docs/contenus-a-valider.md)
- [Passage à WordPress + ACF](docs/migration-wordpress-acf.md)
