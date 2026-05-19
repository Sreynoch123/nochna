
  // Show popup when page loads
  window.addEventListener('load', () => {
    document.getElementById('discount-popup').classList.remove('hidden');
  });

  // Close Popup
  function closeDiscountPopup() {
    document.getElementById('discount-popup').classList.add('hidden');
  }

  // Go to Promotion (you can change link)
  function goToPromotion() {
    closeDiscountPopup();
    // Scroll to promotion banner or products
    document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' });
    // Or window.location.href = "#promotion";
  }

  // Optional: Close when clicking outside
  document.getElementById('discount-popup').addEventListener('click', function(e) {
    if (e.target === this) {
      closeDiscountPopup();
    }
  });

