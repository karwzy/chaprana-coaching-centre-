/* ==========================================
   GLOBAL UTILITIES & PAGE INITS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Update footer copyright year dynamically
  const yearSpan = document.getElementById('copyright-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Initialize Scroll-triggered Animations
  initScrollAnimations();

  // Initialize Counter Up Statistics
  initCounters();
  
  // Smooth scroll for anchor links
  initSmoothScroll();
});

/* ==========================================
   SCROLL INTERSECTION OBSERVER ANIMATION
   ========================================== */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    animatedElements.forEach(el => el.classList.add('visible'));
  }
}

/* ==========================================
   DYNAMIC METRIC COUNTER ANIMATOR
   ========================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  if (counters.length === 0) return;

  const countUp = (counter) => {
    const targetText = counter.getAttribute('data-target');
    // Extract actual numeric value (e.g., "500" from "500+", "95" from "95%")
    const target = parseInt(targetText.replace(/[^0-9]/g, ''), 10);
    const suffix = targetText.replace(/[0-9]/g, ''); // Extract "+", "%"
    
    let count = 0;
    const duration = 2000; // 2 seconds
    const intervalTime = 30; // ms
    const increment = target / (duration / intervalTime);
    
    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        clearInterval(timer);
        counter.textContent = target + suffix;
      } else {
        counter.textContent = Math.floor(count) + suffix;
      }
    }, intervalTime);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  } else {
    counters.forEach(counter => countUp(counter));
  }
}

/* ==========================================
   SMOOTH NAVIGATIONAL ANCHOR SCROLLING
   ========================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
