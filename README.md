# [NOM_MARQUE] — Site e-commerce

Site vitrine e-commerce (beauté solaire / autobronzants & senteurs) construit avec **Astro** et **Tailwind CSS**. Rapide, responsive (mobile d'abord), optimisé SEO et accessible (WCAG AA).

> Panier et prix sont **fictifs** (démo). Le paiement n'est pas branché — voir « Brancher un vrai paiement » plus bas.

---

## 🚀 Démarrer en local

Prérequis : [Node.js](https://nodejs.org) 18+ installé.

```bash
npm install       # installe les dépendances (une seule fois)
npm run dev       # lance le site en local : http://localhost:4321
npm run build     # génère le site final dans dist/ (prêt à héberger)
npm run preview   # prévisualise le site généré
```

---

## ⭐ Changer le nom de la marque (1 seul endroit)

Ouvre **`src/config/brand.ts`** et remplace la valeur de `name` :

```ts
export const BRAND = {
  name: '[NOM_MARQUE]',   // 👈 mets ton nom ici
  tagline: 'Révèle ton éclat',
  ...
};
```

Le nom (et le slogan, l'e-mail, le seuil de livraison offerte, les réseaux, les chiffres) se propage **automatiquement** dans tout le site : header, footer, titres, SEO…

**Idées de noms proposées :** Solâ · Dorée · Lumae · Oréa (garde le placeholder tant que tu n'as pas choisi).

Pense aussi à mettre l'URL finale dans `astro.config.mjs` (champ `site`) et dans `public/robots.txt`.

---

## ✏️ Modifier les produits, textes et couleurs

| Je veux changer… | Fichier à ouvrir |
|---|---|
| **Le nom / slogan / e-mail de la marque** | `src/config/brand.ts` |
| **Les produits** (nom, prix, description, avis, FAQ…) | `src/data/products.ts` |
| **Les catégories** (noms, descriptions) | `src/data/categories.ts` |
| **Les couleurs, polices, styles globaux** | `src/styles/global.css` (section `@theme`) |
| **Le design de référence** (doc) | `DESIGN.md` |
| Le texte de la page d'accueil | `src/pages/index.astro` |
| La page « Notre univers » | `src/pages/notre-univers.astro` |
| Les pages légales | `src/pages/pages/*.astro` |

Chaque produit dans `products.ts` suit le même modèle (voir `src/data/types.ts` pour la liste des champs). Pour **ajouter un produit**, copie un bloc existant et change les valeurs — sa page `/produits/<slug>` et sa présence dans les collections sont générées automatiquement.

---

## 🖼️ Remplacer les images placeholder par de vraies photos

Actuellement, les visuels sont des **dégradés colorés + emoji** (composant `src/components/Placeholder.astro`), qui se chargent instantanément et n'exigent aucun fichier.

Pour mettre de vraies photos :
1. Place tes images dans `src/assets/images/`.
2. Remplace `<Placeholder ... />` par le composant `<Image>` d'Astro (optimisation WebP/AVIF automatique). Un exemple commenté se trouve en haut de `Placeholder.astro`.

---

## 🛒 Le panier (démo) et brancher un vrai paiement

Le panier vit dans **`src/scripts/cart.ts`** : il stocke les articles dans le navigateur (localStorage), gère le drawer, la barre « livraison offerte » et le total.

Pour brancher un vrai paiement, tout est prêt au même endroit :
- Le bouton **« Commander »** (`#cart-checkout`) appelle la fonction `checkout()`.
- Remplace le contenu de `checkout()` par un appel à **Stripe**, **Shopify**, **Snipcart** ou ton back-office, en envoyant l'état `state.items`.

---

## 📁 Structure du projet

```
src/
├─ config/
│  └─ brand.ts            ← ⭐ nom de la marque + réglages (LE fichier clé)
├─ data/
│  ├─ types.ts            ← modèle de données (champs d'un produit)
│  ├─ categories.ts       ← les 6 catégories
│  └─ products.ts         ← les ~20 produits (prix, textes, avis, FAQ…)
├─ styles/
│  └─ global.css          ← design system : couleurs, polices, composants
├─ scripts/
│  └─ cart.ts             ← moteur du panier (point de branchement paiement)
├─ components/            ← briques réutilisables
│  ├─ Header.astro        ← bandeau promo + méga-menu + menu mobile
│  ├─ Footer.astro        ← liens, newsletter, paiements
│  ├─ CartDrawer.astro    ← panier latéral
│  ├─ ProductCard.astro   ← carte produit des grilles
│  ├─ Trustbar.astro      ← barre de réassurance (4 colonnes)
│  ├─ Stars.astro · Icon.astro · Placeholder.astro · LegalPage.astro
├─ layouts/
│  └─ BaseLayout.astro    ← squelette commun (SEO, header, footer, panier)
└─ pages/                 ← chaque fichier = une page (routing automatique)
   ├─ index.astro         ← accueil
   ├─ notre-univers.astro
   ├─ contact.astro
   ├─ 404.astro
   ├─ collections/[slug].astro  ← pages catégories + « tous » (auto)
   ├─ produits/[slug].astro     ← pages produit (auto, 1 par produit)
   └─ pages/              ← livraison, mentions légales, confidentialité, CGV
public/                   ← fichiers servis tels quels (favicon, robots.txt)
DESIGN.md                 ← la charte / design system de référence
```

> Astro génère une page par fichier `.astro` dans `src/pages/`. Les fichiers `[slug].astro` créent automatiquement une page par produit / catégorie.

---

## 🌐 Mettre le site en ligne (Vercel)

1. Pousse ce dossier sur un dépôt **GitHub**.
2. Sur [vercel.com](https://vercel.com), « New Project » → importe le dépôt.
3. Vercel détecte Astro automatiquement — clique **Deploy**. Chaque `git push` redéploie le site.

Alternatives : Netlify, Cloudflare Pages (même principe : build `npm run build`, dossier de sortie `dist/`).

---

## ♿ Accessibilité & SEO

- Contrastes vérifiés WCAG AA (voir commentaires dans `global.css` et section 2 de `DESIGN.md`).
- Navigation clavier, focus visibles, lien d'évitement, `prefers-reduced-motion` respecté.
- Balises SEO, canonicals, Open Graph, JSON-LD (produits/organisation), sitemap et robots.txt inclus.

---

## ⚠️ Avant une vraie mise en ligne

- [ ] Choisir le nom et le mettre dans `brand.ts`
- [ ] Mettre l'URL réelle dans `astro.config.mjs` et `robots.txt`
- [ ] Remplacer les visuels placeholder par de vraies photos
- [ ] Faire **valider les textes légaux** (mentions, CGV, confidentialité) par un professionnel
- [ ] Brancher un vrai système de paiement
- [ ] Renseigner les vrais liens de réseaux sociaux dans `brand.ts`
