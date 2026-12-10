# CLAUDE.md — Prototype « Canaille Rétro » (La Canaillerie)

Prototype web statique réalisé pour une **proposition commerciale** à La Canaillerie, restaurant d'Anglet (Chambre d'Amour). Ce n'est pas un site de production : aucun service réel n'est connecté. Tout le contexte est dans `README.md` et `docs/`.

Langue de travail : **français** (code commenté en français, textes du site en français, `lang="fr"`).

## Règles non négociables

- **Honnêteté** : ne jamais inventer d'informations présentées comme réelles (adresse, horaires, prix, plats, clients, capacité d'accueil, témoignages, logos de références). Tout ce qui n'est pas validé par les gérants reste marqué « à confirmer », « Démo », « Exemple » ou « Simulation ».
- **Toute nouvelle fonctionnalité simulée** doit être signalée dans l'interface (attribut `data-demo` ou étiquette visible) **et** ajoutée à `docs/fonctionnalites-simulees.md`.
- **Prototype non indexé** : garder `noindex` dans chaque page, `robots.txt` bloquant et l'en-tête `X-Robots-Tag` de `netlify.toml`.
- Un contenu à faire valider par les gérants va dans `docs/contenus-a-valider.md`.

## Contraintes techniques

- **Aucune dépendance, aucun build** : HTML sémantique, une seule feuille `assets/css/styles.css`, JavaScript Vanilla.
- **Doit fonctionner en `file://`** (ouverture par double-clic) : pas de module ES (`import`/`export`), pas de `fetch`. `main.js` est un script classique ; les données passent par `window.CANAILLE_DATA`.
- **Plusieurs pages statiques** (`index.html`, `carte.html`, `evenements.html`, `entreprises.html`, `404.html`), pas de SPA. Le gabarit (en-tête, pied de page, fenêtre « prototype ») est dupliqué dans chaque page : une modification commune se reporte partout.
- **Liens relatifs uniquement** (le site doit marcher sous `https://<compte>.github.io/<depot>/`).
- **Données de démo** dans `assets/js/data.js` : sa structure préfigure les champs ACF décrits dans `docs/migration-wordpress-acf.md`. Si un champ change, mettre ce document à jour.
- `main.js` : chaque module s'active selon la présence de ses éléments dans la page ; garder ce principe (le JS sera repris dans un thème WordPress).
- **CSS** : mobile-first, tokens dans `:root` en tête de fichier, sommaire numéroté à respecter. Utiliser les tokens, pas de couleurs en dur.

## Direction artistique

Palette : corail `--coral`, crème `--cream`, bleu Atlantique `--atlantic`, jaune `--sun`, charbon `--charcoal`. Pour du texte, utiliser les déclinaisons accessibles `--coral-deep` et `--ink-soft` (contrastes AA). Typographies : Barlow Condensed (titres), DM Sans (texte), Caveat (touches manuscrites). Détail dans `docs/analyse-et-plan.md`.

## Accessibilité (à préserver à chaque modification)

Lien d'évitement, navigation clavier complète (onglets ARIA avec flèches, `Échap`, piège de focus du menu mobile), `<dialog>` natif, `aria-live` pour résultats et messages, erreurs de formulaire reliées aux champs, cibles tactiles ≥ 44 px, animations coupées avec `prefers-reduced-motion: reduce`, contenu visible sans JavaScript.

## Lancer et vérifier

```bash
python3 -m http.server 8080   # puis http://localhost:8080
```

Avant de livrer une modification, vérifier en 390 px et 1440 px : aucune erreur console, aucun défilement horizontal, aucun lien interne cassé, et les parcours touchés (menu mobile, onglets, filtres, fiche événement, formulaire de devis).

## Déploiement

Netlify (`publish = "."`, pas de commande de build) ou GitHub Pages (`.nojekyll`). Voir `README.md`.
