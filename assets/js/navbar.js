const menuButton = document.getElementById('menu-button');
const menuIcon = document.getElementById('menu-icon');
const mobileMenu = document.getElementById('mobile-menu');

const mobileProducts = document.getElementById('mobile-products');
const mobileSubmenu = document.getElementById('mobile-submenu');
const mobileArrow = document.getElementById('mobile-arrow');

let isOpen = false;
let isProductsOpen = false;

// Main Mobile Menu Toggle
menuButton.addEventListener('click', () => {
  isOpen = !isOpen;

  if (isOpen) {
    mobileMenu.classList.remove('hidden');
    menuIcon.classList.remove('ri-menu-line');
    menuIcon.classList.add('ri-close-line');
  } else {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('ri-close-line');
    menuIcon.classList.add('ri-menu-line');
    // Close submenu when closing main menu
    closeProductsSubmenu();
  }
});

// Products Submenu Toggle on Mobile
mobileProducts.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent closing main menu
  isProductsOpen = !isProductsOpen;

  if (isProductsOpen) {
    mobileSubmenu.classList.remove('hidden');
    mobileArrow.classList.add('rotate-180');
  } else {
    mobileSubmenu.classList.add('hidden');
    mobileArrow.classList.remove('rotate-180');
  }
});

function closeProductsSubmenu() {
  isProductsOpen = false;
  mobileSubmenu.classList.add('hidden');
  mobileArrow.classList.remove('rotate-180');
}