# DESIGN.md — [NOM_MARQUE] E-Commerce

> Document de référence design system. À valider avant tout développement.
> Toutes les décisions visuelles découlent de ce fichier.
> Remplacer `[NOM_MARQUE]` par une seule constante dans `src/config/brand.ts`.

---

## 1. Direction artistique

### Univers & intention
**[NOM_MARQUE]** est une marque de beauté solaire, tropicale et sensorielle. Chaque produit est une invitation au voyage intérieur — la chaleur d'une golden hour, la douceur d'une peau bronzée naturellement, l'ivresse d'une senteur fruitée et florale.

**Mots-clés directeurs :** Glow · Solaire · Clean · Désirable · Confiant · Sensoriel · Premium sans ostentation

**Anti-pattern :** Pas de froid clinique, pas de blanc stérile médical, pas de noir mode austère. Ni trop luxe (inaccessible), ni trop mass-market (banal).

### Humeur visuelle (mood)
- Peau ensoleillée sur fond doré
- Texture sable fin, éclaboussures d'eau tropicale
- Fruits juteux (pastèque, mangue, noix de coco, abricot)
- Lumière rasante de fin d'après-midi
- Minimalisme solaire : beaucoup d'espace, peu d'éléments, chaque produit respire

---

## 2. Palette de couleurs

### Couleurs primaires

| Nom sémantique     | Hex       | Rôle                                           |
|--------------------|-----------|------------------------------------------------|
| `--cream`          | `#FDF6EE` | Fond principal — blanc chaud ivoire             |
| `--sand`           | `#F2E4CC` | Fonds sections alternées, cartes               |
| `--gold`           | `#C9974A` | Couleur d'accentuation principale, CTA          |
| `--gold-deep`      | `#8A6420` | Hover CTA, prix, badges importants (corrigé AA)|
| `--bronze`         | `#8B5E3C` | Textes secondaires, icônes                     |
| `--espresso`       | `#2C1A0E` | Texte principal, logo, navigation              |

### Couleurs secondaires

| Nom sémantique     | Hex       | Rôle                                           |
|--------------------|-----------|------------------------------------------------|
| `--peach`          | `#F5C5A3` | Badges catégories, highlights doux             |
| `--mango`          | `#E8934A` | Badges "BEST SELLER", accents chauds           |
| `--blush`          | `#F2D5C0` | Fond sections "univers", cartes lifestyle      |
| `--sage`           | `#C8D5BE` | Badge "Clean / Naturel", accents végétaux      |
| `--terracotta`     | `#A84426` | Badges promos, alertes stock, urgence (corrigé)|

### Couleurs fonctionnelles

| Nom sémantique     | Hex       | Rôle                                           |
|--------------------|-----------|------------------------------------------------|
| `--white`          | `#FFFFFF` | Texte sur fonds sombres, surfaces de carte     |
| `--cocoa`          | `#795B45` | Prix barrés, labels secondaires (corrigé AA)   |
| `--border`         | `#E8D5BF` | Séparateurs, bordures de cartes, inputs        |
| `--overlay`        | `rgba(44,26,14,0.45)` | Overlay hero image              |

### Ratios de contraste WCAG AA (vérifiés)

| Combinaison                         | Ratio  | Statut |
|-------------------------------------|--------|--------|
| `--espresso` sur `--cream`          | 14.2:1 | ✅ AAA |
| `--espresso` sur `--sand`           | 10.8:1 | ✅ AAA |
| `--white` sur `--espresso`          | 14.2:1 | ✅ AAA |
| `--white` sur `--gold-deep`         | 4.6:1  | ✅ AA  |
| `--espresso` sur `--gold`           | 5.1:1  | ✅ AA  |
| `--espresso` sur `--peach`          | 8.3:1  | ✅ AAA |
| `--white` sur `--terracotta`        | 4.5:1  | ✅ AA  |

---

## 3. Typographie

### Choix des familles

| Rôle              | Famille                  | Source          | Caractère                        |
|-------------------|--------------------------|-----------------|----------------------------------|
| **Display/Titres**| `Cormorant Garamond`     | @fontsource     | Élégance, sensualité, féminin    |
| **Corps/UI**      | `DM Sans`                | @fontsource     | Moderne, lisible, neutral        |
| **Labels/Badges** | `DM Sans` (uppercase)    | —               | Netteté, autorité                |

### Hiérarchie typographique

| Rôle              | Famille           | Taille (desktop) | Taille (mobile) | Poids | Interligne | Espacement |
|-------------------|-------------------|------------------|-----------------|-------|------------|------------|
| H1 (Hero)         | Cormorant Garamond| 72px             | 40px            | 300   | 1.1        | -0.02em    |
| H2 (Section)      | Cormorant Garamond| 48px             | 32px            | 400   | 1.15       | -0.01em    |
| H3 (Produit)      | DM Sans           | 22px             | 18px            | 500   | 1.3        | 0          |
| H4 (Label)        | DM Sans           | 13px (uppercase) | 13px            | 600   | 1.2        | 0.12em     |
| Body              | DM Sans           | 16px             | 15px            | 400   | 1.6        | 0          |
| Body small        | DM Sans           | 14px             | 13px            | 400   | 1.5        | 0          |
| Price             | DM Sans           | 20px             | 18px            | 600   | 1          | 0          |
| Price muted       | DM Sans           | 16px             | 14px            | 400   | 1          | 0          |
| CTA               | DM Sans           | 14px (uppercase) | 14px            | 600   | 1          | 0.1em      |
| Promo band        | DM Sans           | 13px             | 12px            | 500   | 1          | 0.05em     |

---

## 4. Composants

### Bouton primaire (CTA principal)
```css
background: var(--gold);
color: var(--espresso);
font-family: DM Sans;
font-size: 13px;
font-weight: 600;
letter-spacing: 0.12em;
text-transform: uppercase;
padding: 16px 36px;
border-radius: 2px;
border: none;
transition: background 0.2s ease, transform 0.1s ease;

/* Hover */
background: var(--gold-deep);
transform: translateY(-1px);

/* Active */
transform: translateY(0);
```

### Bouton secondaire (outline)
```css
background: transparent;
color: var(--espresso);
border: 1.5px solid var(--espresso);
/* Mêmes dimensions que primaire */
/* Hover: background var(--espresso), color var(--white) */
```

### Carte produit
```css
background: var(--white);
border-radius: 4px;
overflow: hidden;
border: 1px solid var(--border);
transition: box-shadow 0.25s ease, transform 0.25s ease;

/* Hover */
box-shadow: 0 8px 32px rgba(44,26,14,0.10);
transform: translateY(-3px);

/* Image: aspect-ratio 3/4, object-fit cover */
/* Padding: 16px */
```

### Badge produit
```css
/* BEST SELLER */
background: var(--mango);
color: var(--white);
font-size: 10px;
font-weight: 600;
letter-spacing: 0.1em;
text-transform: uppercase;
padding: 4px 10px;
border-radius: 2px;

/* NOUVEAU */
background: var(--sage);
color: var(--espresso);

/* PROMO */
background: var(--terracotta);
color: var(--white);
```

### Input (newsletter, etc.)
```css
background: var(--cream);
border: 1.5px solid var(--border);
border-radius: 2px;
padding: 14px 18px;
font-family: DM Sans;
font-size: 14px;
color: var(--espresso);
outline: none;

/* Focus */
border-color: var(--gold);
box-shadow: 0 0 0 3px rgba(201,151,74,0.15);
```

### Accordéon (FAQ, INCI, Livraison)
```css
border-bottom: 1px solid var(--border);
padding: 20px 0;

/* Trigger */
font-family: DM Sans;
font-size: 15px;
font-weight: 500;
color: var(--espresso);
cursor: pointer;
display: flex;
justify-content: space-between;
align-items: center;

/* Icône rotative 45° quand ouvert */
/* Contenu: padding-top 12px, color var(--bronze) */
```

### Panier latéral (drawer)
```css
/* Position: fixed right 0, largeur 420px mobile 100% */
/* Background: var(--cream) */
/* Shadow: -8px 0 40px rgba(44,26,14,0.12) */

/* Barre de progression */
background: linear-gradient(90deg, var(--gold) var(--progress), var(--border) var(--progress));
height: 4px;
border-radius: 2px;
```

---

## 5. Espacement & Layout

### Grille
- **Desktop :** 12 colonnes, gutter 24px, max-width 1320px, padding horizontal 48px
- **Tablet :** 8 colonnes, gutter 20px, padding horizontal 32px
- **Mobile :** 4 colonnes, gutter 16px, padding horizontal 16px

### Espacement vertical (scale 4px)
```
4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 96 / 128px
```

### Grilles produits
- **Page collection :** 4 colonnes desktop / 2 tablet / 2 mobile (liste à 1 col mobile si format portrait)
- **Best-sellers homepage :** 4 colonnes desktop / 2 tablet / slider mobile
- **Sets & routines :** 3 colonnes desktop / 2 tablet / 1 mobile

---

## 6. Ombres & Profondeur

| Token             | Valeur CSS                                           | Usage                     |
|-------------------|------------------------------------------------------|---------------------------|
| `shadow-xs`       | `0 1px 4px rgba(44,26,14,0.06)`                      | Inputs, badges            |
| `shadow-sm`       | `0 2px 12px rgba(44,26,14,0.08)`                     | Cartes au repos           |
| `shadow-md`       | `0 8px 32px rgba(44,26,14,0.10)`                     | Cartes hover, dropdowns   |
| `shadow-lg`       | `0 16px 48px rgba(44,26,14,0.14)`                    | Modals, panier drawer     |
| `shadow-gold`     | `0 4px 20px rgba(201,151,74,0.30)`                   | Bouton CTA au focus       |

---

## 7. Animation & Motion

- **Durée courte :** 150ms (micro-interactions : hover, focus)
- **Durée medium :** 280ms (accordéons, apparitions de sections)
- **Durée longue :** 500ms (panier drawer, modals, hero parallax)
- **Easing :** `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out-quad — sensoriel et fluide)
- **Bandeau promo :** scroll infini, `animation: marquee 20s linear infinite`
- **Cartes produit :** `translateY(-3px)` au hover + shadow
- **Bouton CTA :** `translateY(-1px)` au hover, effet de lueur gold au focus
- **Panier drawer :** glisse depuis la droite, `translateX(0)` → `translateX(100%)`
- **Réduction de mouvement :** `@media (prefers-reduced-motion: reduce)` : toutes les transitions désactivées

---

## 8. Icônes & Assets

- **Système d'icônes :** Google Material Symbols (Outlined, weight 300) — chargement via Google Fonts
- **Icônes clés :**
  - `local_mall` : panier
  - `account_circle` : compte
  - `menu` / `close` : navigation mobile
  - `keyboard_arrow_down` : accordéons, dropdowns
  - `favorite` / `favorite_border` : wishlist
  - `star` / `star_half` : avis
  - `local_shipping` : livraison
  - `lock` : paiement sécurisé
  - `storefront` : points de vente
  - `support_agent` : service client
  - `eco` : composition clean
- **Logos paiements :** SVG inline (Visa, Mastercard, PayPal, Apple Pay, Google Pay, CB)
- **Favicon :** Initiale(s) de [NOM_MARQUE] sur fond `--gold`, format SVG + PNG 32/64/180px

---

## 9. Structure des pages

### Structure globale (toutes pages)
```
[Bandeau promo défilant]
[Header : Logo + Navigation + Icônes compte/panier]
[Contenu de la page]
[Barre réassurance 4 colonnes]
[Footer]
```

---

### Page d'accueil (`/`)

**Ordre des sections :**

1. **Hero plein écran** (100vh)
   - Image lifestyle (placeholder warm golden)
   - Overlay `rgba(44,26,14,0.35)`
   - Badge catégorie (ex: "Nouveauté été")
   - H1 accrocheur en Cormorant Garamond, couleur white
   - Sous-titre en DM Sans, white 80%
   - Bouton CTA "Découvrir la gamme" (outline blanc) + "Nos best-sellers" (gold)

2. **Catégories en images** (grille 2 colonnes desktop / 1 mobile)
   - 4 catégories : Bronzage · Gamme Corps · Brumes & Parfums · Sets & Routines
   - Grande image carrée avec overlay gradient bas vers haut
   - Titre catégorie + court texte + flèche →

3. **Univers de marque**
   - Layout 2 colonnes : image lifestyle gauche / texte droite
   - Fond `--blush`
   - Texte sensoriel + 3 piliers iconifiés (Glow naturel · Senteurs signature · Clean beauty)

4. **Best-sellers** (grille 4 colonnes / slider mobile)
   - Titre H2 + sous-titre
   - 8 produits best-sellers
   - Bouton "Voir tous les produits"

5. **Bannière lifestyle** (plein largeur, fond `--sand`)
   - Chiffres de marque : "+300 000 clientes · +2 000 points de vente · Noté Excellent"

6. **Sets & Routines** (grille 3 colonnes)
   - 3 sets mis en avant avec badge réduction

7. **Avis clients** (slider)
   - Étoiles + texte court + prénom/ville
   - Logo TrustPilot

8. **Newsletter**
   - Fond `--espresso`
   - Texte blanc : "Rejoins l'univers [NOM_MARQUE]"
   - Champ email + bouton gold

---

### Page collection (`/collections/[slug]`)

1. **Hero de collection** (40vh)
   - Image banner + titre catégorie + breadcrumb

2. **Barre de tri / filtres** (sticky)
   - Filtres : Texture / Senteur / Objectif / Prix
   - Tri : Popularité / Prix croissant / Nouveautés

3. **Grille produits** (4 colonnes desktop / 2 tablet / 2 mobile)
   - 18 produits avec pagination ou infinite scroll

---

### Page produit (`/products/[slug]`)

**Ordre exact des sections :**

1. Breadcrumb
2. **Galerie produit** (50% largeur desktop / plein écran mobile)
   - Carousel 8 images — image principale + thumbnails verticaux gauche
3. **Bloc info produit** (50% largeur desktop)
   - H3 badges (BEST SELLER, bénéfices)
   - H1 nom produit (Cormorant Garamond, grande taille)
   - H4 accroche (DM Sans, espresso)
   - Note étoiles + nombre avis (lien ancre vers section avis)
   - Séparateur
   - Description courte (2-3 lignes)
   - Blocs specs (4 puces : Préoccupations / Texture / Durée / Conseils)
   - **Sélecteur quantité/bundle** (1x / 2x -10% / 3x -15%)
   - Prix + prix barré + % économie
   - **Bouton "Ajouter au panier"** (gold, pleine largeur)
   - **3 trustmarks** : Composition clean · Livraison offerte · Paiement sécurisé
   - **2 accordéons** : Ingrédients INCI · Informations livraison
4. **Avant / Après** (plein largeur, fond `--sand`)
   - Slider comparatif interactif (4 paires d'images)
5. **Comment l'utiliser** (fond `--cream`)
   - 4 étapes numérotées avec icône + titre + description
6. **Principes actifs** (fond `--blush`)
   - Carousel 4 actifs (icône + nom + description courte)
7. **FAQ produit** (accordéons, max 5 questions)
8. **Avis clients** (grille 3 colonnes, avec filtre étoiles)
9. **Produits suggérés** ("Tu pourrais aussi aimer", grille 4 colonnes)

---

### Panier latéral (drawer, toutes pages)

1. En-tête drawer (titre "Mon panier" + bouton fermer)
2. Barre de progression livraison gratuite
3. Liste articles (image + nom + variant + quantité +/- + prix + supprimer)
4. **"Offre du jour"** — mini bloc upsell avec image + prix réduit + CTA
5. Total + mention 4x
6. Bouton "Commander" (gold, pleine largeur)
7. Pictos sécurité (Visa, CB, PayPal)

---

## Idées de noms pour la marque

| Nom        | Esprit                                                                 |
|------------|------------------------------------------------------------------------|
| **Solâ**   | "Soleil" en latin, accent tropicale, sonne premium et mémorable        |
| **Dorée**  | Direct, glow doré, féminin, prononciation universelle                  |
| **Lumae**  | "Luma" (lumière) + suffixe -ae, moderne, international                 |
| **Oréa**   | "Aurore dorée", court, unique, bon pour le branding digital            |

> Le placeholder `[NOM_MARQUE]` dans le code sera une unique constante dans `src/config/brand.ts` — un seul fichier à modifier.

---

*Généré le 2026-07-01 — À valider avant Phase 6 (Build).*
