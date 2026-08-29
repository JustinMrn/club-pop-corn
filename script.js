/* ==========================================================================
   LE CLUB POP-CORN — script.js
   Vanilla JS : menu mobile, filtres de critiques, newsletter, footer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNewsletterForm();
  initContactForm();
  initCritiquesFilters();
  setCurrentYear();
});

/* --------------------------------------------------------------------------
   1. MENU MOBILE (hamburger)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
  };

  const openMenu = () => {
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fermer le menu');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  // Ferme le menu quand on clique sur un lien (utile en navigation mobile)
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Ferme le menu avec la touche Échap
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // Ferme le menu si on repasse en affichage desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });
}

/* --------------------------------------------------------------------------
   2. FILTRES DE CRITIQUES (page critiques.html)
   Fonctionne avec des boutons [data-filter="genre"] et des cartes
   portant un attribut [data-category="genre"].
   -------------------------------------------------------------------------- */
function initCritiquesFilters() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  const emptyState = document.getElementById('emptyState');
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      // Etat visuel du bouton actif
      filterButtons.forEach((btn) => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      let visibleCount = 0;

      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const match = filter === 'tous' || category === filter;
        card.style.display = match ? '' : 'none';
        if (match) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.classList.toggle('is-visible', visibleCount === 0);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. FORMULAIRE NEWSLETTER (footer, présent sur toutes les pages)
   -------------------------------------------------------------------------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');

    if (!emailInput.checkValidity()) {
      showToast('Merci de saisir une adresse e-mail valide.');
      emailInput.focus();
      return;
    }

    // Ici, on brancherait un vrai service (Mailchimp, Brevo, formulaire GitHub...)
    showToast('Merci ! Ton inscription à la newsletter est confirmée 🍿');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   4. FORMULAIRE DE CONTACT (page contact.html)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      showToast('Certains champs sont incomplets ou invalides.');
      form.reportValidity();
      return;
    }

    // GitHub Pages ne peut pas exécuter de code serveur : brancher ici
    // un service tiers (Formspree, EmailJS, Netlify Forms...) pour un vrai envoi.
    showToast('Message envoyé ! On te répond très vite. 🎬');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   5. UTILITAIRES
   -------------------------------------------------------------------------- */
function showToast(message, duration = 3200) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

function setCurrentYear() {
  const yearEl = document.getElementById('anneeCourante');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
