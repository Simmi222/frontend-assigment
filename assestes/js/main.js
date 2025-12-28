// ===== DOM Elements =====
const video = document.getElementById("promoVideo");
const overlay = document.getElementById("playOverlay");
const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

// ===== Video Play/Pause Functionality =====
// Click overlay to play video
overlay.addEventListener("click", () => {
  video.play();
  overlay.classList.add("hidden");
});

// Click video to toggle play/pause
video.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    overlay.classList.add("hidden");
  } else {
    video.pause();
    overlay.classList.remove("hidden");
  }
});

// Show overlay when video is paused
video.addEventListener("pause", () => {
  overlay.classList.remove("hidden");
});

// Hide overlay when video is playing
video.addEventListener("play", () => {
  overlay.classList.add("hidden");
});

// Show overlay when video ends
video.addEventListener("ended", () => {
  overlay.classList.remove("hidden");
});

// ===== Form Validation =====
function validateField(field) {
  const value = field.value.trim();
  const errorSpan = field.parentElement.querySelector('.error-message');
  let isValid = true;
  let errorMessage = '';

  // Check if required
  if (field.hasAttribute('required') && !value) {
    isValid = false;
    errorMessage = `${field.previousElementSibling.textContent} is required`;
  }
  // Check minlength
  else if (field.hasAttribute('minlength') && value.length < parseInt(field.getAttribute('minlength'))) {
    isValid = false;
    errorMessage = `Minimum ${field.getAttribute('minlength')} characters required`;
  }
  // Check email format
  else if (field.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }
  }

  // Update UI
  if (!isValid) {
    field.classList.add('error');
    errorSpan.textContent = errorMessage;
  } else {
    field.classList.remove('error');
    errorSpan.textContent = '';
  }

  return isValid;
}

// Add validation on blur
const formInputs = form.querySelectorAll('input, textarea');
formInputs.forEach(input => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
    if (input.classList.contains('error')) {
      validateField(input);
    }
  });
});

// ===== Contact Form Submission =====
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Validate all fields
  let isFormValid = true;
  formInputs.forEach(input => {
    if (!validateField(input)) {
      isFormValid = false;
    }
  });

  if (isFormValid) {
    // Show modal
    modal.classList.add("show");
    document.body.classList.add("no-scroll");
    
    // Reset form
    form.reset();
  }
});

// ===== Modal Close Functionality =====
closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  document.body.classList.remove("no-scroll");
});

// Close modal when clicking outside
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) {
    modal.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }
});

// ===== Mobile Navigation =====
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking on a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
