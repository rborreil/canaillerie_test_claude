# Recommandations : passage à WordPress + ACF

Objectif : que l’équipe puisse mettre à jour la carte, l’agenda et les infos **sans toucher au design**.

## 1. Thème

- **Thème sur mesure léger** (ou thème enfant d’une base minimale comme Underscores), pas de constructeur de pages lourd : le design « Canaille Rétro » est déjà codé ici.
- Reprendre `assets/css/styles.css` tel quel (tokens CSS en tête) et `main.js` presque tel quel : les modules s’activent selon la présence des éléments, et les données passeront de `data.js` à `wp_localize_script()` ou à du HTML rendu côté serveur.
- Découper le gabarit : `header.php`, `footer.php`, puis `template-parts/` (hero, tuiles, ticket, plat, formulaire).
- Rendre la carte et l’agenda **en PHP** (HTML côté serveur, meilleur SEO) ; garder le JavaScript pour le filtrage.

## 2. Modèle de contenu (ACF Pro)

| Contenu | Type | Champs ACF |
|---|---|---|
| **Plats** | CPT `plat` + taxonomie `categorie_carte` | `prix` (nombre), `description` (texte), `mentions` (cases : végétarien, maison, à partager), `allergenes` (cases), `ordre`, `actif` (vrai/faux) |
| **Saison de carte** | Page d’options « La carte » | `titre_saison`, `mention_prix`, `pdf_carte` (fichier, facultatif) |
| **Événements** | CPT `evenement` + taxonomie `type_evenement` | `date`, `heure_debut`, `heure_fin`, `accroche`, `description` (WYSIWYG), `image`, `tarif`, `reservation_requise` (vrai/faux), `lien_reservation` |
| **Formats entreprises** | Répéteur sur la page Entreprises | `titre`, `texte`, `icone`, `cle_format` (pré-sélection du devis) |
| **Références** | Répéteur | `logo`, `nom`, `temoignage`, `accord_obtenu` (vrai/faux, filtre d’affichage) |
| **Infos pratiques** | Page d’options globale | `adresse`, `coordonnees_gps`, `telephone`, `email`, `email_groupes`, répéteur `horaires` (jour, midi, soir), `fermeture_exceptionnelle`, `reseaux` (répéteur) |
| **Accueil** | Champs de page | `hero_titre` (3 lignes), `hero_image`/`hero_video`, `hero_texte`, `bandeau_mots` (répéteur), `slogan` |

Conseils :
- Masquer automatiquement les événements passés (`meta_query` sur la date) et trier par date.
- Pour les plats, prévoir la **duplication** de saison en saison (case `actif` plutôt que suppression).
- Contrôler les rôles : un rôle « Équipe » limité à la carte, l’agenda et les horaires.

## 3. Fonctionnalités à brancher

- **Réservation** : widget ou lien profond de l’outil actuel ; ne pas reconstruire un moteur de réservation.
- **Devis** : Gravity Forms ou Contact Form 7 + Flamingo (ou formulaire maison avec `wp_mail`), protection anti-spam (Turnstile ou hCaptcha), e-mail de confirmation, conservation limitée des données. Reprendre les messages d’erreur et les états du prototype.
- **Newsletter** : connecteur de l’outil d’e-mailing choisi, double opt-in.
- **Agenda** : ajouter le balisage `schema.org/Event` et conserver l’export `.ics`.

## 4. SEO et performance

- Retirer `noindex` (balises meta, `X-Robots-Tag`, `robots.txt`) au lancement.
- Yoast ou Rank Math, et données structurées `Restaurant` complètes (adresse, horaires, `servesCuisine`, `acceptsReservations`, `menu`).
- Images : tailles WordPress personnalisées, WebP/AVIF, `srcset` natif, lazy-load ; héberger les polices en local.
- Cache de page et CDN ; viser un LCP sous 2,5 s sur mobile.
- Redirections 301 depuis les anciennes URL du site actuel.

## 5. Étapes proposées

1. Validation de la DA et des contenus (checklist `contenus-a-valider.md`).
2. Shooting photo.
3. Intégration du thème et des champs ACF (environnement de recette).
4. Saisie des contenus par l’équipe, avec une courte formation.
5. Recette : accessibilité, mobile, formulaires, performances.
6. Mise en ligne et redirections, puis suivi des statistiques.
