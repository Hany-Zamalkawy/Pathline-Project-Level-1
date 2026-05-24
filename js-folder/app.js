// ==========================================================================
// 1. Theme Toggle Management (Light/Dark Mode)
// ==========================================================================
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = themeToggleBtn.querySelector('.icon-sun');
const moonIcon = themeToggleBtn.querySelector('.icon-moon');

// Check local storage or default to light system settings
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateToggleIcons(currentTheme);

themeToggleBtn.addEventListener('click', () => {
  const activeTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = activeTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateToggleIcons(newTheme);
});

function updateToggleIcons(theme) {
  if (theme === 'dark') {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'inline-block';
  } else {
    sunIcon.style.display = 'inline-block';
    moonIcon.style.display = 'none';
  }
}

// ==========================================================================
// 2. Client-Side Form Validation Logic
// ==========================================================================
const form = document.getElementById('portfolio-form');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // Stop default browser reload
  
  let isFormValid = true;

  // Validate Name Field
  const nameInput = document.getElementById('name');
  if (nameInput.value.trim() === '') {
    showError(nameInput);
    isFormValid = false;
  } else {
    clearError(nameInput);
  }

  // Validate Email Field using Regex pattern matching
  const emailInput = document.getElementById('email');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput);
    isFormValid = false;
  } else {
    clearError(emailInput);
  }

  // Validate Message Field
  const messageInput = document.getElementById('message');
  if (messageInput.value.trim() === '') {
    showError(messageInput);
    isFormValid = false;
  } else {
    clearError(messageInput);
  }

  // Final Action execution if checks clear
  if (isFormValid) {
    const successToast = document.getElementById('form-success');
    successToast.style.display = 'block';
    
    // Clear the form fields inputs safely
    form.reset();

    // Fade toast out gracefully after 4 seconds
    setTimeout(() => {
      successToast.style.display = 'none';
    }, 4000);
  }
});

function showError(inputElement) {
  const container = inputElement.parentElement;
  container.classList.add('invalid');
}

function clearError(inputElement) {
  const container = inputElement.parentElement;
  container.classList.remove('invalid');
}