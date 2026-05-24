/* ==========================================
   NAVIGATION BAR SCRIPTS & BEHAVIORS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const navOverlay = document.querySelector('.nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  
  /* 1. Header scroll effect (Adding background shadow) */
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  // Call once on load in case page is refreshed already scrolled down
  handleScroll();
  window.addEventListener('scroll', handleScroll);

  /* 2. Mobile Nav Drawer open / close handlers */
  const toggleMenu = () => {
    navToggle.classList.toggle('open');
    mobileNav.classList.toggle('open');
    navOverlay.classList.toggle('open');
    
    // Toggle body scrolling lock
    if (mobileNav.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  if (navToggle) navToggle.addEventListener('click', toggleMenu);
  if (navOverlay) navOverlay.addEventListener('click', toggleMenu);
  
  // Close menu when clicking on any mobile nav links
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  /* 3. Auto-Highlight Active Page Link */
  highlightActiveLink();
});

/* ==========================================
   ACTIVE PAGE LINK DECORATOR
   ========================================== */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  const selectActiveLink = (selector) => {
    const links = document.querySelectorAll(selector);
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === pageName || (pageName === 'index.html' && href === './') || (href === 'index.html' && pageName === '')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  selectActiveLink('.nav-link');
  selectActiveLink('.mobile-nav-link');
}
