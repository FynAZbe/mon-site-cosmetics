/* ============================================================================
   PRODUITS — La gamme complète [NOM_MARQUE] (données fictives).
   ~18 produits répartis dans les catégories. Noms & descriptions originaux.
   Les prix, notes et avis sont fictifs. Pour brancher un vrai catalogue plus
   tard, remplace ce tableau par un appel API/CMS conservant la même forme
   (voir types.ts).
   ============================================================================ */

import type { Product, QuantityOffer, Review, UsageStep } from './types';

/* --- Fabriques d'offres par quantité -------------------------------------
   Génère les paliers 1 / 2 / 3 articles avec remises croissantes (0/10/15%). */
function qtyOffers(): QuantityOffer[] {
  return [
    { qty: 1, label: '1 article', discountPct: 0 },
    { qty: 2, label: 'Lot de 2', discountPct: 10, highlight: 'Le plus choisi' },
    { qty: 3, label: 'Lot de 3', discountPct: 15, highlight: 'Meilleur prix' },
  ];
}

/* --- Étapes d'utilisation réutilisables ---------------------------------- */
const usageSpray: UsageStep[] = [
  { title: 'Préparez la peau', text: "Nettoyez et exfoliez la peau. Appliquez sur une peau sèche, propre et sans crème." },
  { title: 'Vaporisez', text: 'Pulvérisez à 20-30 cm en mouvements fluides et réguliers pour un voile homogène.' },
  { title: 'Laissez poser', text: 'Patientez 6 heures sans contact avec l\'eau pour que le hâle se développe.' },
  { title: 'Entretenez', text: 'Renouvelez tous les 3 à 4 jours et hydratez quotidiennement pour prolonger l\'éclat.' },
];

const usageMousse: UsageStep[] = [
  { title: 'Exfoliez', text: 'La veille, gommez la peau en insistant sur genoux, coudes et chevilles.' },
  { title: 'Enfilez le gant', text: 'Déposez une noisette de mousse sur le gant applicateur fourni ou à part.' },
  { title: 'Appliquez', text: 'Étalez en mouvements circulaires, section par section, sans surcharger les zones sèches.' },
  { title: 'Révélez', text: 'Le hâle apparaît en 4 à 8 heures. Rincez à l\'eau claire et hydratez.' },
];

const usageMist: UsageStep[] = [
  { title: 'Vaporisez à distance', text: 'Pulvérisez à 20 cm sur la peau, la nuque et les pointes de cheveux.' },
  { title: 'Superposez', text: 'Associez à la crème corps de la même senteur pour une tenue renforcée.' },
  { title: 'Ravivez', text: 'Réappliquez dans la journée selon l\'envie, le sillage est volontairement délicat.' },
];

/* --- Pools d'avis (piochés pour donner de la variété) --------------------- */
const reviewPool: Review[] = [
  { author: 'Camille R.', city: 'Lyon', rating: 5, title: 'Effet bonne mine immédiat', text: "Résultat ultra naturel, aucune trace et une odeur délicieuse. Je ne peux plus m'en passer.", date: '12 juin 2026' },
  { author: 'Inès B.', city: 'Bordeaux', rating: 5, title: 'Mon teint préféré', text: 'Un hâle doré très crédible même sur ma peau claire. La texture ne colle pas du tout.', date: '3 juin 2026' },
  { author: 'Sarah M.', city: 'Lille', rating: 4, title: 'Très satisfaite', text: 'Application facile avec le gant. J\'aurais aimé un hâle un peu plus intense mais rien à redire.', date: '28 mai 2026' },
  { author: 'Léa T.', city: 'Nantes', rating: 5, title: 'Senteur addictive', text: 'Le parfum tient toute la journée et fait tourner les têtes. Coup de cœur absolu.', date: '19 mai 2026' },
  { author: 'Manon D.', city: 'Toulouse', rating: 5, title: 'Bluffant', text: 'On me demande sans arrêt si je reviens de vacances. Fondu parfait, zéro démarcation.', date: '9 mai 2026' },
  { author: 'Chloé V.', city: 'Paris', rating: 4, title: 'Belle découverte', text: 'Formule agréable et résultat lumineux. Livraison rapide, packaging soigné.', date: '30 avril 2026' },
];

/** Renvoie n avis du pool, en décalant le point de départ pour varier. */
const pickReviews = (offset: number, n = 4): Review[] =>
  Array.from({ length: n }, (_, i) => reviewPool[(offset + i) % reviewPool.length]);

/* --- FAQ génériques réutilisables ----------------------------------------- */
const faqTan = [
  { q: "Au bout de combien de temps le hâle apparaît-il ?", a: "Le teint se développe progressivement en 4 à 8 heures. Pour un résultat plus intense, laissez poser toute une nuit avant de rincer." },
  { q: "Le produit convient-il à toutes les carnations ?", a: "Oui. La formule s'adapte à la peau et se fond naturellement. Un test dans le pli du coude est recommandé avant la première utilisation." },
  { q: "Peut-on l'appliquer sur le maquillage ?", a: "Non, la peau doit être propre, sèche et démaquillée pour une pose homogène et sans traces." },
  { q: "L'autobronzant tache-t-il les vêtements ?", a: "Le voile n'est pas gras ; attendez qu'il soit sec avant de vous habiller. Il se rince ensuite à l'eau claire." },
  { q: "Comment prolonger la tenue du hâle ?", a: "Hydratez votre peau chaque jour et espacez les gommages. Une nouvelle application tous les 3 à 4 jours entretient l'éclat." },
];

const faqMist = [
  { q: "La brume convient-elle aux peaux sensibles ?", a: "Oui, nos brumes sont sans alcool desséchant. Réalisez un test cutané si vous êtes sujette aux réactions." },
  { q: "Peut-on la vaporiser sur les cheveux ?", a: "Absolument, la formule est pensée pour la peau et les longueurs. Évitez simplement les racines." },
  { q: "Combien de temps tient le parfum ?", a: "Le sillage est volontairement délicat et dure plusieurs heures. Associez la crème corps assortie pour le prolonger." },
];

/* Trois actifs signature réutilisés pour les autobronzants. */
const activesTan = [
  { name: 'DHA d\'origine naturelle', benefit: 'Développe un hâle progressif et sans UV, issu de la betterave.', icon: 'wb_sunny' },
  { name: 'Acide hyaluronique', benefit: "Hydrate en profondeur pour un teint repulpé et lumineux.", icon: 'water_drop' },
  { name: 'Glycérine végétale', benefit: 'Adoucit la peau et prolonge la tenue de la couleur.', icon: 'spa' },
];

const activesCare = [
  { name: 'Beurre de karité', benefit: 'Nourrit intensément et laisse la peau veloutée.', icon: 'spa' },
  { name: 'Huile de coco', benefit: 'Assouplit et fait briller la peau d\'un éclat sain.', icon: 'eco' },
  { name: 'Vitamine E', benefit: 'Antioxydante, elle protège et préserve la souplesse.', icon: 'shield' },
];

/* ============================================================================
   LA GAMME
   ============================================================================ */
export const PRODUCTS: Product[] = [
  /* ---------------------------- BRONZAGE ---------------------------------- */
  {
    slug: 'brume-solaire-eclat',
    name: 'Brume Solaire Éclat',
    category: 'bronzage', subcategory: 'Brume autobronzante visage',
    price: 27.9, oldPrice: 32.9,
    rating: 4.9, reviewsCount: 842,
    badges: ['bestseller', 'clean'],
    tint: ['#F2E4CC', '#E8934A'], emoji: '✨', galleryCount: 6,
    benefits: ['Effet bonne mine', 'Résultat naturel', 'Ne colle pas'],
    shortDescription:
      "Notre brume autobronzante visage enrichie en acide hyaluronique révèle un teint hâlé et lumineux en quelques heures, sans traces ni odeur.",
    specs: {
      concerns: 'Teint pâle, peau terne, mine fatiguée',
      texture: 'Brume ultra-légère, sèche instantanément',
      duration: '≈ 3 mois (100 ml)',
      advice: 'Sur peau propre et sèche. Rincer au bout de 6 h.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesTan,
    faq: faqTan, reviews: pickReviews(0), showBeforeAfter: true,
  },
  {
    slug: 'mousse-halee-medium',
    name: 'Mousse Hâlée Medium',
    category: 'bronzage', subcategory: 'Mousse autobronzante corps',
    price: 29.9, rating: 4.8, reviewsCount: 611,
    badges: ['bestseller'],
    tint: ['#F2D5C0', '#C9974A'], emoji: '🌤️', galleryCount: 6,
    benefits: ['Hâle medium', 'Séchage express', 'Fondu parfait'],
    shortDescription:
      "Une mousse aérienne à teinte guide medium pour un bronzage doré, uniforme et modulable, sans démarcation.",
    specs: {
      concerns: 'Envie de couleur sur-mesure, zones sèches',
      texture: 'Mousse fondante, teinte guide colorée',
      duration: '≈ 4 mois (200 ml)',
      advice: 'Appliquer au gant, section par section.',
    },
    quantityOffers: qtyOffers(), usage: usageMousse, actives: activesTan,
    faq: faqTan, reviews: pickReviews(1), showBeforeAfter: true,
  },
  {
    slug: 'mousse-halee-intense',
    name: 'Mousse Hâlée Intense',
    category: 'bronzage', subcategory: 'Mousse autobronzante corps',
    price: 29.9, rating: 4.8, reviewsCount: 489,
    badges: ['new'],
    tint: ['#E8B98A', '#8B5E3C'], emoji: '🌅', galleryCount: 6,
    benefits: ['Hâle dark', 'Longue tenue', 'Effet retour de plage'],
    shortDescription:
      "La version intense de notre mousse culte : un bronzage profond façon peau caramel, pour les carnations qui aiment la couleur.",
    specs: {
      concerns: 'Recherche d\'un hâle profond et durable',
      texture: 'Mousse fondante, teinte guide foncée',
      duration: '≈ 4 mois (200 ml)',
      advice: 'Étaler finement, éviter la surcharge sur genoux/coudes.',
    },
    quantityOffers: qtyOffers(), usage: usageMousse, actives: activesTan,
    faq: faqTan, reviews: pickReviews(2), showBeforeAfter: true,
  },
  {
    slug: 'gouttes-de-soleil',
    name: 'Gouttes de Soleil',
    category: 'bronzage', subcategory: 'Sérum autobronzant à doser',
    price: 24.9, rating: 4.7, reviewsCount: 358,
    badges: ['clean'],
    tint: ['#F2E4CC', '#C9974A'], emoji: '💧', galleryCount: 5,
    benefits: ['Intensité modulable', 'À mélanger', 'Visage & corps'],
    shortDescription:
      "Un concentré autobronzant à doser goutte à goutte dans votre crème habituelle : vous choisissez l'intensité, jour après jour.",
    specs: {
      concerns: 'Contrôle total de l\'intensité du hâle',
      texture: 'Sérum concentré, quelques gouttes suffisent',
      duration: '≈ 3 mois (30 ml)',
      advice: 'Mélanger 2 à 6 gouttes à votre soin, puis appliquer.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesTan,
    faq: faqTan, reviews: pickReviews(3), showBeforeAfter: true,
  },
  {
    slug: 'lait-hale-progressif',
    name: 'Lait Hâle Progressif',
    category: 'bronzage', subcategory: 'Lait hydratant autobronzant',
    price: 22.9, rating: 4.7, reviewsCount: 274,
    badges: [],
    tint: ['#FBEFE0', '#E8934A'], emoji: '🥛', galleryCount: 5,
    benefits: ['Hâle en douceur', 'Hydratation 24h', 'Sans risque de trace'],
    shortDescription:
      "Un lait hydratant qui installe la couleur en douceur, application après application. Le geste idéal pour débuter l'autobronzant sans stress.",
    specs: {
      concerns: 'Débuter l\'autobronzant, peau sèche',
      texture: 'Lait fondant, fini non gras',
      duration: '≈ 3 mois (200 ml)',
      advice: 'Appliquer comme une crème corps, une fois par jour.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesTan,
    faq: faqTan, reviews: pickReviews(4), showBeforeAfter: true,
  },
  {
    slug: 'huile-doree-corps',
    name: 'Huile Dorée Corps',
    category: 'bronzage', subcategory: 'Huile bronzante bêta-carotène',
    price: 26.9, oldPrice: 29.9, rating: 4.9, reviewsCount: 720,
    badges: ['bestseller', 'promo'],
    tint: ['#F5C77A', '#C9974A'], emoji: '🌞', galleryCount: 6,
    benefits: ['Éclat doré immédiat', 'Nutrition intense', 'Sillage solaire'],
    shortDescription:
      "Notre huile bronzante au bêta-carotène 5% sublime la peau d'un voile doré scintillant tout en la nourrissant. Le hit de l'été.",
    specs: {
      concerns: 'Peau terne, envie d\'un éclat immédiat',
      texture: 'Huile sèche, non collante, finition satinée',
      duration: '≈ 3 mois (100 ml)',
      advice: 'Appliquer sur peau sèche, seule ou après la douche.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesCare,
    faq: faqTan, reviews: pickReviews(2), showBeforeAfter: false,
  },

  /* ------------------------- GAMME CORPS ---------------------------------- */
  {
    slug: 'creme-corps-velours',
    name: 'Crème Corps Velours',
    category: 'corps', subcategory: 'Crème hydratante parfumée',
    price: 21.9, rating: 4.8, reviewsCount: 431,
    badges: ['clean'],
    tint: ['#F2D5C0', '#C9974A'], emoji: '🤍', galleryCount: 5,
    benefits: ['Hydratation 24h', 'Fini velouté', 'Senteur signature'],
    shortDescription:
      "Une crème fondante au karité qui nourrit intensément et enveloppe la peau de notre accord solaire signature.",
    specs: {
      concerns: 'Peau sèche, inconfort, envie de douceur',
      texture: 'Crème riche fondante, absorption rapide',
      duration: '≈ 2 mois (200 ml)',
      advice: 'Masser matin et/ou soir sur peau propre.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesCare,
    faq: faqMist, reviews: pickReviews(0), showBeforeAfter: false,
  },
  {
    slug: 'huile-seche-scintillante',
    name: 'Huile Sèche Scintillante',
    category: 'corps', subcategory: 'Huile sèche multi-usage',
    price: 24.9, rating: 4.9, reviewsCount: 388,
    badges: ['bestseller'],
    tint: ['#F5C77A', '#E8934A'], emoji: '⭐', galleryCount: 5,
    benefits: ['Éclat subtil', 'Corps & cheveux', 'Toucher soyeux'],
    shortDescription:
      "Une huile sèche irisée qui capte la lumière d'un fin voile nacré, sublime la peau et gaine les longueurs. Corps et cheveux.",
    specs: {
      concerns: 'Peau terne, envie de scintillement',
      texture: 'Huile sèche légère, micro-nacres dorées',
      duration: '≈ 3 mois (100 ml)',
      advice: 'Vaporiser à distance sur peau et pointes.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(3), showBeforeAfter: false,
  },
  {
    slug: 'deodorant-signature',
    name: 'Déodorant Signature',
    category: 'corps', subcategory: 'Déodorant parfumé sans sels d\'aluminium',
    price: 14.9, rating: 4.6, reviewsCount: 205,
    badges: ['clean'],
    tint: ['#C8D5BE', '#8B5E3C'], emoji: '🌿', galleryCount: 4,
    benefits: ['Fraîcheur longue durée', 'Sans aluminium', 'Senteur signature'],
    shortDescription:
      "Un déodorant clean sans sels d'aluminium qui assure fraîcheur et confort toute la journée, parfumé à notre accord signature.",
    specs: {
      concerns: 'Fraîcheur au quotidien, peau sensible',
      texture: 'Bille fluide, séchage rapide',
      duration: '≈ 3 mois (50 ml)',
      advice: 'Appliquer sur peau propre et sèche.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(5), showBeforeAfter: false,
  },

  /* ------------------------ BRUMES & PARFUMS ------------------------------ */
  {
    slug: 'brume-gourmande-vanille-coco',
    name: 'Brume Gourmande',
    category: 'brumes', subcategory: 'Brume parfumée', olfactory: 'sucré',
    price: 19.9, rating: 4.9, reviewsCount: 512,
    badges: ['bestseller'],
    tint: ['#F5DDC2', '#C9974A'], emoji: '🍦', galleryCount: 5,
    benefits: ['Accord vanille-coco', 'Peau & cheveux', 'Sillage réconfortant'],
    shortDescription:
      "Une brume délicieusement sucrée, entre vanille crémeuse et lait de coco, pour un sillage gourmand et réconfortant.",
    specs: {
      concerns: 'Envie d\'une senteur douce et enveloppante',
      texture: 'Brume fine, séchage instantané',
      duration: '≈ 4 mois (100 ml)',
      advice: 'Vaporiser sur peau et cheveux à 20 cm.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(3), showBeforeAfter: false,
  },
  {
    slug: 'brume-florale-tiare',
    name: 'Brume Florale',
    category: 'brumes', subcategory: 'Brume parfumée', olfactory: 'floral',
    price: 19.9, rating: 4.8, reviewsCount: 347,
    badges: [],
    tint: ['#F7D9E2', '#C4674A'], emoji: '🌺', galleryCount: 5,
    benefits: ['Accord fleur de tiaré', 'Fraîcheur florale', 'Peau & cheveux'],
    shortDescription:
      "Un bouquet solaire de fleur de tiaré et de jasmin, lumineux et féminin, comme une escapade sur une île fleurie.",
    specs: {
      concerns: 'Envie d\'une senteur florale et raffinée',
      texture: 'Brume fine, séchage instantané',
      duration: '≈ 4 mois (100 ml)',
      advice: 'Vaporiser sur peau et cheveux à 20 cm.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(1), showBeforeAfter: false,
  },
  {
    slug: 'brume-solaire-monoi',
    name: 'Brume Solaire',
    category: 'brumes', subcategory: 'Brume parfumée', olfactory: 'solaire',
    price: 19.9, rating: 4.9, reviewsCount: 604,
    badges: ['bestseller'],
    tint: ['#F5C77A', '#C9974A'], emoji: '🏝️', galleryCount: 5,
    benefits: ['Accord monoï', 'Ambiance vacances', 'Peau & cheveux'],
    shortDescription:
      "L'accord solaire par excellence : monoï, fleur de tiaré et ambre chaud. Le parfum des vacances, toute l'année.",
    specs: {
      concerns: 'Envie d\'une senteur estivale et chaleureuse',
      texture: 'Brume fine, séchage instantané',
      duration: '≈ 4 mois (100 ml)',
      advice: 'Vaporiser sur peau et cheveux à 20 cm.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(4), showBeforeAfter: false,
  },
  {
    slug: 'brume-fruitee-pasteque',
    name: 'Brume Fruitée',
    category: 'brumes', subcategory: 'Brume parfumée', olfactory: 'fruité',
    price: 19.9, rating: 4.7, reviewsCount: 289,
    badges: ['new'],
    tint: ['#F7C1B4', '#C4674A'], emoji: '🍉', galleryCount: 5,
    benefits: ['Accord pastèque-mangue', 'Pétillant & juteux', 'Peau & cheveux'],
    shortDescription:
      "Une explosion fruitée de pastèque juteuse et de mangue mûre, fraîche et pétillante, pour un sillage plein de peps.",
    specs: {
      concerns: 'Envie d\'une senteur fraîche et fruitée',
      texture: 'Brume fine, séchage instantané',
      duration: '≈ 4 mois (100 ml)',
      advice: 'Vaporiser sur peau et cheveux à 20 cm.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(2), showBeforeAfter: false,
  },
  {
    slug: 'brume-boisee-santal',
    name: 'Brume Boisée',
    category: 'brumes', subcategory: 'Brume parfumée', olfactory: 'boisé',
    price: 19.9, rating: 4.8, reviewsCount: 231,
    badges: [],
    tint: ['#E0C4A0', '#8B5E3C'], emoji: '🪵', galleryCount: 5,
    benefits: ['Accord santal-ambre', 'Chaleur boisée', 'Mixte'],
    shortDescription:
      "Un sillage enveloppant de bois de santal et d'ambre, chaleureux et sensuel, pour une signature plus profonde et mixte.",
    specs: {
      concerns: 'Envie d\'une senteur boisée et sensuelle',
      texture: 'Brume fine, séchage instantané',
      duration: '≈ 4 mois (100 ml)',
      advice: 'Vaporiser sur peau et cheveux à 20 cm.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(5), showBeforeAfter: false,
  },

  /* ---------------------------- LÈVRES ------------------------------------ */
  {
    slug: 'baume-levres-nacre',
    name: 'Baume Lèvres Nacré',
    category: 'levres', subcategory: 'Baume teinté nourrissant',
    price: 12.9, rating: 4.8, reviewsCount: 318,
    badges: ['bestseller'],
    tint: ['#F5C5A3', '#C4674A'], emoji: '💋', galleryCount: 4,
    benefits: ['Nutrition intense', 'Voile nacré', 'Fini glossy'],
    shortDescription:
      "Un baume fondant qui nourrit intensément tout en déposant un voile nacré rosé et un fini glossy irrésistible.",
    specs: {
      concerns: 'Lèvres sèches, envie d\'éclat',
      texture: 'Baume fondant, fini brillant',
      duration: '≈ 2 mois (10 ml)',
      advice: 'Appliquer à volonté sur les lèvres.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(0), showBeforeAfter: false,
  },
  {
    slug: 'baume-levres-coco',
    name: 'Baume Lèvres Coco',
    category: 'levres', subcategory: 'Baume nourrissant transparent',
    price: 11.9, rating: 4.7, reviewsCount: 242,
    badges: ['clean'],
    tint: ['#FBEFE0', '#C9974A'], emoji: '🥥', galleryCount: 4,
    benefits: ['Réparateur', 'Senteur coco', 'Transparent'],
    shortDescription:
      "Un baume réparateur transparent à l'huile de coco, pour des lèvres douces et confortables, à la senteur gourmande.",
    specs: {
      concerns: 'Lèvres gercées, sensibles',
      texture: 'Baume riche, transparent',
      duration: '≈ 2 mois (10 ml)',
      advice: 'Appliquer matin, soir et selon besoin.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(4), showBeforeAfter: false,
  },

  /* ------------------------- ACCESSOIRES ---------------------------------- */
  {
    slug: 'gant-applicateur',
    name: 'Gant Applicateur',
    category: 'accessoires', subcategory: 'Gant double face',
    price: 9.9, rating: 4.9, reviewsCount: 526,
    badges: ['bestseller'],
    tint: ['#C8D5BE', '#8B5E3C'], emoji: '🧤', galleryCount: 3,
    benefits: ['Pose sans traces', 'Mains propres', 'Réutilisable'],
    shortDescription:
      "Le gant double face indispensable pour appliquer mousses et laits de façon homogène, sans se tacher les mains.",
    specs: {
      concerns: 'Traces, mains colorées',
      texture: 'Face lisse d\'application, face douce de lissage',
      duration: 'Réutilisable, lavable à la main',
      advice: 'Rincer après chaque usage et laisser sécher à plat.',
    },
    quantityOffers: qtyOffers(), usage: usageMousse, actives: activesCare,
    faq: faqTan, reviews: pickReviews(2), showBeforeAfter: false,
  },
  {
    slug: 'pinceau-kabuki',
    name: 'Pinceau Kabuki',
    category: 'accessoires', subcategory: 'Pinceau visage',
    price: 12.9, rating: 4.7, reviewsCount: 184,
    badges: [],
    tint: ['#E0C4A0', '#8B5E3C'], emoji: '🖌️', galleryCount: 3,
    benefits: ['Fondu précis', 'Fibres douces', 'Idéal visage'],
    shortDescription:
      "Un pinceau kabuki dense aux fibres douces pour estomper l'autobronzant visage et les zones délicates avec précision.",
    specs: {
      concerns: 'Précision sur le visage, contours',
      texture: 'Fibres synthétiques denses et souples',
      duration: 'Réutilisable, lavable',
      advice: 'Nettoyer régulièrement au savon doux.',
    },
    quantityOffers: qtyOffers(), usage: usageMousse, actives: activesCare,
    faq: faqTan, reviews: pickReviews(1), showBeforeAfter: false,
  },

  /* ------------------------- SETS & ROUTINES ------------------------------ */
  {
    slug: 'routine-hale-parfait',
    name: 'Routine Hâle Parfait',
    category: 'sets', subcategory: 'Coffret 3 produits',
    price: 59.9, oldPrice: 72.7, rating: 4.9, reviewsCount: 401,
    badges: ['bestseller', 'promo'],
    tint: ['#F2E4CC', '#C9974A'], emoji: '🎁', galleryCount: 5,
    benefits: ['Économie -18%', 'Routine complète', 'Résultat pro'],
    shortDescription:
      "Le trio essentiel pour un hâle irréprochable : Mousse Hâlée Medium, Gant Applicateur et Huile Dorée Corps, à prix avantageux.",
    specs: {
      concerns: 'Routine bronzage complète, cadeau',
      texture: 'Coffret : mousse + gant + huile',
      duration: 'Plusieurs semaines d\'utilisation',
      advice: 'Exfolier, appliquer la mousse au gant, sublimer à l\'huile.',
    },
    quantityOffers: qtyOffers(), usage: usageMousse, actives: activesTan,
    faq: faqTan, reviews: pickReviews(0), showBeforeAfter: true,
  },
  {
    slug: 'coffret-decouverte-brumes',
    name: 'Coffret Découverte Brumes',
    category: 'sets', subcategory: 'Coffret 3 brumes format voyage',
    price: 39.9, oldPrice: 47.7, rating: 4.8, reviewsCount: 276,
    badges: ['new', 'promo'],
    tint: ['#F5C5A3', '#C4674A'], emoji: '💐', galleryCount: 5,
    benefits: ['3 senteurs', 'Format voyage', 'Économie -16%'],
    shortDescription:
      "Trois de nos brumes parfumées en format voyage — Gourmande, Solaire et Fruitée — pour trouver votre senteur signature.",
    specs: {
      concerns: 'Découvrir les senteurs, voyager léger',
      texture: 'Coffret : 3 brumes 30 ml',
      duration: 'Plusieurs semaines',
      advice: 'Vaporiser selon l\'humeur du jour.',
    },
    quantityOffers: qtyOffers(), usage: usageMist, actives: activesCare,
    faq: faqMist, reviews: pickReviews(3), showBeforeAfter: false,
  },
  {
    slug: 'duo-eclat-visage',
    name: 'Duo Éclat Visage',
    category: 'sets', subcategory: 'Coffret 2 produits visage',
    price: 44.9, oldPrice: 52.8, rating: 4.9, reviewsCount: 198,
    badges: ['promo'],
    tint: ['#F2D5C0', '#E8934A'], emoji: '🌟', galleryCount: 5,
    benefits: ['Éclat immédiat', 'Duo malin', 'Économie -15%'],
    shortDescription:
      "Le duo bonne mine visage : Brume Solaire Éclat et Gouttes de Soleil, pour un teint lumineux modulable au quotidien.",
    specs: {
      concerns: 'Teint terne, éclat du visage',
      texture: 'Coffret : brume + sérum à doser',
      duration: 'Plusieurs semaines',
      advice: 'Alterner brume et gouttes selon l\'intensité voulue.',
    },
    quantityOffers: qtyOffers(), usage: usageSpray, actives: activesTan,
    faq: faqTan, reviews: pickReviews(5), showBeforeAfter: true,
  },
];

/* ============================================================================
   HELPERS D'ACCÈS
   ============================================================================ */
export const productBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const productsByCategory = (categoryId: string) =>
  PRODUCTS.filter((p) => p.category === categoryId);

export const bestsellers = () =>
  PRODUCTS.filter((p) => p.badges.includes('bestseller'));

/** Prix formaté en euros français (ex: 27,90 €). */
export const formatPrice = (value: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);
