/**
 * Script principal — Portfolio Yanis
 * Gère la navigation, les animations et le formulaire de contact.
 */

// ============================================
// MENU MOBILE — Ouverture / Fermeture
// ============================================

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

menuToggle.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');

  if (isOpen) {
    // Fermer le menu
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  } else {
    // Ouvrir le menu
    mobileMenu.classList.remove('hidden');
    menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
    menuToggle.setAttribute('aria-label', 'Fermer le menu');
  }
});

// Fermer le menu mobile au clic sur un lien
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  });
});


// ============================================
// HEADER — Fond au défilement
// ============================================

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  }
});


// ============================================
// ANIMATIONS — Apparition au scroll
// ============================================

// Ajouter la classe "reveal" aux éléments à animer
const elementsToReveal = document.querySelectorAll(
  '.project-card, .skill-card, #contact-form'
);

elementsToReveal.forEach(el => el.classList.add('reveal'));

// Observer l'intersection avec le viewport
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Arrêter d'observer une fois l'animation jouée
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,     // Déclencher quand 15% de l'élément est visible
  rootMargin: '0px'
});

elementsToReveal.forEach(el => revealObserver.observe(el));


// ============================================
// FORMULAIRE DE CONTACT — Validation basique
// ============================================

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Récupérer les valeurs des champs
  const nom = document.getElementById('nom').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Vérification simple des champs
  if (!nom || !email || !message) {
    showNotification('Veuillez remplir tous les champs.', 'error');
    return;
  }

  // Vérification basique du format email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification('Veuillez entrer une adresse email valide.', 'error');
    return;
  }

  // Simulation d'envoi (pas de backend pour le moment)
  showNotification('Message envoyé avec succès ! Merci pour votre message.', 'success');
  contactForm.reset();
});


// ============================================
// NOTIFICATIONS — Affichage de messages
// ============================================

/**
 * Affiche une notification temporaire en bas de l'écran.
 * @param {string} text - Le texte à afficher.
 * @param {string} type - Le type : 'success' ou 'error'.
 */
function showNotification(text, type) {
  // Supprimer une notification existante
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  // Créer l'élément de notification
  const notification = document.createElement('div');
  notification.className = `notification fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-sm font-medium z-50 transition-all duration-300 shadow-lg`;

  // Appliquer le style selon le type
  if (type === 'success') {
    notification.classList.add('bg-green-500/90', 'text-white');
  } else {
    notification.classList.add('bg-red-500/90', 'text-white');
  }

  notification.textContent = text;
  document.body.appendChild(notification);

  // Supprimer après 4 secondes
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translate(-50%, 20px)';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}
