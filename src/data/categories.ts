/* ============================================================================
   CATÉGORIES — La gamme, organisée par univers.
   Reprend la structure de rayonnage type d'une marque d'autobronzants +
   scented beauty. Modifie librement noms/textes ici.
   ============================================================================ */

import type { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'bronzage',
    name: 'Bronzage',
    slug: 'bronzage',
    tagline: "Autobronzants nouvelle génération pour un hâle naturel et lumineux.",
    description:
      "Nos autobronzants sans soleil : brume, mousses, gouttes, lait progressif et huiles. Un teint doré sur-mesure, sans traces ni odeur, développé pour toutes les carnations.",
    tint: ['#F2E4CC', '#E8934A'],
    emoji: '☀️',
  },
  {
    id: 'corps',
    name: 'Gamme corps',
    slug: 'gamme-corps',
    tagline: 'Crèmes, huiles et soins parfumés à nos senteurs signature.',
    description:
      "Des soins corps clean et sensoriels — crèmes fondantes, huiles scintillantes et déodorants — parfumés avec nos accords olfactifs signature pour prolonger le plaisir.",
    tint: ['#F2D5C0', '#C9974A'],
    emoji: '🤍',
  },
  {
    id: 'brumes',
    name: 'Brumes & parfums',
    slug: 'brumes-parfums',
    tagline: 'Des brumes parfumées classées par familles olfactives.',
    description:
      "Nos brumes parfumées, composées avec un nez de Grasse, se déclinent en cinq familles olfactives : sucré, floral, solaire, fruité et boisé. À vaporiser sur la peau et les cheveux.",
    tint: ['#F5C5A3', '#C4674A'],
    emoji: '🌸',
  },
  {
    id: 'levres',
    name: 'Baumes à lèvres',
    slug: 'baumes-levres',
    tagline: 'Des baumes nourrissants pour des lèvres douces et glossy.',
    description:
      'Nos baumes à lèvres fondants nourrissent intensément tout en subtilement teintant ou nacrant, pour un fini glossy à la senteur gourmande.',
    tint: ['#F5C5A3', '#E8934A'],
    emoji: '💋',
  },
  {
    id: 'accessoires',
    name: 'Accessoires',
    slug: 'accessoires',
    tagline: "Les outils qui garantissent une application parfaite.",
    description:
      "Gant applicateur et pinceau kabuki : les accessoires pensés pour une pose homogène, sans traces et sans se tacher les mains.",
    tint: ['#C8D5BE', '#8B5E3C'],
    emoji: '🧤',
  },
  {
    id: 'sets',
    name: 'Sets & routines',
    slug: 'sets-routines',
    tagline: 'Des routines complètes à prix doux pour aller plus loin.',
    description:
      'Nos coffrets et routines réunissent les essentiels qui vont bien ensemble — pour découvrir la gamme ou offrir, à prix avantageux.',
    tint: ['#F2E4CC', '#C9974A'],
    emoji: '🎁',
  },
];

/** Accès rapide à une catégorie par son id. */
export const categoryById = (id: string) =>
  CATEGORIES.find((c) => c.id === id);
