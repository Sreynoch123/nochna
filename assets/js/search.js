// Search Click Functionality
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const searchBox = document.getElementById('search-box');

    let isSearchOpen = false;

    searchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isSearchOpen = !isSearchOpen;
      
      if (isSearchOpen) {
        searchInput.classList.remove('hidden');
        searchBox.focus();
      } else {
        searchInput.classList.add('hidden');
      }
    });

    // Close search when clicking outside
    document.addEventListener('click', () => {
      if (isSearchOpen) {
        searchInput.classList.add('hidden');
        isSearchOpen = false;
      }
    });

    // Prevent closing when clicking inside search box
    searchInput.addEventListener('click', (e) => {
      e.stopPropagation();
    });