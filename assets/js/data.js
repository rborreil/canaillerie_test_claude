/* ==========================================================================
   DONNÉES DE DÉMONSTRATION — à remplacer par les contenus validés.
   Ce fichier préfigure les champs ACF (voir docs/migration-wordpress-acf.md).
   Aucun plat, prix, horaire ni événement ci-dessous n'est issu de la carte
   réelle de La Canaillerie : ils servent uniquement à tester l'interface.
   ========================================================================== */
window.CANAILLE_DATA = {
  /* ---------- LA CARTE ---------- */
  menu: {
    season: 'Carte automne-hiver',            // champ ACF : titre de saison
    categories: [
      { id: 'partager', label: 'À partager',  hand: 'pour picorer' },
      { id: 'entrees',  label: 'Entrées',     hand: 'pour commencer' },
      { id: 'plats',    label: 'Les plats',   hand: 'le cœur du repas' },
      { id: 'desserts', label: 'Douceurs',    hand: 'on a toujours une place' },
      { id: 'boire',    label: 'À trinquer',  hand: 'santé les Canailles' }
    ],
    // tags possibles : veg (végétarien), share (à partager), signature (maison)
    items: [
      { cat: 'partager', name: 'Croquetas maison',          desc: 'Béchamel crémeuse, jambon du pays, panure croustillante.',              price: 9,  tags: ['share', 'signature'] },
      { cat: 'partager', name: 'Planche canaille',          desc: 'Charcuteries et fromages du Sud-Ouest, condiments maison.',            price: 19, tags: ['share'] },
      { cat: 'partager', name: 'Chipirons à la plancha',    desc: 'Persillade, piment d’Espelette, citron grillé.',                        price: 14, tags: ['share'] },
      { cat: 'partager', name: 'Houmous de saison',         desc: 'Pois chiches, légumes rôtis, pain grillé.',                             price: 10, tags: ['share', 'veg'] },
      { cat: 'entrees',  name: 'Tataki de thon',            desc: 'Sésame torréfié, condiment agrumes, jeunes pousses.',                   price: 15, tags: [] },
      { cat: 'entrees',  name: 'Velouté du moment',         desc: 'Légumes du marché, crème montée, huile parfumée.',                      price: 9,  tags: ['veg'] },
      { cat: 'entrees',  name: 'Burrata & potimarron',      desc: 'Potimarron rôti, noisettes, pesto d’herbes.',                           price: 13, tags: ['veg'] },
      { cat: 'plats',    name: 'Poisson de la criée',       desc: 'Selon arrivage, beurre blanc, légumes de saison.',                     price: 26, tags: ['signature'] },
      { cat: 'plats',    name: 'Burger Canaille',           desc: 'Bœuf, fromage de brebis, oignons confits, frites maison.',             price: 21, tags: ['signature'] },
      { cat: 'plats',    name: 'Axoa de veau',              desc: 'Mijoté au piment doux, pommes grenaille.',                              price: 22, tags: [] },
      { cat: 'plats',    name: 'Risotto aux champignons',   desc: 'Champignons des bois, parmesan, roquette.',                            price: 20, tags: ['veg'] },
      { cat: 'plats',    name: 'Pièce du boucher',          desc: 'Grillée, sauce au poivre, frites maison.',                             price: 28, tags: [] },
      { cat: 'desserts', name: 'Gâteau basque',             desc: 'Crème pâtissière ou cerise noire, selon l’humeur du chef.',            price: 8,  tags: ['veg', 'signature'] },
      { cat: 'desserts', name: 'Mousse au chocolat',        desc: 'Chocolat noir, éclats de noisettes caramélisées.',                      price: 8,  tags: ['veg'] },
      { cat: 'desserts', name: 'Pavlova du moment',         desc: 'Meringue, crème légère, fruits de saison.',                            price: 9,  tags: ['veg'] },
      { cat: 'desserts', name: 'Café gourmand',             desc: 'Café et trois mignardises maison.',                                     price: 10, tags: ['veg'] },
      { cat: 'boire',    name: 'Spritz Canaille',           desc: 'Recette maison à découvrir au comptoir.',                               price: 9,  tags: ['signature'] },
      { cat: 'boire',    name: 'Cocktail sans alcool',      desc: 'Fruits pressés, sirop maison, bulles.',                                price: 7,  tags: [] },
      { cat: 'boire',    name: 'Verre de vin du Sud-Ouest', desc: 'Sélection blanc, rouge ou rosé, à voir avec l’équipe.',               price: 6,  tags: [] },
      { cat: 'boire',    name: 'Bière pression locale',     desc: 'Brasserie du coin, demi ou pinte.',                                    price: 5,  tags: [] }
    ]
  },

  /* ---------- LES FIESTAS ----------
     Les dates sont calculées par rapport à la date du jour (semaine + jour)
     pour que l'agenda de démonstration ne paraisse jamais périmé. */
  events: [
    { id: 'apero-sunset',   type: 'apero',   week: 0, weekday: 5, time: '18h30', title: 'Apéro sunset',       teaser: 'Le soleil se couche sur la Chambre d’Amour, on trinque.',          desc: 'Un format apéritif en fin de journée : planches à partager, cocktails maison et playlist qui monte doucement. Format, horaires et tarifs à définir avec l’équipe.', img: 'photo-1514362545857-3bc16c4c7d1b' },
    { id: 'soiree-vinyles', type: 'musique', week: 1, weekday: 6, time: '20h00', title: 'Soirée vinyles',     teaser: 'Un DJ, des bacs de vinyles, et ça danse entre les tables.',        desc: 'Une soirée musicale autour d’une sélection vinyles. Artistes, programmation et modalités réelles à confirmer.',                                          img: 'photo-1492684223066-81342ee5ff30' },
    { id: 'grande-tablee',  type: 'table',   week: 2, weekday: 4, time: '19h30', title: 'La grande tablée',   teaser: 'Une seule longue table, un menu unique, des voisins qui deviennent potes.', desc: 'Un dîner convivial en tablée partagée avec un menu unique. Nombre de couverts et prix à définir.',                                                 img: 'photo-1528605248644-14dd04022da1' },
    { id: 'match-rugby',    type: 'sport',   week: 2, weekday: 6, time: '21h00', title: 'Soir de match',      teaser: 'Grand écran, ambiance basque et assiettes à partager.',          desc: 'Retransmission d’un match sur écran avec une carte spéciale à partager. Programmation et faisabilité technique à valider.',                               img: 'photo-1504674900247-0877df9cc836' },
    { id: 'concert-live',   type: 'musique', week: 3, weekday: 5, time: '20h30', title: 'Concert acoustique', teaser: 'Guitare, voix et lumière douce pour finir la semaine.',            desc: 'Un concert acoustique en terrasse ou en salle selon la météo. Artiste et conditions à définir.',                                                       img: 'photo-1511795409834-ef04bbd61622' },
    { id: 'brunch',         type: 'table',   week: 4, weekday: 0, time: '11h30', title: 'Brunch des Canailles', teaser: 'Sucré, salé et grasse matinée assumée.',                          desc: 'Un brunch dominical ponctuel. Formule et tarif à construire avec la cuisine.',                                                                          img: 'photo-1504754524776-8f4f37790ca0' }
  ],
  eventTypes: [
    { id: 'all',     label: 'Tout' },
    { id: 'apero',   label: 'Apéros' },
    { id: 'musique', label: 'Musique' },
    { id: 'table',   label: 'Tablées' },
    { id: 'sport',   label: 'Sport' }
  ]
};
