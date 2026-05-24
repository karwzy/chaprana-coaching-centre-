/* ==========================================
   FORM VALIDATION & WHATSAPP ENGINE
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Admission Form Handler
  const admissionForm = document.getElementById('admission-form');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(admissionForm, 'admission');
    });

    const waSubmitBtn = document.getElementById('submit-wa-btn');
    if (waSubmitBtn) {
      waSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleFormSubmit(admissionForm, 'admission_wa');
      });
    }
  }

  // 2. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(contactForm, 'contact');
    });
  }

  // 3. Newsletter Subscription Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleNewsletterSubmit(newsletterForm);
    });
  }
});

/* ==========================================
   FORM DISPATCHING LOGIC
   ========================================== */
function handleFormSubmit(form, mode) {
  // Clear any existing errors
  clearErrors(form);

  // Validate form inputs
  const inputs = form.querySelectorAll('[required]');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      showError(input, 'This field is required.');
      isValid = false;
    } else if (input.type === 'tel' && !validatePhone(input.value)) {
      showError(input, 'Please enter a valid 10-digit mobile number.');
      isValid = false;
    } else if (input.type === 'email' && !validateEmail(input.value)) {
      showError(input, 'Please enter a valid email address.');
      isValid = false;
    }
  });

  if (!isValid) return;

  // Gather Form Values
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  if (mode === 'admission' || mode === 'admission_wa') {
    // Process admission details
    if (mode === 'admission_wa') {
      triggerWhatsAppAdmission(data);
    } else {
      showSuccessPopup(form, 'Admission Form Submitted successfully! We will contact you within 24 hours.');
      form.reset();
    }
  } else if (mode === 'contact') {
    // Process standard quick contact
    showSuccessPopup(form, 'Message sent successfully! Our team will get back to you shortly.');
    form.reset();
  }
}

/* ==========================================
   NEWSLETTER SUBSCRIPTION HANDLER
   ========================================== */
function handleNewsletterSubmit(form) {
  const emailInput = form.querySelector('input[type="email"]');
  if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
    alert('Please enter a valid email address.');
    return;
  }
  
  // Show beautiful localized success feedback
  const successContainer = document.createElement('div');
  successContainer.className = 'badge badge-success';
  successContainer.style.marginTop = '0.5rem';
  successContainer.textContent = 'Subscribed successfully! Thank you.';
  form.parentNode.appendChild(successContainer);
  form.reset();
  setTimeout(() => successContainer.remove(), 4000);
}

/* ==========================================
   WHATSAPP API URL COMPILER
   ========================================== */
function triggerWhatsAppAdmission(data) {
  const phone = '919719677735'; // Replace with teacher's real number
  const messageText = `Hi Chaprana Coaching Centre,

I would like to apply for admission. Here are my details:

*Name:* ${data.name}
*Class/Grade:* ${data.grade}
*Phone Number:* ${data.phone}
*Course Interested:* ${data.course}
*Preferred Mode:* ${data.mode}
*Message/Query:* ${data.message || 'N/A'}

Please let me know the next steps. Thank you!`;

  const encodedText = encodeURIComponent(messageText);
  const waUrl = `https://wa.me/${phone}?text=${encodedText}`;
  window.open(waUrl, '_blank');
}

/* ==========================================
   VALIDATION HELPERS
   ========================================== */
function validatePhone(phone) {
  // Allow simple 10 digit check
  const phoneRegex = /^\d{10}$/;
  // If user included leading +91 or similar, filter it out for validation
  const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10);
  return phoneRegex.test(cleanPhone);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.toLowerCase());
}

function showError(input, message) {
  input.classList.add('is-invalid');
  input.style.borderColor = 'var(--danger)';
  
  const errDiv = document.createElement('div');
  errDiv.className = 'form-error-msg';
  errDiv.style.color = 'var(--danger)';
  errDiv.style.fontSize = '0.75rem';
  errDiv.style.marginTop = '0.25rem';
  errDiv.textContent = message;
  
  input.parentNode.appendChild(errDiv);
}

function clearErrors(form) {
  form.querySelectorAll('.is-invalid').forEach(el => {
    el.classList.remove('is-invalid');
    el.style.borderColor = '';
  });
  form.querySelectorAll('.form-error-msg').forEach(el => el.remove());
}

function showSuccessPopup(form, text) {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.backgroundColor = 'rgba(15, 23, 42, 0.4)';
  overlay.style.backdropFilter = 'blur(6px)';
  overlay.style.zIndex = '3000';
  overlay.className = 'flex-center animate-fade-in';

  const modal = document.createElement('div');
  modal.style.backgroundColor = 'var(--bg)';
  modal.style.padding = '3rem 2.5rem';
  modal.style.borderRadius = 'var(--radius)';
  modal.style.boxShadow = 'var(--shadow-lg)';
  modal.style.maxWidth = '450px';
  modal.style.textAlign = 'center';
  modal.style.margin = '1rem';
  modal.className = 'animate-slide-up';

  modal.innerHTML = `
    <i class="fa-solid fa-circle-check" style="color: #10B981; font-size: 4rem; margin-bottom: 1.5rem; display: block;"></i>
    <h3 style="font-size: 1.5rem; margin-bottom: 0.75rem; color: var(--text-dark);">Thank You!</h3>
    <p style="color: var(--text-mid); margin-bottom: 2rem; font-size: 0.95rem;">${text}</p>
    <button class="btn btn-primary btn-sm" id="close-success-popup" style="min-width: 120px;">Okay</button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  const closeBtn = modal.querySelector('#close-success-popup');
  closeBtn.addEventListener('click', () => {
    overlay.remove();
  });
}
