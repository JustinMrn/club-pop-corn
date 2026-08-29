/* ==========================================================================
   LE CLUB POP-CORN — script.js
   Vanilla JS : burger menu, carte Leaflet.js, petites interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  initLeafletMap();
  setCurrentYear();
});

/* --------------------------------------------------------------------------
   1. BURGER MENU (tiroir mobile + overlay)
   -------------------------------------------------------------------------- */
function initBurgerMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const overlay = document.getElementById('navOverlay');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
    if (overlay) overlay.classList.remove('is-visible');
  };

  const openMenu = () => {
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fermer le menu');
    if (overlay) overlay.classList.add('is-visible');
  };

  toggle.addEventListener('click', () => {
    menu.classList.contains('is-open') ? closeMenu() : openMenu();
  });

  if (overlay) overlay.addEventListener('click', closeMenu);

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });
}

/* --------------------------------------------------------------------------
   2. CARTE LEAFLET.JS (page parcs.html uniquement)
   Nécessite que leaflet.js soit chargé avant ce script (voir parcs.html).
   -------------------------------------------------------------------------- */
function initLeafletMap() {
  const mapEl = document.getElementById('carte-parcs');
  if (!mapEl || typeof L === 'undefined') return;

  // Données d'exemple : parcs visités (à compléter avec tes propres visites)
  const parcsVisites = [
    {
      nom: "Disneyland Paris",
      lat: 48.8722,
      lng: 2.7758,
      annee: 2024,
      emoji: "🏰",
      lien: "#"
    },
    {
      nom: "Parc Astérix",
      lat: 49.1349,
      lng: 2.5730,
      annee: 2023,
      emoji: "🐗",
      lien: "#"
    },
    {
      nom: "Europa-Park",
      lat: 48.2661,
      lng: 7.7220,
      annee: 2022,
      emoji: "🎡",
      lien: "#"
    },
    {
      nom: "Futuroscope",
      lat: 46.6663,
      lng: 0.4128,
      annee: 2021,
      emoji: "🚀",
      lien: "#"
    },
    {
      nom: "PortAventura",
      lat: 41.0872,
      lng: 1.1601,
      annee: 2019,
      emoji: "🌋",
      lien: "#"
    }
  ];

  // Centre la carte sur l'Europe de l'Ouest pour englober tous les marqueurs
  const carte = L.map('carte-parcs', {
    scrollWheelZoom: false
  }).setView([47.5, 3.5], 5);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
  }).addTo(carte);

  // Icône personnalisée façon "pin BD" (voir .map-marker dans style.css)
  const creerIcone = (emoji) => L.divIcon({
    className: '',
    html: `<div class="map-marker"><span>${emoji}</span></div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -36]
  });

  parcsVisites.forEach((parc) => {
    const marker = L.marker([parc.lat, parc.lng], { icon: creerIcone(parc.emoji) }).addTo(carte);

    const popupContent = `
      <div class="map-popup">
        <span class="map-popup__year">Visité en ${parc.annee}</span>
        <h5>${parc.nom}</h5>
        <a href="${parc.lien}" class="btn btn--sm btn--primary">Lire mon compte-rendu</a>
      </div>
    `;

    marker.bindPopup(popupContent);
  });

  // Réactive le zoom à la molette seulement quand la carte a le focus/le clic
  carte.on('focus', () => carte.scrollWheelZoom.enable());
  carte.on('blur', () => carte.scrollWheelZoom.disable());
}

/* --------------------------------------------------------------------------
   3. UTILITAIRES
   -------------------------------------------------------------------------- */
function showToast(message, duration = 3200) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), duration);
}

function setCurrentYear() {
  const yearEl = document.getElementById('anneeCourante');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
