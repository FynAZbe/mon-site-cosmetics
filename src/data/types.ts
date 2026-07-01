/* ============================================================================
   TYPES — Modèle de données produit
   Décrit la forme de chaque produit et catégorie. Sert d'auto-complétion et
   de garde-fou : si un champ manque, TypeScript prévient à la compilation.
   ============================================================================ */

/** Offre par quantité (1 / 2 / 3 articles avec remises croissantes). */
export interface QuantityOffer {
  qty: number;          // nombre d'articles
  label: string;        // ex: "Lot de 2"
  discountPct: number;  // remise en % appliquée au prix unitaire
  highlight?: string;   // pastille optionnelle ("Le plus choisi", "Meilleur prix")
}

/** Une étape de la section "Comment l'utiliser". */
export interface UsageStep {
  title: string;
  text: string;
}

/** Un principe actif (carrousel). */
export interface ActiveIngredient {
  name: string;
  benefit: string;
  icon: string; // nom d'icône Material Symbols
}

/** Une question / réponse de la FAQ produit. */
export interface FaqItem {
  q: string;
  a: string;
}

/** Un avis client. */
export interface Review {
  author: string;
  city: string;
  rating: number;   // 1 à 5
  title: string;
  text: string;
  date: string;
}

/** Bloc de spécifications (4 puces de la fiche produit). */
export interface ProductSpecs {
  concerns: string;   // Préoccupations
  texture: string;    // Texture
  duration: string;   // Durée d'utilisation
  advice: string;     // Conseils
}

/** Produit complet. */
export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  subcategory: string;
  /** Famille olfactive (pour les brumes & parfums), optionnelle. */
  olfactory?: 'sucré' | 'floral' | 'solaire' | 'fruité' | 'boisé';
  price: number;
  oldPrice?: number;      // prix barré si en promo
  rating: number;         // note moyenne /5
  reviewsCount: number;
  badges: ('bestseller' | 'new' | 'promo' | 'clean')[];
  /** Teinte de fond du placeholder image (dégradé) — from → to. */
  tint: [string, string];
  emoji: string;          // pictogramme placeholder galerie
  galleryCount: number;   // nombre de visuels placeholder dans la galerie
  benefits: string[];     // 3 descripteurs courts (effet bonne mine…)
  shortDescription: string;
  specs: ProductSpecs;
  quantityOffers: QuantityOffer[];
  usage: UsageStep[];
  actives: ActiveIngredient[];
  faq: FaqItem[];
  reviews: Review[];
  /** Affiche la section avant/après (produits de bronzage surtout). */
  showBeforeAfter: boolean;
}

/** Identifiants de catégories. */
export type CategoryId =
  | 'bronzage'
  | 'corps'
  | 'brumes'
  | 'levres'
  | 'accessoires'
  | 'sets';

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  tagline: string;      // court texte affiché sur la home
  description: string;  // texte de la page collection
  tint: [string, string];
  emoji: string;
}
