/* ==========================================
   TESTIMONIALS SLIDER CAROUSEL
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const sliders = document.querySelectorAll('.slider-container');
  if (sliders.length === 0) return;

  sliders.forEach(slider => {
    initCarousel(slider);
  });
});

/* ==========================================
   CAROUSEL CYCLE HANDLERS
   ========================================== */
function initCarousel(slider) {
  const slides = slider.querySelectorAll('.slide');
  const dotsContainer = slider.querySelector('.slider-dots');
  
  if (slides.length <= 1) return;

  let currentIndex = 0;
  let slideInterval;
  const intervalTime = 5000; // 5 seconds

  // 1. Create Navigation Dots dynamically
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('data-index', index);
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.slider-dot');

  // 2. Go to specific slide index
  const goToSlide = (index) => {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentIndex = index;
  };

  // 3. Start auto sliding timer
  const startAutoplay = () => {
    slideInterval = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= slides.length) nextIndex = 0;
      goToSlide(nextIndex);
    }, intervalTime);
  };

  // 4. Stop auto sliding timer on interaction
  const stopAutoplay = () => {
    clearInterval(slideInterval);
  };

  // Attach click actions to dots
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      stopAutoplay();
      const clickedIndex = parseInt(e.currentTarget.getAttribute('data-index'), 10);
      goToSlide(clickedIndex);
      startAutoplay();
    });
  });

  // Pause slides on hover
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Initialize slides styling
  slides[0].classList.add('active');
  startAutoplay();
}
