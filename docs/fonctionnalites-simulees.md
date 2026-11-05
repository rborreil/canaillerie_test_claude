# Fonctionnalités : simulées ou réelles

Chaque élément simulé est signalé dans l’interface (étiquette « Démo », « Simulation », « Exemple » ou « Envoi simulé ») et listé dans la fenêtre « Ce qui est simulé », accessible depuis le bandeau du haut et le pied de page.

## Simulé, rien n’est envoyé ni enregistré

| Élément | Où | Comportement dans le prototype | En production |
|---|---|---|---|
| Réservation de table | Accueil `#reservation`, boutons « Réserver » | Choix de la date, du nombre de couverts et du service, faux chargement, puis message « Démo » | Lien ou widget de l’outil utilisé par l’établissement |
| Demande de devis | `entreprises.html#devis` | **Validation réelle**, faux envoi (≈1,5 s), récapitulatif, « Aucun envoi effectué » | Envoi à l’équipe + accusé de réception, anti-spam, stockage conforme au RGPD |
| Newsletter | `evenements.html` | Message de démo | Outil d’e-mailing avec double opt-in |
| « Réserver pour ce soir-là » | Fiche événement | Message de démo | Réservation pré-remplie à la date |
| Instagram / Facebook | Infos pratiques | Message de démo (adresses des comptes inconnues) | Liens vers les vrais comptes |
| Mentions légales | Pied de page | Message de démo | Pages légales rédigées |

## Données fictives

- **Carte** : 20 plats, descriptions, prix et mentions (végétarien, maison, à partager).
- **Événements** : 6 formats d’exemple. Les dates sont **recalculées par rapport au jour de consultation** pour que l’agenda ne paraisse jamais périmé. Aucun événement n’est réellement programmé.
- **Infos pratiques** : seuls le quartier et la commune apparaissent ; adresse exacte, horaires et contacts sont marqués « à confirmer ».
- **Photos** : banque d’images Unsplash, pas de photos du lieu.
- **Plan** : illustration stylisée, pas à l’échelle.

## Fonctionnel

- Navigation, menu mobile (clavier, `Échap`, verrouillage du défilement).
- Onglets de la carte du moment, filtres, recherche sans accents, compteur de résultats et état vide de la carte complète.
- Filtres de l’agenda, fiches événement en fenêtre modale.
- **« Ajouter à mon agenda »** : génère un vrai fichier `.ics`, dont le titre commence par `[EXEMPLE]`.
- Validation du formulaire de devis : champs obligatoires, format de l’e-mail, nombre de personnes, date future, consentement, récapitulatif d’erreurs avec liens, état de chargement, confirmation.
- Pré-sélection du format de devis par l’URL (`entreprises.html?format=afterwork#devis`).
- Lien « Itinéraire » (recherche Google Maps « La Canaillerie Anglet »).
