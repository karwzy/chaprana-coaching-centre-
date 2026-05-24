/* ==========================================
   DYNAMIC PHOTO GALLERY FILTERS & LIGHTBOX
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // Exit early if gallery is not present on the current page
  if (galleryItems.length === 0) return;

  /* 1. Filter tabs logic */
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        // CSS transitions are triggered by adding/removing classes
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.classList.add('hidden');
          }, 300); // match transition duration
        }
      });
    });
  });

  /* 2. Lightbox implementation */
  initLightbox();
});

/* ==========================================
   LIGHTBOX CONTROLLER DEFINITIONS
   ========================================== */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxTitle = lightbox.querySelector('.lightbox-title');
  const lightboxCat = lightbox.querySelector('.lightbox-category');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  
  let currentVisibleItems = [];
  let currentIndex = 0;

  // Update array of visible items based on filters
  const updateVisibleItems = () => {
    currentVisibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
  };

  const showImage = (index) => {
    if (index < 0 || index >= currentVisibleItems.length) return;
    currentIndex = index;
    
    const selectedItem = currentVisibleItems[currentIndex];
    const imgSrc = selectedItem.querySelector('img').getAttribute('src');
    const title = selectedItem.querySelector('.gallery-title').textContent;
    const categoryText = selectedItem.querySelector('.gallery-category').textContent;
    
    // Animate image loading
    lightboxImg.style.opacity = '0';
    lightboxImg.src = imgSrc;
    lightboxTitle.textContent = title;
    lightboxCat.textContent = categoryText;
    
    lightboxImg.onload = () => {
      lightboxImg.style.opacity = '1';
    };
  };

  const openLightbox = (e, index) => {
    updateVisibleItems();
    
    // Find index of clicked element inside current visible items
    const clickedItem = e.currentTarget;
    const visibleIndex = currentVisibleItems.indexOf(clickedItem);
    
    if (visibleIndex !== -1) {
      showImage(visibleIndex);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    }
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = ''; // Unlock scrolling
  };

  // Bind click handlers to gallery items
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', (e) => openLightbox(e, index));
  });

  // Close triggers
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper')) {
      closeLightbox();
    }
  });

  // Prev / Next actions
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    updateVisibleItems();
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = currentVisibleItems.length - 1;
    showImage(newIndex);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    updateVisibleItems();
    let newIndex = currentIndex + 1;
    if (newIndex >= currentVisibleItems.length) newIndex = 0;
    showImage(newIndex);
  });

  // Keyboard navigation support
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      prevBtn.click();
    } else if (e.key === 'ArrowRight') {
      nextBtn.click();
    }
  });
}
