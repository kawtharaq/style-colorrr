export const EYES = [
  { label: 'Noir',         hex: '#1A1410' },
  { label: 'Marron foncé', hex: '#4A2C17' },
  { label: 'Marron clair', hex: '#7B4A1E' },
  { label: 'Noisette',     hex: '#9B6B3A' },
  { label: 'Vert',         hex: '#4A7C59' },
  { label: 'Bleu',         hex: '#3A6B9B' },
  { label: 'Gris',         hex: '#7A8B9A' },
];

export const SKINS = [
  { label: 'Très clair',  hex: '#FDEBD9' },
  { label: 'Clair',       hex: '#F5CCA0' },
  { label: 'Beige doré',  hex: '#E8A87C' },
  { label: 'Olivâtre',    hex: '#C68642' },
  { label: 'Brun moyen',  hex: '#A0522D' },
  { label: 'Brun foncé',  hex: '#6B3A2A' },
  { label: 'Très foncé',  hex: '#3C1F0F' },
];

export const BODIES = {
  sablier: {
    icon: '⌛', name: 'Sablier', desc: 'Proportions équilibrées, taille marquée',
    tips: ['Robes ajustées', 'Ceintures pour marquer la taille', 'Toutes les coupes'],
    accent: ['#C9A0DC', '#7A6252'],
  },
  pomme: {
    icon: '🍎', name: 'Pomme', desc: 'Taille moins marquée, haut du corps plus large',
    tips: ['Hauts fluides', 'Coupes droites', 'Évitez ceintures serrées'],
    accent: ['#8FA88A', '#5F7A60'],
  },
  poire: {
    icon: '🍐', name: 'Poire', desc: 'Hanches plus larges que les épaules',
    tips: ['Hauts structurés & colorés', 'Bas foncés', 'Jupes trapèze'],
    accent: ['#7BA7BC', '#3A7A9B'],
  },
  rectangle: {
    icon: '▬', name: 'Rectangle', desc: 'Épaules, taille et hanches similaires',
    tips: ['Peplum & volants', 'Layering créatif', 'Accessoires marquants'],
    accent: ['#F2A65A', '#B07030'],
  },
  triangle_inv: {
    icon: '▽', name: 'Triangle inversé', desc: 'Épaules plus larges que les hanches',
    tips: ['Pantalons wide-leg', 'Jupes midi amples', 'Bas volumisés'],
    accent: ['#D4897A', '#A05040'],
  },
};

export const WARDROBE = {
  sablier: [
    { emoji: '👗', name: 'Robe portefeuille',     desc: 'Met en valeur la taille naturellement',  occ: 'casual' },
    { emoji: '👖', name: 'Taille haute + crop top', desc: 'Souligne les courbes',                 occ: 'casual' },
    { emoji: '💼', name: 'Tailleur ajusté',        desc: 'Veste cintrée + pantalon droit',         occ: 'bureau' },
    { emoji: '👠', name: 'Robe fourreau',          desc: 'Silhouette élégante pour soirée',        occ: 'soiree' },
    { emoji: '🧘', name: 'Legging taille haute',   desc: 'Confort et maintien optimal',            occ: 'sport'  },
    { emoji: '👜', name: 'Ceinture large',         desc: 'Accentue la taille, accessoire clé',     occ: 'casual' },
  ],
  pomme: [
    { emoji: '👚', name: 'Tunique fluide',         desc: 'Tombe bien, couvre les zones sensibles', occ: 'casual' },
    { emoji: '🧥', name: 'Veste structurée',       desc: "Crée de l'allure",                       occ: 'bureau' },
    { emoji: '👗', name: 'Robe empire',            desc: 'Coupe qui flatte depuis la poitrine',     occ: 'soiree' },
    { emoji: '🧘', name: 'Top sport long',         desc: 'Couvre le ventre pendant le sport',      occ: 'sport'  },
    { emoji: '👜', name: 'Sac structuré',          desc: "Attire l'œil vers le haut",              occ: 'casual' },
    { emoji: '🧣', name: 'Foulard coloré',         desc: 'Détourne vers le visage',                occ: 'bureau' },
  ],
  poire: [
    { emoji: '👕', name: 'Haut imprimé bold',      desc: "Attire l'œil vers le haut",              occ: 'casual' },
    { emoji: '👖', name: 'Pantalon foncé droit',   desc: 'Allonge et équilibre',                   occ: 'bureau' },
    { emoji: '👗', name: 'Robe trapèze',           desc: 'Effleure les hanches',                   occ: 'soiree' },
    { emoji: '🧘', name: 'Short ample + top coloré', desc: 'Équilibre les proportions',            occ: 'sport'  },
    { emoji: '🧥', name: 'Blazer coloré',          desc: 'Volumise les épaules',                   occ: 'bureau' },
    { emoji: '📿', name: 'Collier statement',      desc: 'Focus sur le buste',                     occ: 'soiree' },
  ],
  rectangle: [
    { emoji: '👗', name: 'Robe à volants',         desc: 'Crée des courbes et du mouvement',       occ: 'casual' },
    { emoji: '👚', name: 'Top peplum',             desc: 'Simule une taille marquée',              occ: 'bureau' },
    { emoji: '🥻', name: 'Jupe midi évasée',       desc: 'Ajoute du volume aux hanches',           occ: 'soiree' },
    { emoji: '🧘', name: 'Ensemble color block',   desc: 'Crée des illusions de courbes',          occ: 'sport'  },
    { emoji: '🧥', name: 'Manteau oversize',       desc: 'Silhouette moderne',                     occ: 'casual' },
    { emoji: '🎀', name: 'Ceinture bow',           desc: 'Marque la taille instantanément',        occ: 'soiree' },
  ],
  triangle_inv: [
    { emoji: '👖', name: 'Pantalon wide-leg',      desc: 'Équilibre les épaules larges',           occ: 'casual' },
    { emoji: '👗', name: 'Jupe midi ample',        desc: 'Volume en bas pour équilibrer',          occ: 'soiree' },
    { emoji: '👚', name: 'Haut simple foncé',      desc: 'Minimise visuellement les épaules',      occ: 'bureau' },
    { emoji: '🧘', name: 'Bas coloré + top sobre', desc: "L'œil va vers le bas",                  occ: 'sport'  },
    { emoji: '🧥', name: 'Veste sans épaules renforcées', desc: "Évite d'accentuer la carrure",   occ: 'bureau' },
    { emoji: '👟', name: 'Sneakers chunky',        desc: 'Ajoute du volume au bas',                occ: 'casual' },
  ],
};
