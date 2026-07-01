/**
 * ============================================================================
 *  CONFIGURATION DE LA MARQUE — POINT UNIQUE À MODIFIER
 * ============================================================================
 *
 *  👉 Pour donner un nom à ta marque, change UNIQUEMENT la valeur de `name`
 *     ci-dessous. Le nom se propage automatiquement dans tout le site
 *     (header, footer, titres SEO, textes, e-mails de contact...).
 *
 *  Tu peux aussi ajuster ici : slogan, e-mail de contact, réseaux sociaux,
 *  seuil de livraison offerte, réseaux, etc. — sans toucher au reste du code.
 * ============================================================================
 */

export const BRAND = {
  /** ⭐ LE NOM DE TA MARQUE — remplace "[NOM_MARQUE]" par ton nom final. */
  name: '[NOM_MARQUE]',

  /** Slogan / signature de marque (affiché sous le logo, en SEO...). */
  tagline: 'Révèle ton éclat',

  /** Courte description utilisée pour le SEO (meta description par défaut). */
  description:
    "Autobronzants clean, brumes parfumées et soins solaires. Un teint hâlé naturel et des senteurs signature pour révéler ton éclat toute l'année.",

  /** E-mail de contact affiché sur le site (fictif pour l'instant). */
  email: 'contact@exemple-nom-marque.com',

  /** Devise et symbole utilisés pour tous les prix. */
  currency: 'EUR',
  currencySymbol: '€',

  /** Seuil (en €) à partir duquel la livraison est offerte. */
  freeShippingThreshold: 70,

  /** Cadeau offert débloqué dans le panier (mini upsell). */
  giftThreshold: 90,
  giftLabel: 'une brume format voyage offerte',

  /** Réseaux sociaux (mets "#" pour désactiver un lien). */
  social: {
    instagram: '#',
    tiktok: '#',
    facebook: '#',
    youtube: '#',
  },

  /** Chiffres de réassurance (marketing) — modifiables librement. */
  proof: {
    customers: '+150 000',
    stores: '+1 200',
    rating: 'Excellent',
    reviewsCount: '3 400',
    countries: 'France, Belgique & Suisse',
  },
} as const;

export type Brand = typeof BRAND;
