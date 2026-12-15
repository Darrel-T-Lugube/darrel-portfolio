// =================================
// MOBILE NAVIGATION
// =================================

// Select the menu button and navigation container
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

// Toggle the mobile navigation menu and update accessibility attributes
menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('active');

  menuToggle.classList.toggle('active');

  menuToggle.setAttribute('aria-expanded', isOpen);

  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// =================================
// NAVIGATION LINK INTERACTIONS
// =================================

// Close the mobile menu after a navigation link is selected
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('active');
    menuToggle.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});

// =================================
// KEYBOARD ACCESSIBILITY
// =================================

// Close the mobile menu when the Escape key is pressed
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navigation.classList.remove('active');
    menuToggle.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }
});

// Automatically update the footer copyright year

const currentYear = document.querySelector('#current-year');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
