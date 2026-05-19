
  // Auto Scroll Script
  const scrollContainer = document.getElementById('product-scroll');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  let scrollAmount = 320; // Width of one card + gap
  let autoScrollInterval;

  // Auto Scroll Function
  function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
      scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });

      // Reset to start when reaching the end
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 10) {
        setTimeout(() => {
          scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        }, 1500);
      }
    }, 3000); // Change every 3 seconds
  }

  // Manual Buttons
  nextBtn.addEventListener('click', () => {
    clearInterval(autoScrollInterval);
    scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    startAutoScroll(); // Restart auto scroll
  });

  prevBtn.addEventListener('click', () => {
    clearInterval(autoScrollInterval);
    scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    startAutoScroll();
  });

  // Start auto scroll when page loads
  window.addEventListener('load', () => {
    startAutoScroll();
  });
