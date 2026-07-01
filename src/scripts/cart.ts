/* ============================================================================
   cart.ts — Panier côté client (fictif, sans paiement réel).
   Stocké dans localStorage. Gère l'ouverture du drawer, la barre de progression
   "livraison offerte", les quantités et le total.

   👉 POUR BRANCHER UN VRAI PAIEMENT PLUS TARD :
      - Le bouton "Commander" (#cart-checkout) est l'endroit à connecter.
      - Remplace la fonction checkout() par un appel à Stripe / Shopify /
        Snipcart / ton back-office, en envoyant l'état de `state.items`.
   ============================================================================ */

import { PRODUCTS, formatPrice } from '../data/products';
import { BRAND } from '../config/brand';

interface CartLine { slug: string; qty: number; }

const STORAGE_KEY = 'nm_cart_v1';
const FREE_SHIP = BRAND.freeShippingThreshold;

const state: { items: CartLine[] } = { items: load() };

/* --- Persistance ---------------------------------------------------------- */
function load(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
}

/* --- Calculs -------------------------------------------------------------- */
const productOf = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
const subtotal = () =>
  state.items.reduce((sum, l) => {
    const p = productOf(l.slug);
    return sum + (p ? p.price * l.qty : 0);
  }, 0);
const itemCount = () => state.items.reduce((n, l) => n + l.qty, 0);

/* --- Mutations ------------------------------------------------------------ */
function add(slug: string, qty = 1) {
  const line = state.items.find((l) => l.slug === slug);
  if (line) line.qty += qty;
  else state.items.push({ slug, qty });
  save();
  render();
  open();
}
function setQty(slug: string, qty: number) {
  const line = state.items.find((l) => l.slug === slug);
  if (!line) return;
  line.qty = qty;
  if (line.qty <= 0) state.items = state.items.filter((l) => l.slug !== slug);
  save();
  render();
}

/* --- Drawer open/close ---------------------------------------------------- */
function open() {
  document.getElementById('cart-drawer')?.classList.add('is-open');
  document.getElementById('cart-overlay')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
function close() {
  document.getElementById('cart-drawer')?.classList.remove('is-open');
  document.getElementById('cart-overlay')?.classList.remove('is-open');
  document.body.style.overflow = '';
}

/* --- Rendu ---------------------------------------------------------------- */
function render() {
  // Compteur dans le header
  const count = itemCount();
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(count);
    (el as HTMLElement).style.display = count > 0 ? 'flex' : 'none';
  });

  const sub = subtotal();

  // Barre de progression livraison offerte
  const remaining = Math.max(0, FREE_SHIP - sub);
  const pct = Math.min(100, Math.round((sub / FREE_SHIP) * 100));
  const bar = document.getElementById('cart-progress-fill');
  if (bar) bar.style.width = `${pct}%`;
  const msg = document.getElementById('cart-progress-msg');
  if (msg) {
    msg.innerHTML =
      remaining > 0
        ? `Plus que <strong>${formatPrice(remaining)}</strong> pour la livraison offerte 🎉`
        : `<strong>Livraison offerte débloquée !</strong> 🎉`;
  }

  // Liste des articles
  const list = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');
  if (!list) return;

  if (state.items.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = 'block';
    if (footer) footer.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';
  if (footer) footer.style.display = 'block';

  list.innerHTML = state.items
    .map((l) => {
      const p = productOf(l.slug);
      if (!p) return '';
      return `
      <li class="cart-line">
        <div class="cart-line-media" style="background:linear-gradient(135deg, ${p.tint[0]}, ${p.tint[1]})" aria-hidden="true">
          <span>${p.emoji}</span>
        </div>
        <div class="cart-line-info">
          <p class="cart-line-name">${p.name}</p>
          <p class="cart-line-sub">${p.subcategory}</p>
          <div class="cart-qty" role="group" aria-label="Quantité">
            <button data-qty-dec="${p.slug}" aria-label="Diminuer la quantité">−</button>
            <span>${l.qty}</span>
            <button data-qty-inc="${p.slug}" aria-label="Augmenter la quantité">+</button>
          </div>
        </div>
        <div class="cart-line-end">
          <span class="cart-line-price">${formatPrice(p.price * l.qty)}</span>
          <button class="cart-line-remove" data-qty-rm="${p.slug}" aria-label="Retirer ${p.name}">Retirer</button>
        </div>
      </li>`;
    })
    .join('');

  const totalEl = document.getElementById('cart-total');
  if (totalEl) totalEl.textContent = formatPrice(sub);
}

/* --- Checkout (fictif) ---------------------------------------------------- */
function checkout() {
  // ⚠️ Point de branchement d'un vrai paiement (voir en-tête du fichier).
  alert(
    "Ceci est une démo : le paiement n'est pas encore branché.\n\n" +
      'Total : ' +
      formatPrice(subtotal()) +
      '\nArticles : ' +
      itemCount()
  );
}

/* --- Câblage des événements (délégation globale) -------------------------- */
function bind() {
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('[data-add-to-cart],[data-qty-inc],[data-qty-dec],[data-qty-rm],[data-open-cart],[data-close-cart]');
    if (!t) return;

    if (t.hasAttribute('data-add-to-cart')) {
      const slug = t.getAttribute('data-slug');
      const qty = parseInt(t.getAttribute('data-qty') || '1', 10);
      if (slug) add(slug, qty);
    } else if (t.hasAttribute('data-qty-inc')) {
      const slug = t.getAttribute('data-qty-inc')!;
      const line = state.items.find((l) => l.slug === slug);
      setQty(slug, (line?.qty || 0) + 1);
    } else if (t.hasAttribute('data-qty-dec')) {
      const slug = t.getAttribute('data-qty-dec')!;
      const line = state.items.find((l) => l.slug === slug);
      setQty(slug, (line?.qty || 0) - 1);
    } else if (t.hasAttribute('data-qty-rm')) {
      setQty(t.getAttribute('data-qty-rm')!, 0);
    } else if (t.hasAttribute('data-open-cart')) {
      open();
    } else if (t.hasAttribute('data-close-cart')) {
      close();
    }
  });

  document.getElementById('cart-checkout')?.addEventListener('click', checkout);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bind);
} else {
  bind();
}

// Expose une petite API globale (pratique pour les tests/console)
(window as any).cart = { add, setQty, open, close };
