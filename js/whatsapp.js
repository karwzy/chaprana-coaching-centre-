/* ==========================================
   FLOATING WHATSAPP BUTTON CONTROLLER
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  createWhatsAppButton();
});

/* ==========================================
   BUTTON BUILDER & TRIGGER FUNCTION
   ========================================== */
function createWhatsAppButton() {
  const phone = '919719677735'; // Replace with institute actual contact number
  const preFilledText = 'Hi, I want to enquire about admissions at Chaprana Coaching Centre!';
  const encodedText = encodeURIComponent(preFilledText);
  const waUrl = `https://wa.me/${phone}?text=${encodedText}`;

  // 1. Create WhatsApp float container
  const waContainer = document.createElement('a');
  waContainer.href = waUrl;
  waContainer.target = '_blank';
  waContainer.rel = 'noopener noreferrer';
  waContainer.className = 'whatsapp-float';
  waContainer.setAttribute('aria-label', 'Chat with us on WhatsApp');

  // Use FontAwesome WhatsApp icon (already loaded via CDN on every page)
  waContainer.innerHTML = `
    <i class="fa-brands fa-whatsapp"></i>
    <div class="whatsapp-tooltip">Chat with us!</div>
  `;

  // 2. Add visual styling directly
  waContainer.style.position = 'fixed';
  waContainer.style.bottom = '24px';
  waContainer.style.right = '24px';
  waContainer.style.width = '56px';
  waContainer.style.height = '56px';
  waContainer.style.backgroundColor = '#25D366';
  waContainer.style.borderRadius = '50%';
  waContainer.style.display = 'flex';
  waContainer.style.alignItems = 'center';
  waContainer.style.justifyContent = 'center';
  waContainer.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
  waContainer.style.cursor = 'pointer';
  waContainer.style.zIndex = '9999';
  waContainer.style.textDecoration = 'none';
  waContainer.style.animation = 'pulse 2s infinite';
  
  // Style the FontAwesome icon
  const icon = waContainer.querySelector('.fa-whatsapp');
  icon.style.fontSize = '28px';
  icon.style.color = '#FFFFFF';

  // Tooltip Styling
  const tooltip = waContainer.querySelector('.whatsapp-tooltip');
  tooltip.style.position = 'absolute';
  tooltip.style.right = '70px';
  tooltip.style.backgroundColor = '#0F172A';
  tooltip.style.color = '#FFFFFF';
  tooltip.style.padding = '8px 12px';
  tooltip.style.borderRadius = '6px';
  tooltip.style.fontSize = '12px';
  tooltip.style.fontFamily = "'Poppins', sans-serif";
  tooltip.style.fontWeight = '500';
  tooltip.style.whiteSpace = 'nowrap';
  tooltip.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
  tooltip.style.opacity = '0';
  tooltip.style.visibility = 'hidden';
  tooltip.style.transition = 'all 0.3s ease';

  // Create a small arrow for the tooltip
  const arrow = document.createElement('div');
  arrow.style.position = 'absolute';
  arrow.style.right = '-4px';
  arrow.style.top = '50%';
  arrow.style.transform = 'translateY(-50%) rotate(45deg)';
  arrow.style.width = '8px';
  arrow.style.height = '8px';
  arrow.style.backgroundColor = '#0F172A';
  tooltip.appendChild(arrow);

  document.body.appendChild(waContainer);

  // 3. Hover effects for tooltip
  waContainer.addEventListener('mouseenter', () => {
    tooltip.style.opacity = '1';
    tooltip.style.visibility = 'visible';
    tooltip.style.right = '66px';
  });

  waContainer.addEventListener('mouseleave', () => {
    tooltip.style.opacity = '0';
    tooltip.style.visibility = 'hidden';
    tooltip.style.right = '70px';
  });

  // 4. Trigger tooltip popup reminder after 4 seconds
  setTimeout(() => {
    tooltip.style.opacity = '1';
    tooltip.style.visibility = 'visible';
    tooltip.style.right = '66px';
    
    // Auto hide after 4 seconds
    setTimeout(() => {
      if (document.activeElement !== waContainer) {
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.style.right = '70px';
      }
    }, 4000);
  }, 4000);
}
