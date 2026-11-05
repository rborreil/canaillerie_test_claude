# Analyse et plan

## 1. Point de départ

**Site existant (lacanaillerie-anglet.fr)** — il n’a pas pu être consulté depuis l’environnement de travail (le nom de domaine ne se résolvait pas). **Aucune information n’en a donc été reprise.** Avant la présentation, il faut le parcourir et compléter la section « Éléments authentiques » ci-dessous.

**Matériaux fournis**
- Une première maquette HTML (une page, palette crème / rouge / marine, sections Accueil + Entreprises, formulaire simulé).
- Une planche de direction artistique : titres condensés italiques, soulignés au pinceau, bords déchirés, soleil et vague, tampon, slogan manuscrit, logos clients.

**Ce qui a été gardé de ces supports**
- Le ton et les formules d’accroche : « Bien manger. Bien trinquer. Recommencer. », « À table, les Canailles ! », « On vous garde une chaise ! », « La vie est plus belle en canaille ». *Leur origine (site réel ou maquette) est à confirmer.*
- Les grands blocs : carte, fiestas, grandes tablées, réservation, entreprises.
- La transparence : bandeau « prototype », formulaires non connectés.

**Ce qui a été corrigé**
- Les logos clients de la planche (grandes marques) **ne sont pas repris** : on ne peut pas présenter de références non vérifiées. Ils sont remplacés par des emplacements « à valider ».
- Aucune capacité d’accueil (ex. « jusqu’à 80 pers. ») n’est affichée.
- La première maquette faisait tenir deux « pages » dans un seul fichier piloté par le hash : remplacé par de vraies pages (SEO, partage, bouton retour).

## 2. Éléments authentiques à confirmer et opportunités

| À conserver / vérifier | Opportunité |
|---|---|
| Nom, logo et couleurs actuels | Une identité affirmée : « Canaille Rétro » |
| Situation : Chambre d’Amour, Anglet, près de l’océan | En faire un marqueur visuel (soleil, phare, vagues) |
| Outil de réservation actuel | Un module de réservation présent sur chaque page |
| Carte réelle et saisonnalité | Une carte filtrable, lisible sur mobile, facile à mettre à jour |
| Événements réellement organisés | Un agenda vivant qui donne une raison de revenir |
| Offre groupes / privatisations | Une page dédiée avec un parcours de devis qualifiant |

## 3. Direction artistique « Canaille Rétro »

- **Palette** : corail `#E65A36`, crème `#F4E6C8`, bleu Atlantique `#184A78`, jaune solaire `#F4B942`, charbon `#242323`. Deux déclinaisons ont été ajoutées pour les contrastes AA : `#B23A1A` (corail texte) et `#574E45` (texte secondaire).
- **Typographies** : *Barlow Condensed* (900 italique) pour les titres affiche, *DM Sans* pour la lecture, *Caveat* en touches manuscrites. Trois familles, poids limités.
- **Signes graphiques** : contours charbon épais et ombres décalées (esprit sérigraphie / affiche des années 70), bords de papier déchiré, grain léger, tampon rotatif, tickets d’événement, polaroids scotchés, bandeau défilant.
- **Mouvement** : discret et réservé aux moments clés ; entièrement coupé si l’utilisateur le demande.

## 4. Plan technique

1. Tokens, base CSS et composants (boutons, puces, cartes, tickets, formulaires).
2. Gabarit commun (en-tête, navigation mobile, pied de page, fenêtre « prototype »).
3. Pages : accueil → carte → événements → entreprises → 404.
4. Données de démonstration séparées (`data.js`) et interactions (`main.js`).
5. Tests : mobile et bureau, console, débordements, liens, parcours clés.
6. Documentation : README, simulations, contenus à valider, migration WordPress.
