// JavaScript for UrbanWear website interactions
const body = document.body;
const themeToggle = document.querySelectorAll('.theme-toggle');
const scrollToTopBtn = document.querySelector('.scroll-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

// Apply theme based on localStorage or system preference
const savedTheme = localStorage.getItem('urbanwear-theme');
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  body.classList.add('dark');
}

function updateThemeIcon() {
  themeToggle.forEach((button) => {
    const icon = button.querySelector('i');
    icon.className = body.classList.contains('dark') ? 'fas fa-sun' : 'fas fa-moon';
  });
}

function toggleTheme() {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  localStorage.setItem('urbanwear-theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
}

themeToggle.forEach((button) => button.addEventListener('click', toggleTheme));
updateThemeIcon();

// Mobile navigation toggle
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

// Highlight active navigation link based on current page
const pageMap = {
  'index.html': 'home',
  'about.html': 'about',
  'contact.html': 'contact',
  '': 'home'
};
const currentFile = window.location.pathname.split('/').pop();
const currentPage = pageMap[currentFile] || 'home';
navLinks.forEach((link) => {
  if (link.dataset.page === currentPage) {
    link.classList.add('active');
  }
});

// Welcome message displayed only on first visit
const visitedKey = 'urbanwear-visited';
if (!localStorage.getItem(visitedKey)) {
  alert('Welcome to UrbanWear! Explore our latest collections and discover your new favorite styles.');
  localStorage.setItem(visitedKey, 'true');
}

// Scroll-to-top button
window.addEventListener('scroll', () => {
  if (window.scrollY > 420) {
    scrollToTopBtn.classList.add('show');
  } else {
    scrollToTopBtn.classList.remove('show');
  }
});

scrollToTopBtn.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Contact form validation logic
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const messageField = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formFeedback = document.getElementById('formFeedback');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function resetFormErrors() {
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formFeedback.textContent = '';
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    resetFormErrors();

    let isValid = true;

    if (!nameField.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      isValid = false;
    }

    if (!emailField.value.trim()) {
      emailError.textContent = 'Please enter your email address.';
      isValid = false;
    } else if (!validateEmail(emailField.value)) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!messageField.value.trim()) {
      messageError.textContent = 'Please share a message with us.';
      isValid = false;
    }

    if (isValid) {
      formFeedback.textContent = 'Thanks! Your message has been received. We will contact you soon.';
      contactForm.reset();
    }
  });
}
